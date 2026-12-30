import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useDialog } from '../utils/useDialog';

interface Props {
  label: string;
  narrow?: boolean;
  onClose: () => void;
  children: ReactNode;
}

const Overlay = ({ label, narrow, onClose, children }: Props) => {
  useDialog(onClose);
  const closeRef = useRef<HTMLButtonElement>(null);
  // Read during the first render, before the page behind becomes inert.
  const [opener] = useState(() => document.activeElement as HTMLElement | null);

  useEffect(() => {
    closeRef.current?.focus();
    return () => opener?.focus();
  }, [opener]);

  return createPortal(
    <div className="overlay" role="dialog" aria-modal="true" aria-label={label}>
      <div className="overlay__backdrop" onClick={onClose} />
      <div className={narrow ? 'overlay__panel overlay__panel--narrow' : 'overlay__panel'}>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="overlay__close">
          <X size={18} />
        </button>
        <div className="overlay__scroll">{children}</div>
      </div>
    </div>,
    document.body
  );
};

export default Overlay;
