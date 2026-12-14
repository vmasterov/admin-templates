import type { TCreateGuard } from '../types';

export const guestOnly: TCreateGuard = (redirectTo) => {
  return (accessContext, route) => {
    if (accessContext.status === 'authenticated' && route.access === 'guest') {
      return redirectTo;
    }

    return null;
  };
};
