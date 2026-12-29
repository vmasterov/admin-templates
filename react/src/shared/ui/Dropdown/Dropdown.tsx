import { type PropsWithChildren, useEffect, useLayoutEffect, useRef, useState } from 'react';
import styles from './Dropdown.module.css';

export interface IDropdownProps {
  buttonWidth?: number;
  buttonHeight?: number;
  buttonContent?: string;
  isButtonActive?: boolean;
  closeOnContentClick?: boolean;
}

export function Dropdown({
  buttonWidth = 25,
  buttonHeight = 25,
  buttonContent = '︙',
  isButtonActive,
  closeOnContentClick,
  children,
}: PropsWithChildren<IDropdownProps>) {
  const [isDropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const [isRightMode, setIsRightMode] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const dropdownContentRef = useRef<HTMLDivElement | null>(null);

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  const handleClickOutside = (event: PointerEvent) => {
    if (dropdownRef.current?.contains(event.target as Node)) {
      return;
    }

    setDropdownOpen(false);
  };

  const handleDropdownContent = () => {
    if (!closeOnContentClick) {
      return;
    }

    setDropdownOpen(false);
  };

  useLayoutEffect(() => {
    if (!dropdownContentRef.current) {
      setIsRightMode(false);
      return;
    }

    const documentWidth = document.documentElement.clientWidth;
    const dropdownContentRect = dropdownContentRef.current.getBoundingClientRect();
    setIsRightMode(dropdownContentRect.right > documentWidth);
  }, [isDropdownOpen]);

  useEffect(() => {
    if (!isDropdownOpen) {
      return;
    }

    document.addEventListener('pointerdown', handleClickOutside);

    return () => document.removeEventListener('pointerdown', handleClickOutside);
  }, [isDropdownOpen]);

  return (
    <div ref={dropdownRef} className={styles.dropdown}>
      <button
        type="button"
        onClick={toggleDropdown}
        style={{ width: buttonWidth, height: buttonHeight }}
        className={`${styles.dropdownButton} ${isButtonActive ? styles.dropdownButtonActive : ''}`}
      >
        {buttonContent}
      </button>
      {isDropdownOpen && (
        <div
          ref={dropdownContentRef}
          className={`${styles.dropdownContent} ${isRightMode ? styles.alignRight : ''}`}
          onClick={handleDropdownContent}
        >
          {children}
        </div>
      )}
    </div>
  );
}
