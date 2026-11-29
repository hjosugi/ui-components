import { useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  closeLabel?: string;
}

export function Modal({ open, onClose, title, children, footer, closeLabel = "Close dialog" }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="uc-modal"
      aria-labelledby={titleId}
      onClose={() => {
        if (open) onClose();
      }}
    >
      <div className="uc-modal__header">
        <h2 className="uc-modal__title" id={titleId}>
          {title}
        </h2>
        <button type="button" className="uc-icon-btn uc-icon-btn--sm uc-icon-btn--ghost" onClick={onClose} aria-label={closeLabel}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
      <div className="uc-modal__body">{children}</div>
      {footer ? <div className="uc-modal__footer">{footer}</div> : null}
    </dialog>
  );
}
