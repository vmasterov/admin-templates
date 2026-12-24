import { useEffect, useRef, useState } from 'react';

export interface IFiltersProp {
  isOpen1: boolean;
}

export function Filters() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const filtersRef = useRef<HTMLDivElement | null>(null);

  const openFilters = () => {
    setIsOpen(true);
  };

  const handleClickOutside = (event: PointerEvent) => {
    if (filtersRef.current?.contains(event.target as Node)) {
      return;
    }

    setIsOpen(false);
  };

  useEffect(() => {
    if (!filtersRef.current) {
      return;
    }

    document.addEventListener('pointerdown', handleClickOutside);

    return () => document.removeEventListener('pointerdown', handleClickOutside);
  }, [filtersRef]);

  return (
    <div ref={filtersRef}>
      <button onClick={openFilters}>⧩</button>
      {isOpen && <div>filters</div>}
    </div>
  );
}
