import type { TCreateGuard } from '@/shared/lib/router/types';

export const requireAuth: TCreateGuard = (redirectTo) => {
  return (accessContext, route) => {
    if (accessContext.status === 'guest' && route.access === 'protected') {
      return redirectTo;
    }

    return null;
  };
};
