import { useState } from 'react';
import css from './FilterDropdown.module.css';
import { IconCheck, IconChevronDown } from '@tabler/icons-react';
export interface FilterDropdownProps {
  filterName: string;
  options: string[];
  onSelect: (value: string) => void;
  selectedOption: string;
}
export default function FilterDropdown({
  filterName,
  options,
  onSelect,
  selectedOption,
}: FilterDropdownProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  return (
    <div className={css.filterDropdown}>
      <button
        type="button"
        onClick={() => setIsDropdownOpen(prev => !prev)}
        className={css.filterName}
      >
        {filterName}
        <IconChevronDown
          stroke={2}
          size={24}
          aria-hidden="true"
          className={`${css.iconChevronDown} ${isDropdownOpen ? css.iconChevronUp : ''}`}
        />
      </button>
      <ul className={`${css.optionsList} ${isDropdownOpen ? css.open : ''}`}>
        {options.map(option => (
          <li key={option}>
            <button
              type="button"
              onClick={() => {
                onSelect(option);
                setIsDropdownOpen(false);
              }}
              className={`${css.optionsItem} ${option === selectedOption ? css.selected : ''}`}
            >
              {option}
              <IconCheck
                color="#0D6C4A"
                stroke={3}
                className={css.tickIcon}
                size={10}
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
