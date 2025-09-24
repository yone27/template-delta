import { useEffect } from 'react';

/**
 * Hook para prevenir que la tecla ESC cierre modales, pero permitir
 * que funcione normalmente en componentes internos (como filtros de tablas)
 * 
 * @param isOpen - Estado que indica si el modal está abierto
 */
export const usePreventModalEscClose = (isOpen: boolean) => {
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        // Prevenir que el modal se cierre, pero permitir que el evento
        // se propague a componentes internos
        event.preventDefault();
      }
    };

    if (isOpen) {
      // Usar capture phase (true) para interceptar antes que Chakra UI
      document.addEventListener('keydown', handleEscKey, true);
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey, true);
    };
  }, [isOpen]);
}; 