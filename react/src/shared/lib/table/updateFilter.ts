import type { TUpdateFilter } from './types';

export const updateFilter: TUpdateFilter = (value, column, filterState) => {
  const currentColumnFilters = filterState[column] ?? [];
  const updatedColumnFilters = currentColumnFilters.includes(value)
    ? currentColumnFilters.filter((filterValue) => filterValue !== value)
    : [...currentColumnFilters, value];

  if (!updatedColumnFilters.length) {
    const { [column]: _, ...rest } = filterState;
    return rest;
  }

  return { ...filterState, [column]: updatedColumnFilters };
};
