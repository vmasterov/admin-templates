import type { TRouterConfig } from '@/shared/lib/router/types';
import { createBuildPath, getMenuItems } from '@/shared/lib/router';

export const routes = {
  root: {
    path: '/',
    redirectTo: 'articles',
  },

  articles: {
    path: '/articles',
    access: 'protected',
    menu: {
      label: 'Статьи',
    },
  },

  articleCreate: {
    path: '/articles/create',
    access: 'protected',
  },

  articleEdit: {
    path: '/articles/:id/edit',
    access: 'protected',
  },

  comments: {
    path: '/comments',
    access: 'protected',
    menu: {
      label: 'Комментарии',
    },
  },

  login: {
    path: '/login',
    access: 'guest',
  },
} as const satisfies TRouterConfig;

export const buildPath = createBuildPath(routes);

export const menuItems = getMenuItems(routes);
