'use client';
import PsychologistCard from './PsychologistCard/PsychologistCard';
import css from './PsychologistsList.module.css';
import type { GetPsychologistsFilters } from '@/app/types/psychologist';
import usePsychologists from '@/app/hooks/usePsychologists';
import SkeletonCard from './SkeletonCard/SkeletonCard';
import EmptyState from './EmptyState/EmptyState';

export interface PsychologistsListProps {
  filters: GetPsychologistsFilters;
  onClearFilters: () => void;
}
export default function PsychologistsList({
  filters,
  onClearFilters,
}: PsychologistsListProps) {
  const result = usePsychologists(filters);
  const psychologists = result.data?.pages.flatMap(page => page.items) ?? [];
  return (
    <>
      <ul className={css.psychologistsList}>
        {result.isLoading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          result.data &&
          psychologists.length > 0 &&
          psychologists.map(psychologist => (
            <PsychologistCard
              key={psychologist._id}
              _id={psychologist._id}
              name={psychologist.name}
              avatar_url={psychologist.avatar_url}
            />
          ))
        )}
      </ul>
      {result.data && psychologists.length === 0 && (
        <EmptyState onClearFilters={onClearFilters} />
      )}
      <button type="button" className={css.loadMoreBtn}>
        Load more psychologists
      </button>
      <p className={css.endMessage}>You&#39;ve seen all specialists.</p>
    </>
  );
}
