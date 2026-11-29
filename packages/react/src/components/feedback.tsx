import type { CSSProperties, ReactNode } from "react";
import { Icon } from "../icons";
import { cx } from "../utils";

export interface ProgressProps {
  value: number;
  max?: number;
  tone?: "accent" | "success" | "danger";
  label?: string;
}

export function Progress({ value, max = 100, tone = "accent", label = "Progress" }: ProgressProps) {
  const clamped = Math.min(Math.max(value, 0), max);
  const percent = max === 0 ? 0 : Math.round((clamped / max) * 100);
  return (
    <div
      className={cx("uc-progress", tone !== "accent" && `uc-progress--${tone}`)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={clamped}
    >
      <div className="uc-progress__bar" style={{ width: `${percent}%` }} />
    </div>
  );
}

export function Spinner({ label = "Loading", large = false }: { label?: string; large?: boolean }) {
  return (
    <span className={cx("uc-spinner", large && "uc-spinner--lg")} role="status">
      <span className="uc-visually-hidden">{label}</span>
    </span>
  );
}

export interface SkeletonProps {
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
  circle?: boolean;
  className?: string;
}

export function Skeleton({ width, height, circle = false, className }: SkeletonProps) {
  return (
    <span
      className={cx("uc-skeleton", circle && "uc-skeleton--circle", className)}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}

export interface EmptyStateProps {
  title: ReactNode;
  text?: ReactNode;
  icon?: ReactNode;
  actions?: ReactNode;
}

export function EmptyState({ title, text, icon, actions }: EmptyStateProps) {
  return (
    <div className="uc-empty">
      <span className="uc-empty__icon">{icon ?? <Icon name="inbox" size={22} />}</span>
      <h3 className="uc-empty__title">{title}</h3>
      {text ? <p className="uc-empty__text">{text}</p> : null}
      {actions ? <div className="uc-empty__actions">{actions}</div> : null}
    </div>
  );
}
