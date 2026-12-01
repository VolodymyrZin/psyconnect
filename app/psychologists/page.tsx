'use client';
import { useState } from 'react';
import FilterBar from '../components/PsychologistsPage/FilterBar/FilterBar';
import PsychologistsList from '../components/PsychologistsPage/PsychologistsList/PsychologistsList';
import PsychologistsPageTitle from '../components/PsychologistsPage/PsychologistsPageTitle/PsychologistsPageTitle';
import css from './page.module.css';
import type { GetPsychologistsFilters } from '../types/psychologist';

export default function PsychologistsPage() {
  const [filters, setFilters] = useState<GetPsychologistsFilters>({});
  const handleFilterChange = (filterUpdate: GetPsychologistsFilters) =>
    setFilters(prev => ({ ...prev, ...filterUpdate }));
  const handleClearFilters = () => {
    setFilters({});
  };
  return (
    <main className={`container ${css.psychologistsPageContainer}`}>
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
    </main>
  );
}
