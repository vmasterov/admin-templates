import { Dropdown } from '@/shared/ui/Dropdown/Dropdown.tsx';
import styles from './RenderActions.module.css';

export function RenderActions() {
  const handleEditClick = () => {
    console.log('handleEditClick');
  };

  const handleDeleteClick = () => {
    console.log('handleDeleteClick');
  };

  return (
    <Dropdown closeOnContentClick={true}>
      <button className={styles.button} type="button" onClick={handleEditClick}>
        Редактировать
      </button>
      <button className={styles.button} type="button" onClick={handleDeleteClick}>
        Удалить
      </button>
    </Dropdown>
  );
}
