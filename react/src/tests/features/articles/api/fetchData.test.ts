import { expect, test } from 'vitest';
import { fetchData } from '@/features/articles/api/fetchData.ts';
import type { TFiltersState } from '@/shared/lib/table/types';

const cases: Array<{ name: string; filters: TFiltersState; expectedLength: number }> = [
  {
    name: 'tags (vm7) + title ("react")',
    filters: { tags: ['vm7'], title: ['react'] },
    expectedLength: 0,
  },
  {
    name: 'tags (TypeScript) + title ("react")',
    filters: { tags: ['TypeScript'], title: ['react'] },
    expectedLength: 2,
  },
  { name: 'title ("ReAcT")', filters: { title: ['ReAcT'] }, expectedLength: 2 },
  { name: 'пустой title ("")', filters: { title: [''] }, expectedLength: 10 },
  {
    name: 'пробелы по краям ("   react  ")',
    filters: { title: ['   react  '] },
    expectedLength: 2,
  },
  { name: 'пробел внутри ("   re act  ")', filters: { title: ['   re act  '] }, expectedLength: 0 },
  {
    name: 'точный несовпадающий ("Оптимизация рендеринга больших таблиц1")',
    filters: { title: ['Оптимизация рендеринга больших таблиц1'] },
    expectedLength: 0,
  },
  {
    name: 'подстрока с пробелом (" рендеринга больших")',
    filters: { title: [' рендеринга больших'] },
    expectedLength: 1,
  },
];

test('Проверка фильтрации', async () => {
  const options = {
    filters: {
      tags: ['vm7'],
    },
  };
  const response = await fetchData(options);

  console.log(response.data);

  expect(response.data.length).toBe(1);
});

test.each(cases)('Проверка фильтрации по $name', async ({ filters, expectedLength }) => {
  const response = await fetchData({ filters });
  console.log(response);
  expect(response.data).toHaveLength(expectedLength);
});

test('Проверка сортировки', async () => {
  const options = {
    filters: {
      category: ['Frontend'],
    },
    sort: ['id', '-status', 'category'],
  };

  const response = await fetchData(options);

  console.log(response.data);

  expect(response.data.length).toBe(6);
});
