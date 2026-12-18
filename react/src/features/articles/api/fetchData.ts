import type { TFetchData } from '../types/api';
import type { IArticleDTO } from '../types/article.type';
import { mockArticlesDTO } from './mock/mockArticlesDTO';
import { PAGE, PAGE_LIMIT } from '@/shared/constants/table/table.constant';
import { randomDelay } from '@/shared/helpers';

const isKeyInArticle = (key: unknown, article: IArticleDTO): key is keyof IArticleDTO => {
  return typeof key === 'string' && key in article;
};

const collator = new Intl.Collator('ru');

const compareValues = (a: unknown, b: unknown, direction: 1 | -1) => {
  if (typeof a === 'string' && typeof b === 'string') {
    return collator.compare(a, b) * direction;
  }

  if (typeof a === 'number' && typeof b === 'number') {
    return (a - b) * direction;
  }

  return 0;
};

export const fetchData: TFetchData<IArticleDTO> = async (params) => {
  const { page = PAGE, limit = PAGE_LIMIT, sort = [], filters = {} } = params ?? {};

  const filtersSet: Record<string, Set<string>> = {};

  Object.entries(filters).forEach((entry) => {
    filtersSet[entry[0]] = new Set<string>(entry[1]);
  });

  let updatedArticles = mockArticlesDTO.filter((article) => {
    return Object.keys(filtersSet).every((key) => {
      if (!isKeyInArticle(key, article)) {
        return true;
      }

      if (Array.isArray(article[key])) {
        return article[key].some((item) => filtersSet[key].has(item));
      }

      return filtersSet[key].has(String(article[key]));
    });
  });

  const sortOptions = sort.map((option): { field: string; direction: 1 | -1 } => {
    const direction = option.startsWith('-') ? -1 : 1;
    const field = direction === 1 ? option : option.slice(1);

    return { field, direction };
  });

  updatedArticles.sort((a, b) => {
    for (const { field, direction } of sortOptions) {
      if (!isKeyInArticle(field, a)) {
        continue;
      }

      const diff = compareValues(a[field], b[field], direction);

      if (diff !== 0) {
        return diff;
      }
    }

    return 0;
  });

  const total = updatedArticles.length;
  updatedArticles = updatedArticles.slice((page - 1) * limit, page * limit);

  await randomDelay();

  return {
    data: updatedArticles,
    meta: {
      page,
      limit,
      total,
    },
  };
};
