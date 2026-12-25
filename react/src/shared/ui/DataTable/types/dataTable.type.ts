import type { ReactNode } from 'react';
import type {
  IColumnConfig,
  IPaginationState,
  TFiltersState,
  TSortState,
} from '@/shared/lib/table/types';
import type { TTableStatus } from '@/shared/lib/table/types/table.type.ts';

export interface IDataTableProps<TData> {
  rows: TData[];
  columns: IColumnConfig[];
  sort: TSortState;
  filters: TFiltersState;
  pagination: IPaginationState;
  error: string | null;
  status: TTableStatus;
  onSortChange: (column: string) => Promise<void>;
  onFilterChange: (column: string, value: string) => Promise<void>;
  onPageChange: (page: number) => Promise<void>;
  onLimitChange: (limit: number) => Promise<void>;
  onDeleteRow?: (rowId: number | string) => Promise<void>;
  toolbar?: ReactNode;
  showRowNumber?: boolean;
  renderCell?: Record<string, (row: TData, rowIndex: number) => ReactNode>;
  renderActions?: (row: TData) => ReactNode;
}
