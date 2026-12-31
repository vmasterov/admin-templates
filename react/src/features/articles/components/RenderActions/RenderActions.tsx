import { Dropdown } from '@/shared/ui/Dropdown/Dropdown.tsx';
import styles from './RenderActions.module.css';
import type { IArticleDTO } from '@/features/articles/types/article.type.ts';
import { buildPath } from '@/shared/config/router.config.ts';

export interface IRenderActions {
  row: IArticleDTO;
  editRow: (rowId: string) => void;
  deleteRow?: ((rowId: number | string) => Promise<void>) | undefined;
}

export function RenderActions({ row, deleteRow, editRow }: IRenderActions) {
  const handleEditClick = () => {
    const path = buildPath('articleEdit', { id: String(row.id) });
    editRow(path);
  };

  const handleDeleteClick = async () => {
    await deleteRow?.(row.id);
  };

  return (
    <Dropdown closeOnContentClick={true}>
      <button className={styles.button} type="button" onClick={handleEditClick}>
        Редактировать
      </button>
      {deleteRow && (
        <button className={styles.button} type="button" onClick={handleDeleteClick}>
          Удалить
        </button>
      )}
    </Dropdown>
  );
}
