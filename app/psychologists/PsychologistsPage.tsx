'use client';
import { useState } from 'react';
import FilterBar from '../components/PsychologistsPage/FilterBar/FilterBar';
import PsychologistsList from '../components/PsychologistsPage/PsychologistsList/PsychologistsList';
import PsychologistsPageTitle from '../components/PsychologistsPage/PsychologistsPageTitle/PsychologistsPageTitle';
import css from './page.module.css';
import type { GetPsychologistsFilters } from '../types/psychologist';
import { useRouter, useSearchParams } from 'next/navigation';

export default function PsychologistsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialFilters = {
    specialization: searchParams.get('specialization') ?? undefined,
    approach: searchParams.get('approach') ?? undefined,
    price_max:
      searchParams.get('price_max') !== null
        ? Number(searchParams.get('price_max'))
        : undefined,
  };
  const [filters, setFilters] =
    useState<GetPsychologistsFilters>(initialFilters);
  const handleFilterChange = (filterUpdate: GetPsychologistsFilters) => {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(filterUpdate)) {
      if (value !== undefined) {
        params.set(key, String(value));
      } else {
        params.delete(key);
      }
    }
    setFilters(prev => ({ ...prev, ...filterUpdate }));
    params.set('page', '1');
    router.replace(`?${params.toString()}`);
  };

  const handleClearFilters = () => {
    setFilters({});
    router.replace('/psychologists');
  };
  return (
    <main className={css.psychologistsPage}>
      <div className={`container ${css.psychologistsPageContainer}`}>
        <PsychologistsPageTitle />
        <FilterBar
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
          filters={filters}
        />
        <PsychologistsList
          filters={filters}
          onClearFilters={handleClearFilters}
        />
      </div>
    </main>
  );
}
