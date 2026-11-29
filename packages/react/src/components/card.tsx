import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  raised?: boolean;
  interactive?: boolean;
}

export function Card({ raised = false, interactive = false, className, ...rest }: CardProps) {
  return <div className={cx("uc-card", raised && "uc-card--raised", interactive && "uc-card--interactive", className)} {...rest} />;
}

export interface CardHeaderProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function CardHeader({ title, subtitle, actions, children, className }: CardHeaderProps) {
  return (
    <div className={cx("uc-card__header", className)}>
      <div>
        {title ? <h3 className="uc-card__title">{title}</h3> : null}
        {subtitle ? <p className="uc-card__subtitle">{subtitle}</p> : null}
        {children}
      </div>
      {actions ? <div className="uc-row">{actions}</div> : null}
    </div>
  );
}

export function CardBody({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("uc-card__body", className)} {...rest} />;
}

export function CardFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("uc-card__footer", className)} {...rest} />;
}
