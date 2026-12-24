import type { TFetchData } from '../types/api';
import type { IArticleDTO } from '../types/article.type';
import { getMockArticlesDTO } from './mock/mockArticlesDTO';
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

export const fetchData: TFetchData<IArticleDTO> = async (params, signal) => {
  const { page = PAGE, limit = PAGE_LIMIT, sort = [], filters = {} } = params ?? {};

  const filtersSet: Record<string, Set<string>> = {};
  const { title, ...filterWithoutTitle } = filters;
  const titleField = title?.[0]?.trim() ?? '';
  const titleFilter = titleField.length >= 3 ? titleField : '';
  Object.entries(filterWithoutTitle).forEach((entry) => {
    filtersSet[entry[0]] = new Set<string>(entry[1]);
  });

  let updatedArticles = getMockArticlesDTO().filter((article) => {
    const matchesTitle = titleFilter
      ? article.title.toLowerCase().includes(titleFilter.toLowerCase())
      : true;

    const matchesOtherFilters = Object.keys(filtersSet).every((key) => {
      if (!isKeyInArticle(key, article)) {
        return true;
      }

      if (Array.isArray(article[key])) {
        return article[key].some((item) => filtersSet[key].has(item));
      }

      return filtersSet[key].has(String(article[key]));
    });

    return matchesTitle && matchesOtherFilters;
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

  if (signal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }

  return {
    data: updatedArticles,
    meta: {
      page,
      limit,
      total,
    },
  };
};
