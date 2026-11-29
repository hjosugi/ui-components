import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils";

export function Container({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("uc-container", className)} {...rest} />;
}

export interface PageHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  eyebrow?: ReactNode;
}

export function PageHeader({ title, description, actions, eyebrow }: PageHeaderProps) {
  return (
    <header className="uc-page-header">
      <div>
        {eyebrow ? <p className="uc-eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        {description ? <p>{description}</p> : null}
      </div>
      {actions ? <div className="uc-row">{actions}</div> : null}
    </header>
  );
}

export interface SectionProps {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  id?: string;
  className?: string;
}

export function Section({ title, description, actions, children, id, className }: SectionProps) {
  return (
    <section className={cx("uc-section", className)} id={id}>
      {title || description || actions ? (
        <div className="uc-page-header" style={{ paddingBlock: "var(--uc-space-5) var(--uc-space-3)" }}>
          <div>
            {title ? <h2>{title}</h2> : null}
            {description ? <p>{description}</p> : null}
          </div>
          {actions ? <div className="uc-row">{actions}</div> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function Footer({ children }: { children?: ReactNode }) {
  return (
    <footer className="uc-footer">
      <div className="uc-container">{children}</div>
    </footer>
  );
}

export interface StatProps {
  label: ReactNode;
  value: ReactNode;
  delta?: ReactNode;
  direction?: "up" | "down" | "flat";
  hint?: ReactNode;
}

export function Stat({ label, value, delta, direction = "flat", hint }: StatProps) {
  return (
    <div className="uc-stat">
      <span className="uc-stat__label">{label}</span>
      <span className="uc-stat__value">{value}</span>
      {delta ? (
        <span className={cx("uc-stat__delta", direction !== "flat" && `uc-stat__delta--${direction}`)}>
          {direction === "up" ? "↑ " : direction === "down" ? "↓ " : ""}
          {delta}
        </span>
      ) : null}
      {hint ? <span className="uc-stat__hint">{hint}</span> : null}
    </div>
  );
}
