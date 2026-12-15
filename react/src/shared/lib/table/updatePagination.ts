import type { TUpdatePagination } from './types';

export const updatePagination: TUpdatePagination = (page, limit, pagination) => {
  return { ...pagination, page: Math.max(1, page), limit: Math.max(1, limit) };
};
