import type { TGetColumnSortDirection } from './types';

export const getColumnSortDirection: TGetColumnSortDirection = (column, sortState) => {
  const sortColumn = sortState.find(
    (sortColumn) => sortColumn === column || sortColumn === `-${column}`,
  );

  if (!sortColumn) {
    return;
  }

  return sortColumn === column ? 'asc' : 'desc';
};
