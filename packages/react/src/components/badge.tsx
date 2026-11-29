import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils";

type Tone = "neutral" | "accent" | "success" | "warning" | "danger" | "info";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
  outline?: boolean;
  dot?: boolean;
}

export function Badge({ tone = "neutral", outline = false, dot = false, className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cx("uc-badge", tone !== "neutral" && `uc-badge--${tone}`, outline && "uc-badge--outline", className)}
      {...rest}
    >
      {dot ? <span className="uc-badge__dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

export interface ChipProps {
  children: ReactNode;
  onRemove?: () => void;
  removeLabel?: string;
}

export function Chip({ children, onRemove, removeLabel = "Remove" }: ChipProps) {
  return (
    <span className="uc-chip">
      {children}
      {onRemove ? (
        <button type="button" className="uc-chip__remove" onClick={onRemove} aria-label={removeLabel}>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      ) : null}
    </span>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="uc-kbd">{children}</kbd>;
}
