import { useEffect, useRef, useState } from 'react';
import styles from './RenderActions.module.css';

export function RenderActions() {
  const [isRenderActionsOpen, setIsRenderActionsOpen] = useState<boolean>(false);

  const renderActionsRef = useRef<HTMLDivElement | null>(null);

  const toggleRenderActions = () => {
    setIsRenderActionsOpen((prev) => !prev);
  };

  const handleClickOutside = (event: PointerEvent) => {
    if (renderActionsRef.current?.contains(event.target as Node)) {
      return;
    }

    setIsRenderActionsOpen(false);
  };

  useEffect(() => {
    if (!isRenderActionsOpen) {
      return;
    }

    document.addEventListener('pointerdown', handleClickOutside);

    return () => document.removeEventListener('pointerdown', handleClickOutside);
  }, [isRenderActionsOpen]);

  return (
    <div ref={renderActionsRef} className={styles.renderAction}>
      <button type="button" onClick={toggleRenderActions} className={styles.renderActionButton}>
        ...
      </button>
      {isRenderActionsOpen && (
        <div className={styles.renderActionContent}>
          <button type="button">Редактировать</button>
          <button type="button">Удалить</button>
        </div>
      )}
    </div>
  );
}
