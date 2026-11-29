import type { ReactNode } from "react";
import { Icon } from "../icons";
import { cx } from "../utils";

export interface BreadcrumbItem {
  label: ReactNode;
  href?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="uc-breadcrumb" aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={index}>
              {item.href && !last ? (
                <a href={item.href}>{item.label}</a>
              ) : (
                <span aria-current={last ? "page" : undefined}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export interface PaginationProps {
  current: number;
  total: number;
  onChange: (page: number) => void;
  label?: string;
}

type PageCell = number | "gap";

function pageCells(current: number, total: number): PageCell[] {
  if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1);
  const pages = new Set([1, total, current - 1, current, current + 1].filter((page) => page >= 1 && page <= total));
  const sorted = [...pages].sort((a, b) => a - b);
  const cells: PageCell[] = [];
  let previous = 0;
  for (const page of sorted) {
    if (previous && page - previous > 1) cells.push("gap");
    cells.push(page);
    previous = page;
  }
  return cells;
}

export function Pagination({ current, total, onChange, label = "Pagination" }: PaginationProps) {
  return (
    <nav aria-label={label}>
      <ul className="uc-pagination">
        <li>
          <button type="button" className="uc-pagination__link" onClick={() => onChange(current - 1)} disabled={current <= 1} aria-label="Previous page">
            <Icon name="chevronLeft" size={16} />
          </button>
        </li>
        {pageCells(current, total).map((cell, index) =>
          cell === "gap" ? (
            <li key={`gap-${index}`} aria-hidden="true">
              <span className="uc-pagination__link">…</span>
            </li>
          ) : (
            <li key={cell}>
              <button
                type="button"
                className="uc-pagination__link"
                aria-current={cell === current ? "page" : undefined}
                aria-label={`Page ${cell}`}
                onClick={() => onChange(cell)}
              >
                {cell}
              </button>
            </li>
          ),
        )}
        <li>
          <button type="button" className="uc-pagination__link" onClick={() => onChange(current + 1)} disabled={current >= total} aria-label="Next page">
            <Icon name="chevronRight" size={16} />
          </button>
        </li>
      </ul>
    </nav>
  );
}

export interface NavbarLink {
  label: ReactNode;
  href: string;
  current?: boolean;
}

export interface NavbarProps {
  brand: ReactNode;
  brandHref?: string;
  links?: NavbarLink[];
  actions?: ReactNode;
  label?: string;
  className?: string;
}

export function Navbar({ brand, brandHref = "#", links = [], actions, label = "Main", className }: NavbarProps) {
  return (
    <div className={cx("uc-navbar", className)}>
      <a className="uc-navbar__brand" href={brandHref}>
        {brand}
      </a>
      <nav aria-label={label}>
        <ul className="uc-navbar__nav">
          {links.map((link) => (
            <li key={link.href}>
              <a className="uc-navbar__link" href={link.href} aria-current={link.current ? "page" : undefined}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {actions ? <div className="uc-navbar__actions">{actions}</div> : null}
    </div>
  );
}
