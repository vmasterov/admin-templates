import { useEffect, useRef, useState } from 'react';
import type {
  IColumnConfigFilterOptions,
  TFiltersState,
} from '@/shared/lib/table/types/table.type';
import styles from './Filters.module.css';

export interface IFiltersProp {
  filterOptions: IColumnConfigFilterOptions[];
  filters: TFiltersState;
  columnName: string;
  onFilterChange: (column: string, value: string) => Promise<void>;
}

export function Filters({ filterOptions, filters, columnName, onFilterChange }: IFiltersProp) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const filtersRef = useRef<HTMLDivElement | null>(null);

  const toggleFilters = () => {
    setIsOpen((prev) => !prev);
  };

  const handleClickOutside = (event: PointerEvent) => {
    if (filtersRef.current?.contains(event.target as Node)) {
      return;
    }

    setIsOpen(false);
  };

  const isChecked = (value: string) => {
    return filters[columnName]?.includes(value) ?? false;
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    document.addEventListener('pointerdown', handleClickOutside);

    return () => document.removeEventListener('pointerdown', handleClickOutside);
  }, [isOpen]);

  return (
    <div ref={filtersRef} className={styles.filters}>
      <button
        className={filters[columnName]?.length ? styles.filterButtonActive : ''}
        onClick={toggleFilters}
      >
        ⧩
      </button>
      {isOpen && (
        <div className={styles.filtersList}>
          {filterOptions.map(({ value, label }) => (
            <div key={value}>
              <label className={styles.filterLabel}>
                <input
                  type="checkbox"
                  value={value}
                  checked={isChecked(value)}
                  onChange={() => onFilterChange(columnName, value)}
                />{' '}
                {label}
              </label>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
