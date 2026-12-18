import type { IColumnConfig, ITableQueryParams, ITableResponse } from '@/shared/lib/table/types';

export type TFetchConfig = () => Promise<IColumnConfig[]>;

export type TFetchData<TData> = (params: ITableQueryParams) => Promise<ITableResponse<TData>>;
