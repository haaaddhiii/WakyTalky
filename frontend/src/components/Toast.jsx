import { useEffect, useRef } from 'react';
import { CheckIcon, CloseIcon } from './icons';

export default function Toast({ toast, onClose }) {
  const ref = useRef(null);

  // Shown as a popover so it sits above an open <dialog>.
  useEffect(() => {
    const el = ref.current;
    if (!toast || !el?.showPopover) return;
    if (el.matches(':popover-open')) el.hidePopover();
    el.showPopover();
  }, [toast]);

  if (!toast) return null;
  return (
    <div ref={ref} popover="manual" className="toast" role={toast.type === 'error' ? 'alert' : 'status'}>
      <span className={`toast-mark toast-${toast.type}`} aria-hidden="true">
        {toast.type === 'success' ? <CheckIcon size={13} weight={4} /> : toast.type === 'info' ? 'i' : '!'}
      </span>
      <span className="toast-text">{toast.message}</span>
      <button className="toast-close" onClick={onClose} aria-label="Dismiss">
        <CloseIcon size={13} weight={3} />
      </button>
    </div>
  );
}
