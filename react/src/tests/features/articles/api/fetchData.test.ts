import { expect, test } from 'vitest';
import { fetchData } from '@/features/articles/api/fetchData.ts';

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
