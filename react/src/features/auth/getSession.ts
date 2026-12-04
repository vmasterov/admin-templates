import type { TGetSession, TSession } from '@/features/auth/types';

const authenticated: TSession = {
  user: {
    id: 1,
    name: 'Vladimir',
    email: 'vladimir@yandex.ru',
  },
  status: 'authenticated',
};

const guest: TSession = {
  user: null,
  status: 'guest',
};

let data: TSession | null = null;

const mockFetch = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1500));
};

export const getSession: TGetSession = async (): Promise<TSession> => {
  try {
    if (data === null) {
      await mockFetch();
      data = authenticated;
    }

    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const loginMock = async () => {
  try {
    await mockFetch();
    data = authenticated;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const logoutMock = async () => {
  try {
    await mockFetch();
    data = guest;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
