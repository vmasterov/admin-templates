import type { TGuard, TPageRoute, TRouterConfig, TStaticPageKey } from '@/shared/lib/router/types';
import type { TGetSession } from '@/features/auth/types';
import type { MiddlewareFunction } from 'react-router';

export type GuardMiddleware = MiddlewareFunction;

export type TCreateGuardMiddleware = <Config extends TRouterConfig>(
  route: TPageRoute,
  guards: readonly TGuard<Config>[],
  buildPath: (name: TStaticPageKey<Config>) => string,
) => GuardMiddleware;

export type TAuthMiddleware = MiddlewareFunction;

export type TCreateAuthMiddleware = (getSession: TGetSession) => TAuthMiddleware;
