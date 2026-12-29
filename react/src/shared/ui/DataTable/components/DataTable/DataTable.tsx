import styles from './DataTable.module.css';
import { Filters } from '@/shared/ui/DataTable/components';
import type { IDataTableProps } from '../../types';
import { Sort } from '@/shared/ui/DataTable/components/Sort/Sort.tsx';

export function DataTable<TData extends { id: number | string }>({
  rows,
  columns,
  sort,
  filters,
  pagination,
  error,
  status,
  onSortChange,
  onFilterChange,
  onPageChange,
  onLimitChange,
  onDeleteRow,
  showRowNumber,
  toolbar,
  renderCell,
  renderActions,
}: IDataTableProps<TData>) {
  return (
    <>
      {status === 'error' && error}
      <table className={styles.table}>
        <thead>
          <tr>
            {Boolean(columns?.length) && showRowNumber && <th className={styles.th}>№</th>}
            {columns.map((column) => (
              <th className={styles.th} key={column.id}>
                <div className={styles.thContent}>
                  <div>{column.label}</div>
                  {column.isSortable && (
                    <Sort sort={sort} columnName={column.name} onSortChange={onSortChange} />
                  )}
                  {column.isFilterable && column.filterOptions && (
                    <Filters
                      filterOptions={column.filterOptions}
                      columnName={column.name}
                      filters={filters}
                      onFilterChange={onFilterChange}
                    />
                  )}
                </div>
              </th>
            ))}
            {Boolean(columns?.length) && Boolean(renderActions) && <th className={styles.th}></th>}
          </tr>
        </thead>
        <tbody className={status === 'loading' ? styles.tbody : ''}>
          {rows.map((row, rowIndex) => (
            <tr key={row.id}>
              {showRowNumber && <td className={styles.td}>{rowIndex + 1}</td>}
              {columns.map((column) => (
                <td className={styles.td} key={column.id}>
                  {renderCell?.[column.name]
                    ? renderCell[column.name](row, rowIndex)
                    : String(row[column.name as keyof TData] ?? '')}
                </td>
              ))}
              {Boolean(renderActions) && <td className={styles.td}>{renderActions?.(row)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
