import type { IPaginationState } from '@/shared/lib/table/types';
import { type ChangeEvent, useMemo, useState } from 'react';
import styles from './Pagination.module.css';

export interface IPaginationProps {
  pagination: IPaginationState;
  onPageChange: (page: number) => Promise<void>;
  onLimitChange: (limit: number) => Promise<void>;
}

export function Pagination({ pagination, onPageChange, onLimitChange }: IPaginationProps) {
  const [draft, setDraft] = useState<string | null>(null);

  const maxPageNumber = Math.max(1, Math.ceil(pagination.total / (pagination.limit || 1)));

  const handleInputPage = (event: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
    const value = Number(event.target.value);

    if (Number.isNaN(value)) {
      return;
    }

    const normalizedValue = value > maxPageNumber ? maxPageNumber : value;

    setDraft(normalizedValue === 0 ? '' : String(normalizedValue));

    if (!normalizedValue) {
      return;
    }

    if (pagination.page === normalizedValue) {
      return;
    }

    void onPageChange(normalizedValue);
  };

  const handleClickPage = (direction = 1) => {
    const page = pagination.page + direction;

    setDraft(null);
    void onPageChange(page);
  };

  const handleSelectLimit = (event: ChangeEvent<HTMLSelectElement, HTMLSelectElement>) => {
    setDraft(null);
    void onLimitChange(Number(event.target.value));
  };

  const isNextButtonDisabled = useMemo(
    () => pagination.limit * Number(pagination.page) >= pagination.total,
    [pagination.limit, pagination.total, pagination.page],
  );

  return (
    <div className={styles.pagination}>
      <div className={styles.block}>
        <button
          className={styles.control}
          disabled={pagination.page === 1}
          type="button"
          onClick={() => handleClickPage(-1)}
        >
          Назад
        </button>
        <button
          className={styles.control}
          disabled={isNextButtonDisabled}
          type="button"
          onClick={() => handleClickPage()}
        >
          Вперед
        </button>
      </div>

      <div className={styles.block}>
        <span>Страница</span>
        <input
          className={styles.field}
          name="page"
          type="text"
          value={draft ?? pagination.page}
          onBlur={() => setDraft(null)}
          onChange={(event) => handleInputPage(event)}
        />{' '}
        <span>из {maxPageNumber}</span>
      </div>

      <div className={styles.block}>
        <span>Показывать по </span>
        <select
          className={styles.pageLimitSelect}
          name="paginationSelect"
          value={pagination.limit}
          onChange={(event) => handleSelectLimit(event)}
        >
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="30">30</option>
          <option value={pagination.total}>Все</option>
        </select>
      </div>
    </div>
  );
}
