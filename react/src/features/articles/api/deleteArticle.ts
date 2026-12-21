import type { TDeleteArticle } from '../types/api';
import { deleteMockArticle } from './mock/mockArticlesDTO';
import { randomDelay } from '@/shared/helpers';

export const deleteArticle: TDeleteArticle = async (articleId) => {
  await randomDelay();
  deleteMockArticle(Number(articleId));
};
