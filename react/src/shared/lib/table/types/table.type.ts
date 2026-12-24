import type { ReactNode } from 'react';

export interface IColumnConfig {
  id: number;
  name: string;
  label: string;
  isSortable: boolean;
  isFilterable: boolean;
  filterOptions?: Array<{ label: string; value: string }>;
  order: number;
}

export interface IPaginationState {
  page: number;
  limit: number;
  total: number;
}

export type TSortState = string[];

export type TFiltersState = Record<string, string[]>;

export interface ITableQueryParams {
  page?: number;
  limit?: number;
  sort?: TSortState;
  filters?: TFiltersState;
}

export interface ITableResponse<TData> {
  data: TData[];
  meta: IPaginationState;
}

export type TUpdateSort = (column: string, sortState: TSortState) => TSortState;

export type TGetColumnSortDirection = (
  column: string,
  sortState: TSortState,
) => 'asc' | 'desc' | undefined;

export type TUpdateFilter = (
  value: string,
  column: string,
  filterState: TFiltersState,
) => TFiltersState;

export type TUpdatePagination = (
  page: number,
  limit: number,
  pagination: IPaginationState,
) => IPaginationState;

export type TGetRowNumber = (page: number, limit: number, rowIndex: number) => number;

export interface IUseDataTableOptions<TData> {
  fetchData: (params?: ITableQueryParams, signal?: AbortSignal) => Promise<ITableResponse<TData>>;
  fetchConfig: () => Promise<IColumnConfig[]>;
  deleteRow?: (rowId: number | string) => Promise<void>;
}

export type TTableStatus = 'loading' | 'success' | 'error';

export interface IUseDataTableReturn<TData> {
  rows: TData[];
  columns: IColumnConfig[];
  sort: TSortState;
  filters: TFiltersState;
  pagination: IPaginationState;
  error: string | null;
  status: TTableStatus;
  handleSort: (column: string) => Promise<void>;
  handleFilters: (column: string, value: string) => Promise<void>;
  setPage: (page: number) => Promise<void>;
  setLimit: (limit: number) => Promise<void>;
  deleteRow?: (rowId: number | string) => Promise<void>;
}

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
  toolbar?: boolean;
  showRowNumber?: boolean;
  renderCell?: Record<string, (row: TData, rowIndex: number) => ReactNode>;
  renderActions?: (row: TData) => ReactNode;
}
