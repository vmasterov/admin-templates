import styles from './Toolbar.module.css';

export function Toolbar() {
  return (
    <input
      className={styles.toolbar}
      type="text"
      name="toolbar"
      placeholder="Поиск по заголовку (от 3 символов)..."
    />
  );
}
