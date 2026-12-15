import type { TUpdateSort } from './types';

export const updateSort: TUpdateSort = (column, sortState) => {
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
