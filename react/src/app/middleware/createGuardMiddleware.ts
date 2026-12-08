import type { TCreateGuardMiddleware } from '@/app/types';
import { checkAccess } from '@/shared/lib/router';
import { redirect } from 'react-router';
import { sessionContext } from '@/app/middleware/createAuthMiddleware.ts';
import type { TAccessContext } from '@/shared/lib/router/types';

export const createGuardMiddleware: TCreateGuardMiddleware = (route, guards, buildPath) => {
  return ({ context }, next) => {
    const session = context.get(sessionContext);
    const accessContext: TAccessContext = { status: session.status };

    const redirectPage = checkAccess(guards, accessContext, route);

    if (redirectPage) {
      throw redirect(buildPath(redirectPage));
    }

    return next();
  };
};
