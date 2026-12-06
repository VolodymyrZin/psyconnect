import css from './ModalOverlay.module.css';
import { IconX } from '@tabler/icons-react';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

export interface ModalOverlayProps {
  children: ReactNode;
  onClose: () => void;
  showCloseButton: boolean;
}

export default function ModalOverlay({
  children,
  onClose,
  showCloseButton,
}: ModalOverlayProps) {
  const [isClosing, setIsClosing] = useState(false);
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(
    null
  );
  const handleClose = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 500);
  }, [isClosing, onClose]);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      setPortalContainer(document.body);
    });

    return () => cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleClose]);

  if (!portalContainer) return null;

  return createPortal(
    <div
      onClick={handleClose}
      className={`${css.backdrop} ${isClosing ? css.backdropClosing : ''}`}
    >
      <div
        onClick={e => e.stopPropagation()}
        className={`${css.modalBox} ${isClosing ? css.modalClosing : ''}`}
      >
        {showCloseButton && (
          <button
            onClick={handleClose}
            type="button"
            className={css.closeBtn}
            aria-label="Close modal"
          >
            <IconX
              stroke={2}
              color="#404943"
              aria-hidden="true"
              className={`${css.iconX} ${isClosing ? css.iconXRotated : ''}`}
            />
          </button>
        )}
        {children}
      </div>
    </div>,
    portalContainer
  );
}
