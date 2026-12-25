import { useDataTable } from '@/shared/lib/table/hooks';
import { fetchData } from '@/features/articles/api/fetchData';
import { fetchConfig } from '@/features/articles/api/fetchConfig';
import { deleteArticle } from '@/features/articles/api/deleteArticle';
import { DataTable } from '@/shared/ui/DataTable/components';
import type { IArticleDTO } from '@/features/articles/types/article.type.ts';
import { RenderActions } from '@/shared/ui/DataTable/components/RenderActions/RenderActions.tsx';

export function Articles() {
  const {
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
  } = useDataTable({ fetchData, fetchConfig, deleteRow: deleteArticle });

  const renderActions = (row: IArticleDTO) => {
    return <RenderActions />;
  };

  return (
    <>
      <h1>Статьи</h1>
      <DataTable
        rows={rows}
        columns={columns}
        sort={sort}
        filters={filters}
        pagination={pagination}
        error={error}
        status={status}
        onSortChange={handleSort}
        onFilterChange={handleFilters}
        onPageChange={setPage}
        onLimitChange={setLimit}
        onDeleteRow={deleteRow}
        showRowNumber
        renderActions={renderActions}
      />
    </>
  );
}
