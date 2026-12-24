import type { IColumnConfig, ITableQueryParams, ITableResponse } from '@/shared/lib/table/types';

export type TFetchConfig = () => Promise<IColumnConfig[]>;

export type TFetchData<TData> = (
  params?: ITableQueryParams,
  signal?: AbortSignal,
) => Promise<ITableResponse<TData>>;

export type TDeleteArticle = (articleId: number | string) => Promise<void>;
