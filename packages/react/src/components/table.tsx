import type { ReactNode, TableHTMLAttributes } from "react";
import { cx } from "../utils";

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  children: ReactNode;
  caption?: ReactNode;
  striped?: boolean;
  compact?: boolean;
}

export function Table({ children, caption, striped = false, compact = false, className, ...rest }: TableProps) {
  return (
    <div className="uc-table-wrap">
      <table className={cx("uc-table", striped && "uc-table--striped", compact && "uc-table--compact", className)} {...rest}>
        {caption ? <caption>{caption}</caption> : null}
        {children}
      </table>
    </div>
  );
}
