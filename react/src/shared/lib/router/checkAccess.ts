import type { TCheckAccess } from './types';

export const checkAccess: TCheckAccess = (guards, accessContext, route) => {
  for (const guard of guards) {
    const redirect = guard(accessContext, route);

    if (redirect) {
      return redirect;
    }
  }

  return null;
};
