import css from './FilterBar.module.css';
import FilterDropdown from './FilterDropdown/FilterDropdown';
import specialization from '../../../data/specializations.json';
import approach from '../../../data/approaches.json';
import type { GetPsychologistsFilters } from '@/app/types/psychologist';
export type PriceFilterOption = 'All' | 'Under $50' | 'Under $100';
export interface FilterBarProps {
  onFilterChange: (filters: GetPsychologistsFilters) => void;
  filters: GetPsychologistsFilters;
  onClearFilters: () => void;
}
export default function FilterBar({
  onFilterChange,
  filters,
  onClearFilters,
}: FilterBarProps) {
  const priceOptions: PriceFilterOption[] = ['All', 'Under $50', 'Under $100'];
  const getPriceMax = (value: string) => {
    if (value === 'Under $50') {
      return 50;
    }
    if (value === 'Under $100') {
      return 100;
    }
    return undefined;
  };
  const getPriceOption = (value: number | undefined): PriceFilterOption => {
    if (value === 50) {
      return 'Under $50';
    }
    if (value === 100) {
      return 'Under $100';
    }
    return 'All';
  };
  const isFiltersActive = Object.values(filters).some(
    value => value !== undefined
  );
  return (
    <section className={css.filterBar}>
      <div className={css.wrapperSvg}>
        <svg width={18} height={18}>
          <use href="/sprite.svg#icon-filters" aria-hidden="true" />
        </svg>
        <span className={css.text}>Filters</span>
      </div>
      <ul className={css.filterList}>
        <li className={css.filterItem}>
          <FilterDropdown
            filterName="Specialization"
            options={specialization}
            onSelect={value =>
              onFilterChange({
                specialization: value === 'All' ? undefined : value,
              })
            }
            selectedOption={filters.specialization ?? 'All'}
          />
        </li>
        <li className={css.filterItem}>
          <FilterDropdown
            filterName="Therapeutic Approach"
            options={approach}
            onSelect={value =>
              onFilterChange({ approach: value === 'All' ? undefined : value })
            }
            selectedOption={filters.approach ?? 'All'}
          />
        </li>
        <li className={css.filterItem}>
          <FilterDropdown
            filterName="Price per Session"
            options={priceOptions}
            onSelect={value =>
              onFilterChange({ price_max: getPriceMax(value) })
            }
            selectedOption={getPriceOption(filters.price_max)}
          />
        </li>
      </ul>
      {isFiltersActive && (
        <button
          type="button"
          onClick={onClearFilters}
          className={css.clearFilterBtn}
        >
          Clear Filters
        </button>
      )}
    </section>
  );
}
