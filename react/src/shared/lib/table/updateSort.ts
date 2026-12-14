import type { TSortState } from './types';

export const updateSort = (column: string, sortState: TSortState): TSortState => {
  const index = sortState.findIndex(
    (sortColumn) => sortColumn === column || sortColumn === `-${column}`,
  );

  if (index === -1) {
    return [...sortState, column];
  }

  if (sortState[index] === column) {
    return sortState.map((sortColumn) => (sortColumn === column ? `-${column}` : sortColumn));
  }

  return sortState.filter((_, sortIndex) => sortIndex !== index);
};
