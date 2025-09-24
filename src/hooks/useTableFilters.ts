import { useState, useRef, useEffect, useCallback } from 'react';

interface UseTableFiltersReturn {
  isFilterActive: { [key: string]: boolean };
  activeFilterId: string | null;
  filterRefs: React.MutableRefObject<{ [key: string]: HTMLDivElement | null }>;
  handleFilterToggle: (headerId: string) => void;
  handleFilterClose: () => void;
  setIsFilterActive: React.Dispatch<React.SetStateAction<{ [key: string]: boolean }>>;
}

export const useTableFilters = (): UseTableFiltersReturn => {
  const [isFilterActive, setIsFilterActive] = useState<{ [key: string]: boolean }>({});
  const [activeFilterId, setActiveFilterId] = useState<string | null>(null);
  const filterRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const handleFilterToggle = useCallback((headerId: string) => {
    setActiveFilterId(prev => prev === headerId ? null : headerId);
  }, []);

  const handleFilterClose = useCallback(() => {
    setActiveFilterId(null);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (activeFilterId && filterRefs.current[activeFilterId]) {
        const filterElement = filterRefs.current[activeFilterId];
        if (filterElement && !filterElement.contains(event.target as Node)) {
          handleFilterClose();
        }
      }
    };

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && activeFilterId) {
        event.preventDefault();
        event.stopPropagation();
        setActiveFilterId(null);
      }
    };

    if (activeFilterId) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscapeKey);

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('keydown', handleEscapeKey);
      };
    }
  }, [activeFilterId, handleFilterClose]);

  return {
    isFilterActive,
    activeFilterId,
    filterRefs,
    handleFilterToggle,
    handleFilterClose,
    setIsFilterActive,
  };
}; 