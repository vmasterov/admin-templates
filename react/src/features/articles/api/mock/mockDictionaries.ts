export interface IDictionaryItem {
  id: number;
  name: string;
}

export interface IStatusDictionaryItem {
  value: 'publish' | 'unpublish';
  label: string;
}

export const mockCategories: IDictionaryItem[] = [
  { id: 1, name: 'Frontend' },
  { id: 2, name: 'Backend' },
  { id: 3, name: 'DevOps' },
  { id: 4, name: 'Архитектура' },
  { id: 5, name: 'Тестирование' },
];

export const mockTags: IDictionaryItem[] = [
  { id: 1, name: 'React' },
  { id: 2, name: 'TypeScript' },
  { id: 3, name: 'Node.js' },
  { id: 4, name: 'Docker' },
  { id: 5, name: 'FSD' },
  { id: 6, name: 'Performance' },
  { id: 7, name: 'CI/CD' },
  { id: 8, name: 'Jest' },
];

export const mockAuthors: IDictionaryItem[] = [
  { id: 1, name: 'Алексей Смирнов' },
  { id: 2, name: 'Мария Иванова' },
  { id: 3, name: 'Дмитрий Козлов' },
  { id: 4, name: 'Елена Соколова' },
];

export const mockStatuses: IStatusDictionaryItem[] = [
  { value: 'publish', label: 'Опубликовано' },
  { value: 'unpublish', label: 'Черновик' },
];
