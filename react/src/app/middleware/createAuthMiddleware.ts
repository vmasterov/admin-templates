import type { TCreateAuthMiddleware } from '@/app/types';
import { createContext } from 'react-router';
import type { TSession } from '@/features/auth/types';

export const sessionContext = createContext<TSession>();

export const createAuthMiddleware: TCreateAuthMiddleware = (getSession) => {
  return async ({ context }, next) => {
    const session = await getSession();
    context.set(sessionContext, session);

    return next();
  };
};
