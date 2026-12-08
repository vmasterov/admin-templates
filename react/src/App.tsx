import { Layout } from '@/layout/Layout.tsx';
import { createRoutes } from '@/app/adapters/router';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { buildPath, routes } from '@/shared/config/router.config.ts';
import { pagesConfig } from '@/app/config/pages.config.ts';
import { NotFound } from '@/pages/NotFound.tsx';
import { guardsConfig } from '@/app/config/guards.config.ts';
import { getSession } from '@/features/auth';

const router = createBrowserRouter(
  createRoutes({
    routerConfig: routes,
    pages: pagesConfig,
    layout: Layout,
    notFoundPage: NotFound,
    guards: guardsConfig,
    getSession: getSession,
    buildPath,
  }),
);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
