export interface IColumnConfig {
  id: number;
  name: string;
  label: string;
  isSortable: boolean;
  isFilterable: boolean;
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
