import type { IColumnConfig } from '@/shared/lib/table/types';
import { mockCategories, mockStatuses, mockTags } from './mockDictionaries';

export const mockArticlesConfig: IColumnConfig[] = [
  {
    id: 1,
    name: 'id',
    label: 'ID',
    isSortable: true,
    isFilterable: false,
    order: 1,
  },
  {
    id: 2,
    name: 'title',
    label: 'Заголовок',
    isSortable: true,
    isFilterable: false,
    order: 2,
  },
  {
    id: 3,
    name: 'category',
    label: 'Категория',
    isSortable: true,
    isFilterable: true,
    filterOptions: mockCategories.map(({ name }) => ({ value: name, label: name })),
    order: 3,
  },
  {
    id: 4,
    name: 'status',
    label: 'Статус',
    isSortable: true,
    isFilterable: true,
    filterOptions: mockStatuses.map(({ value, label }) => ({ value, label })),
    order: 4,
  },
  {
    id: 5,
    name: 'tags',
    label: 'Теги',
    isSortable: false,
    isFilterable: true,
    filterOptions: mockTags.map(({ name }) => ({ value: name, label: name })),
    order: 5,
  },
  {
    id: 6,
    name: 'publishedAt',
    label: 'Дата публикации',
    isSortable: true,
    isFilterable: false,
    order: 6,
  },
  {
    id: 7,
    name: 'author',
    label: 'Автор',
    isSortable: false,
    isFilterable: false,
    order: 7,
  },
];
