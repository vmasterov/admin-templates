import type { IColumnConfig } from '@/shared/lib/table/types';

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
    isSortable: false,
    isFilterable: true,
    order: 2,
  },
  {
    id: 3,
    name: 'category',
    label: 'Категория',
    isSortable: false,
    isFilterable: true,
    order: 3,
  },
  {
    id: 4,
    name: 'status',
    label: 'Статус',
    isSortable: false,
    isFilterable: true,
    order: 4,
  },
  {
    id: 5,
    name: 'tags',
    label: 'Теги',
    isSortable: false,
    isFilterable: true,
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
  { id: 7, name: 'author', label: 'Автор', isSortable: false, isFilterable: true, order: 7 },
];
