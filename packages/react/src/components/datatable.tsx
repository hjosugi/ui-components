import { useMemo, useState } from "react";
import type { ReactNode } from "react";

export interface DataColumn<T> {
  key: string;
  header: ReactNode;
  sortable?: boolean;
  align?: "start" | "end";
  render?: (row: T) => ReactNode;
  sortValue?: (row: T) => string | number;
}

export interface DataTableProps<T> {
  columns: DataColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  caption?: ReactNode;
  initialSort?: { key: string; direction: "asc" | "desc" };
}

type SortState = { key: string; direction: "asc" | "desc" };

export function DataTable<T>({ columns, rows, rowKey, caption, initialSort }: DataTableProps<T>) {
  const [sort, setSort] = useState<SortState | null>(initialSort ?? null);

  const sorted = useMemo(() => {
    if (!sort) return rows;
    const column = columns.find((item) => item.key === sort.key);
    const getValue: (row: T) => string | number =
      column?.sortValue ??
      ((row: T) => {
        const value = (row as Record<string, unknown>)[sort.key];
        return typeof value === "number" ? value : String(value ?? "");
      });

    return [...rows].sort((left, right) => {
      const a = getValue(left);
      const b = getValue(right);
      const result = typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b), "ja");
      return sort.direction === "asc" ? result : -result;
    });
  }, [columns, rows, sort]);

  function toggle(key: string) {
    setSort((current) =>
      current?.key === key
        ? { key, direction: current.direction === "asc" ? "desc" : "asc" }
        : { key, direction: "asc" },
    );
  }

  return (
    <div className="uc-table-wrap">
      <table className="uc-table">
        {caption ? <caption>{caption}</caption> : null}
        <thead>
          <tr>
            {columns.map((column) => {
              const active = sort?.key === column.key;
              const ariaSort = active ? (sort.direction === "asc" ? "ascending" : "descending") : undefined;
              return (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={ariaSort}
                  className={column.align === "end" ? "uc-table__num" : undefined}
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      className="uc-table__sort"
                      data-sorted={active ? "true" : undefined}
                      onClick={() => toggle(column.key)}
                    >
                      {column.header}
                      <span className="uc-table__sort-icon" aria-hidden="true">
                        {active ? (sort.direction === "asc" ? "↑" : "↓") : "↕"}
                      </span>
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((column) => (
                <td key={column.key} className={column.align === "end" ? "uc-table__num" : undefined}>
                  {column.render ? column.render(row) : String((row as Record<string, unknown>)[column.key] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
