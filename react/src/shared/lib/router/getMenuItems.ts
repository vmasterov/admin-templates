import type {
  TGetMenuItems,
  TKey,
  TMenuItem,
  TPageKey,
  TRouterConfig,
} from '@/shared/lib/router/types';

const isPageKey = <Config extends TRouterConfig>(
  name: TKey<Config>,
  routes: Config,
): name is TPageKey<Config> => {
  return !('redirectTo' in routes[name]);
};

export const getMenuItems: TGetMenuItems = (routes) => {
  const menuItems: TMenuItem<typeof routes>[] = [];

  for (const name in routes) {
    const route = routes[name];

    if (isPageKey(name, routes) && route.menu) {
      menuItems.push({
        name: name,
        label: route.menu.label,
        path: route.path,
      });
    }
  }

  return menuItems;
};
