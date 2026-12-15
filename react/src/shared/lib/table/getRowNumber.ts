import type { TGetRowNumber } from './types';

export const getRowNumber: TGetRowNumber = (page, limit, rowIndex) => {
  return rowIndex + 1 + (page - 1) * limit;
};
