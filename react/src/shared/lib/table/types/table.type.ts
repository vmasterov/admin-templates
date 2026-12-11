export interface IColumn {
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

export type TFiltersState = Record<string, string | string[]>;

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
