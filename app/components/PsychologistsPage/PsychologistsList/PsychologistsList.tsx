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
              psychologist={psychologist}
            />
          ))
        )}
      </ul>
      {result.isError && (
        <p className={css.failedLoadMore}>
          Something went wrong. Please try again.
        </p>
      )}
      {result.isFetchNextPageError && (
        <p className={css.failedLoadMore}>Failed to load more psychologists.</p>
      )}
      {result.isSuccess && psychologists.length === 0 && (
        <EmptyState onClearFilters={onClearFilters} />
      )}
      {result.hasNextPage && (
        <button
          type="button"
          onClick={() => result.fetchNextPage()}
          disabled={result.isFetchingNextPage}
          className={css.loadMoreBtn}
        >
          {result.isFetchingNextPage
            ? 'Loading...'
            : result.isFetchNextPageError
              ? 'Try again'
              : 'Load more psychologists'}
        </button>
      )}
      {!result.hasNextPage && result.isSuccess && psychologists.length > 0 && (
        <p className={css.endMessage}>You&#39;ve seen all specialists.</p>
      )}
    </>
  );
}
