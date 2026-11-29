import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { cx } from "../utils";
import { Button } from "./button";
import { Icon } from "../icons";

export function Tooltip({ content, children }: { content: string; children: ReactNode }) {
  return (
    <span className="uc-tooltip" data-tooltip={content}>
      {children}
    </span>
  );
}

export interface MenuItem {
  id: string;
  label: ReactNode;
  onSelect?: () => void;
  checked?: boolean;
  separatorBefore?: boolean;
  disabled?: boolean;
}

export interface DropdownProps {
  label: string;
  items: MenuItem[];
  align?: "start" | "end";
  variant?: "primary" | "secondary" | "ghost";
}

export function Dropdown({ label, items, align = "start", variant = "secondary" }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (root.current && !root.current.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="uc-dropdown" ref={root}>
      <Button variant={variant} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {label}
        <Icon name="chevronDown" size={16} />
      </Button>
      {open ? (
        <ul className={cx("uc-menu", align === "end" && "uc-menu--end")} role="menu">
          {items.map((item) => (
            <li key={item.id} role="none">
              {item.separatorBefore ? <div className="uc-menu__separator" role="separator" /> : null}
              <button
                type="button"
                role="menuitem"
                className="uc-menu__item"
                aria-checked={item.checked}
                disabled={item.disabled}
                onClick={() => {
                  item.onSelect?.();
                  setOpen(false);
                }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
