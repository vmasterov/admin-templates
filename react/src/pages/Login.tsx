import { loginMock } from '@/features/auth';
import { useNavigate } from 'react-router';
import { buildPath } from '@/shared/config/router.config.ts';

export function Login() {
  const navigate = useNavigate();

  const handleEnter = async () => {
    await loginMock();
    navigate(buildPath('root'));
  };

  return (
    <>
      <h1>Вход</h1>
      <button onClick={handleEnter}>Войти</button>
    </>
  );
}
