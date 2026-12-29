import type {
  IColumnConfigFilterOptions,
  TFiltersState,
} from '@/shared/lib/table/types/table.type';
import styles from './Filters.module.css';
import { Dropdown } from '@/shared/ui/Dropdown/Dropdown.tsx';

export interface IFiltersProp {
  filterOptions: IColumnConfigFilterOptions[];
  filters: TFiltersState;
  columnName: string;
  onFilterChange: (column: string, value: string) => Promise<void>;
}

export function Filters({ filterOptions, filters, columnName, onFilterChange }: IFiltersProp) {
  const isChecked = (value: string) => {
    return filters[columnName]?.includes(value) ?? false;
  };

  return (
    <Dropdown
      buttonContent={'⧩'}
      buttonWidth={22}
      buttonHeight={21}
      isButtonActive={Boolean(filters[columnName]?.length)}
    >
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
    </Dropdown>
  );
}
