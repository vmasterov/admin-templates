import type { TSortState } from './types';

export const getColumnSortDirection = (
  column: string,
  sortState: TSortState,
): 'asc' | 'desc' | undefined => {
  const sortColumn = sortState.find(
    (sortColumn) => sortColumn === column || sortColumn === `-${column}`,
  );

  if (!sortColumn) {
    return;
  }

  return sortColumn === column ? 'asc' : 'desc';
};
