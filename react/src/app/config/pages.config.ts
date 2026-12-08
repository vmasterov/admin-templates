import type { TPages } from '@/app/types';
import type { routes } from '@/shared/config/router.config.ts';
import { Articles } from '@/pages/Articles.tsx';
import { ArticleCreate } from '@/pages/ArticleCreate.tsx';
import { ArticleEdit } from '@/pages/ArticleEdit.tsx';
import { Comments } from '@/pages/Comments.tsx';
import { Login } from '@/pages/Login.tsx';

export const pagesConfig: TPages<typeof routes> = {
  articles: Articles,
  articleCreate: ArticleCreate,
  articleEdit: ArticleEdit,
  comments: Comments,
  login: Login,
};
