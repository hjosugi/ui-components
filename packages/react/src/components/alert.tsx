import type { ReactNode } from "react";
import { cx } from "../utils";
import { Icon } from "../icons";

export type FeedbackTone = "info" | "success" | "warning" | "danger";

const toneIcon = {
  info: "info",
  success: "check",
  warning: "alertTriangle",
  danger: "alertTriangle",
} as const;

export interface AlertProps {
  tone?: FeedbackTone;
  title?: ReactNode;
  children?: ReactNode;
  icon?: ReactNode;
  onClose?: () => void;
  closeLabel?: string;
  className?: string;
}

export function Alert({ tone = "info", title, children, icon, onClose, closeLabel = "Dismiss", className }: AlertProps) {
  return (
    <div className={cx("uc-alert", `uc-alert--${tone}`, className)} role={tone === "danger" ? "alert" : "status"}>
      {icon === null ? null : <span className="uc-alert__icon">{icon ?? <Icon name={toneIcon[tone]} size={18} />}</span>}
      <div className="uc-alert__body">
        {title ? <h3 className="uc-alert__title">{title}</h3> : null}
        {children}
      </div>
      {onClose ? (
        <button type="button" className="uc-alert__close" onClick={onClose} aria-label={closeLabel}>
          <Icon name="x" size={16} />
        </button>
      ) : null}
    </div>
  );
}

export interface ToastProps {
  title?: ReactNode;
  children?: ReactNode;
  tone?: "info" | "success" | "danger";
  onClose?: () => void;
  closeLabel?: string;
}

export function Toast({ title, children, tone = "info", onClose, closeLabel = "Dismiss" }: ToastProps) {
  return (
    <div className={cx("uc-toast", tone !== "info" && `uc-toast--${tone}`)} role={tone === "danger" ? "alert" : "status"}>
      <div className="uc-toast__body">
        {title ? <p className="uc-toast__title">{title}</p> : null}
        {children}
      </div>
      {onClose ? (
        <button type="button" className="uc-toast__close" onClick={onClose} aria-label={closeLabel}>
          <Icon name="x" size={16} />
        </button>
      ) : null}
    </div>
  );
}

export function ToastStack({ children }: { children: ReactNode }) {
  return <div className="uc-toast-stack">{children}</div>;
}
