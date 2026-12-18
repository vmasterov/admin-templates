import { mockArticlesConfig } from './mock/mockArticlesConfig';
import { randomDelay } from '@/shared/helpers';
import type { TFetchConfig } from '../types/api';

export const fetchConfig: TFetchConfig = async () => {
  await randomDelay();

  return mockArticlesConfig;
};
