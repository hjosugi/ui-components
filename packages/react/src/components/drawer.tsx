import { useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";
import { Icon } from "../icons";

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  closeLabel?: string;
}

export function Drawer({ open, onClose, title, children, footer, closeLabel = "Close panel" }: DrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="uc-drawer"
      aria-labelledby={titleId}
      onClose={() => {
        if (open) onClose();
      }}
    >
      <div className="uc-drawer__header">
        <h2 className="uc-drawer__title" id={titleId}>
          {title}
        </h2>
        <button type="button" className="uc-icon-btn uc-icon-btn--sm uc-icon-btn--ghost" onClick={onClose} aria-label={closeLabel}>
          <Icon name="x" size={16} />
        </button>
      </div>
      <div className="uc-drawer__body">{children}</div>
      {footer ? <div className="uc-drawer__footer">{footer}</div> : null}
    </dialog>
  );
}
