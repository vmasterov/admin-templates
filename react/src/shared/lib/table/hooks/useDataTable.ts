import type {
  IColumnConfig,
  IPaginationState,
  ITableQueryParams,
  IUseDataTableOptions,
  IUseDataTableReturn,
  TFiltersState,
  TSortState,
} from '@/shared/lib/table/types';
import { useEffect, useRef, useState } from 'react';
import { PAGE, PAGE_LIMIT } from '@/shared/constants/table/table.constant';
import { updateFilter, updatePagination, updateSort } from '@/shared/lib/table';

export const useDataTable = <TData>({
  fetchData,
  fetchConfig,
  deleteRow: deleteTableRow,
}: IUseDataTableOptions<TData>): IUseDataTableReturn<TData> => {
  const [rows, setRows] = useState<TData[]>([]);
  const [columns, setColumns] = useState<IColumnConfig[]>([]);
  const [sort, setSort] = useState<TSortState>([]);
  const [filters, setFilters] = useState<TFiltersState>({});
  const [pagination, setPagination] = useState<IPaginationState>({
    page: PAGE,
    limit: PAGE_LIMIT,
    total: 0,
  });
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  const abortController = useRef<AbortController | null>(null);

  const loadData = async (params?: ITableQueryParams) => {
    abortController.current?.abort();
    const localAbortController = new AbortController();
    abortController.current = localAbortController;

    try {
      setStatus('loading');
      setError(null);

      const response = await fetchData(params, localAbortController.signal);
      const { data, meta } = response;

      setRows(data);
      setPagination(meta);

      setStatus('success');
    } catch (error) {
      if (localAbortController?.signal.aborted) {
        return;
      }

      setStatus('error');
      setError(error instanceof Error ? error.message : 'Ошибка загрузки данных');
    }
  };

  const handleSort = async (column: string) => {
    const newSort = updateSort(column, sort);
    setSort(newSort);

    const { limit } = pagination;
    return loadData({ page: PAGE, limit, sort: newSort, filters });
  };

  const handleFilters = async (column: string, value: string) => {
    const newFilters = updateFilter(value, column, filters);
    setFilters(newFilters);

    const { limit } = pagination;
    return loadData({ page: PAGE, limit, sort, filters: newFilters });
  };

  const deleteRow = async (rowId: number | string) => {
    if (!deleteTableRow) {
      return;
    }

    try {
      setStatus('loading');
      setError(null);

      await deleteTableRow(rowId);

      const { page, limit } = pagination;
      return loadData({ page, limit, sort, filters });
    } catch (error) {
      setStatus('error');
      setError(error instanceof Error ? error.message : 'Ошибка удаления данных');
    }
  };

  const setPage = async (page: number) => {
    const { limit } = pagination;
    const newPagination = updatePagination(page, limit, pagination);
    setPagination(newPagination);

    return loadData({ page, limit, sort, filters });
  };

  const setLimit = async (limit: number) => {
    const newPagination = updatePagination(PAGE, limit, pagination);
    setPagination(newPagination);

    return loadData({ page: PAGE, limit, sort, filters });
  };

  useEffect(() => {
    let ignore = false;

    const init = async () => {
      try {
        const [response, config] = await Promise.all([fetchData(), fetchConfig()]);
        const { data, meta } = response;

        if (ignore) {
          return;
        }

        setRows(data);
        setPagination(meta);
        setColumns(config);

        setStatus('success');
      } catch (error) {
        if (ignore) {
          return;
        }

        setStatus('error');
        setError((error as Error).message);
      }
    };

    void init();

    return () => {
      ignore = true;
    };
  }, [fetchData, fetchConfig]);

  return {
    rows,
    columns,
    sort,
    filters,
    pagination,
    error,
    status,
    handleSort,
    handleFilters,
    setPage,
    setLimit,
    deleteRow,
  };
};
