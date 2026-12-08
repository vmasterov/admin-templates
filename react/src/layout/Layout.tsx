import { getMenuItems } from '@/shared/lib/router';
import { buildPath, routes } from '@/shared/config/router.config.ts';
import { NavLink, Outlet, useNavigate } from 'react-router';
import { logoutMock } from '@/features/auth';

const menuItems = getMenuItems(routes) ?? [];

export function Layout() {
  const navigate = useNavigate();

  const handleExit = async () => {
    await logoutMock();
    navigate(buildPath('login'));
  };

  return (
    <>
      <ul>
        {menuItems.map(({ name, path, label }) => {
          return (
            <li key={name}>
              <NavLink to={path}>{label}</NavLink>
            </li>
          );
        })}
      </ul>

      <button type="button" onClick={handleExit}>
        Выход
      </button>

      <main>
        <Outlet />
      </main>
    </>
  );
}
