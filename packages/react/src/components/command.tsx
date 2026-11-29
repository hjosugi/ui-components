import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "../icons";

export interface CommandItem {
  id: string;
  label: string;
  hint?: string;
  group?: string;
  keywords?: string;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: CommandItem[];
  onSelect?: (item: CommandItem) => void;
  placeholder?: string;
  label?: string;
  emptyText?: string;
}

export function CommandPalette({
  open,
  onClose,
  items,
  onSelect,
  placeholder = "コマンドを検索",
  label = "コマンドパレット",
  emptyText = "一致するコマンドがありません。",
}: CommandPaletteProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const value = query.trim().toLowerCase();
  const filtered = value
    ? items.filter((item) => [item.label, item.hint, item.group, item.keywords].filter(Boolean).join(" ").toLowerCase().includes(value))
    : items;

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) {
      setQuery("");
      setActive(0);
      element.showModal();
      window.setTimeout(() => input.current?.focus(), 0);
    } else if (!open && element.open) {
      element.close();
    }
  }, [open]);

  function choose(item: CommandItem) {
    onSelect?.(item);
    onClose();
  }

  return (
    <dialog
      ref={dialog}
      className="uc-command"
      aria-labelledby={titleId}
      onClose={() => {
        if (open) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          setActive((index) => (filtered.length === 0 ? 0 : (index + 1) % filtered.length));
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          setActive((index) => (filtered.length === 0 ? 0 : (index - 1 + filtered.length) % filtered.length));
        } else if (event.key === "Enter") {
          const item = filtered[active];
          if (item) {
            event.preventDefault();
            choose(item);
          }
        }
      }}
    >
      <h2 className="uc-visually-hidden" id={titleId}>
        {label}
      </h2>
      <div className="uc-command__search">
        <Icon name="search" size={18} />
        <input
          ref={input}
          className="uc-command__input"
          type="text"
          value={query}
          placeholder={placeholder}
          aria-label={label}
          aria-controls={`${titleId}-list`}
          aria-activedescendant={filtered[active] ? `${titleId}-item-${filtered[active].id}` : undefined}
          role="combobox"
          aria-expanded="true"
          aria-autocomplete="list"
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
        />
      </div>
      {filtered.length === 0 ? (
        <p className="uc-command__empty">{emptyText}</p>
      ) : (
        <ul className="uc-command__list" id={`${titleId}-list`} role="listbox" aria-label={label}>
          {filtered.map((item, index) => (
            <li key={item.id} role="presentation">
              <button
                type="button"
                id={`${titleId}-item-${item.id}`}
                role="option"
                className="uc-command__item"
                aria-selected={index === active}
                onMouseEnter={() => setActive(index)}
                onClick={() => choose(item)}
              >
                <span>{item.label}</span>
                {item.hint ? <span className="uc-command__hint">{item.hint}</span> : null}
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="uc-command__footer">
        <span>↑↓ 移動</span>
        <span>Enter 実行</span>
        <span>Esc 閉じる</span>
      </div>
    </dialog>
  );
}
