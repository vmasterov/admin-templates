import type { TSortState } from '@/shared/lib/table/types';
import { getColumnSortDirection } from '@/shared/lib/table';
import styles from './Sort.module.css';

export interface ISortProps {
  sort: TSortState;
  columnName: string;
  onSortChange: (columnName: string) => Promise<void>;
}

export function Sort({ sort, columnName, onSortChange }: ISortProps) {
  const direction = getColumnSortDirection(columnName, sort);

  const getSortIcon = () => {
    switch (direction) {
      case 'asc':
        return '↑';
      case 'desc':
        return '↓';
      default:
        return '↕';
    }
  };

  return (
    <div>
      <button
        type="button"
        className={`${!direction ? '' : styles.sortButtonActive}`}
        onClick={() => onSortChange(columnName)}
      >
        {getSortIcon()}
      </button>
    </div>
  );
}
