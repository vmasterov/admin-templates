import type {
  TGuard,
  TPageKey,
  TRedirectRoute,
  TRouterConfig,
  TStaticPageKey,
} from '@/shared/lib/router/types';
import type { ComponentType } from 'react';
import type { TGetSession } from '@/features/auth/types';
import type { TPages } from '@/app/types';
import { redirect, type RouteObject } from 'react-router';
import { createAuthMiddleware } from '@/app/middleware/createAuthMiddleware.ts';
import { createGuardMiddleware } from '@/app/middleware/createGuardMiddleware.ts';

type TCreateRoutesParams<Config extends TRouterConfig> = {
  routerConfig: Config;
  pages: TPages<Config>;
  layout: ComponentType;
  notFoundPage: ComponentType;
  guards: readonly TGuard<Config>[];
  getSession: TGetSession;
  buildPath: (name: TStaticPageKey<Config>) => string;
};

export function createRoutes<Config extends TRouterConfig>(
  params: TCreateRoutesParams<Config>,
): RouteObject[] {
  const { routerConfig, pages, layout, notFoundPage, guards, getSession, buildPath } = params;

  const protectedChildren: RouteObject[] = [];
  const publicChildren: RouteObject[] = [];

  const isRedirect = (route: unknown): route is TRedirectRoute => {
    return typeof route === 'object' && route !== null && 'redirectTo' in route;
  };

  const isPageKey = (routeName: string, routerConfig: Config): routeName is TPageKey<Config> => {
    return routeName in routerConfig;
  };

  const isStaticPageKey = (
    routeName: string,
    routerConfig: Config,
  ): routeName is TStaticPageKey<Config> => {
    return (
      routeName in routerConfig &&
      !('redirectTo' in routerConfig[routeName]) &&
      !routerConfig[routeName].path.includes(':')
    );
  };

  Object.entries(routerConfig).forEach(([routeName, route]) => {
    if (isPageKey(routeName, routerConfig)) {
      if (isRedirect(route) && isStaticPageKey(route.redirectTo, routerConfig)) {
        const target = route.redirectTo;

        publicChildren.push({
          path: route.path,
          loader: () => redirect(buildPath(target)),
        });
      }

      if (!isRedirect(route)) {
        if ('access' in route && route.access === 'protected') {
          protectedChildren.push({
            path: route.path,
            middleware: [createGuardMiddleware(route, guards, buildPath)],
            Component: pages[routeName],
          });
        } else {
          publicChildren.push({
            path: route.path,
            middleware: [createGuardMiddleware(route, guards, buildPath)],
            Component: pages[routeName],
          });
        }
      }
    }
  });

  publicChildren.push({
    path: '*',
    Component: notFoundPage,
  });

  return [
    {
      middleware: [createAuthMiddleware(getSession)],
      HydrateFallback: () => <div>Загрузка...</div>,
      errorElement: <div>Ошибка</div>,
      children: [
        {
          Component: layout,
          children: protectedChildren,
        },
        ...publicChildren,
      ],
    },
  ];
}
