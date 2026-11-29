import { useState } from "react";
import { Icon } from "../icons";
import { cx } from "../utils";

const weekdays = ["日", "月", "火", "水", "木", "金", "土"];

function isoDate(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export interface CalendarProps {
  initialYear?: number;
  initialMonth?: number;
  defaultSelected?: string;
  onSelect?: (date: string) => void;
  label?: string;
}

export function Calendar({ initialYear, initialMonth, defaultSelected, onSelect, label = "カレンダー" }: CalendarProps) {
  const today = new Date();
  const [view, setView] = useState({
    year: initialYear ?? today.getFullYear(),
    month: initialMonth ?? today.getMonth(),
  });
  const [selected, setSelected] = useState(defaultSelected);

  const firstDay = new Date(view.year, view.month, 1).getDay();
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
  const daysInPrevMonth = new Date(view.year, view.month, 0).getDate();
  const cells: { year: number; month: number; day: number; muted: boolean; key: string }[] = [];

  for (let index = firstDay - 1; index >= 0; index -= 1) {
    const day = daysInPrevMonth - index;
    const month = view.month - 1;
    const year = month < 0 ? view.year - 1 : view.year;
    const normalized = month < 0 ? 11 : month;
    cells.push({ year, month: normalized, day, muted: true, key: isoDate(year, normalized, day) });
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({ year: view.year, month: view.month, day, muted: false, key: isoDate(view.year, view.month, day) });
  }

  while (cells.length % 7 !== 0) {
    const day = cells.length - firstDay - daysInMonth + 1;
    const month = view.month + 1;
    const year = month > 11 ? view.year + 1 : view.year;
    const normalized = month > 11 ? 0 : month;
    cells.push({ year, month: normalized, day, muted: true, key: isoDate(year, normalized, day) });
  }

  function move(delta: number) {
    setView((current) => {
      const month = current.month + delta;
      if (month < 0) return { year: current.year - 1, month: 11 };
      if (month > 11) return { year: current.year + 1, month: 0 };
      return { year: current.year, month };
    });
  }

  const todayKey = isoDate(today.getFullYear(), today.getMonth(), today.getDate());

  return (
    <div className="uc-calendar" aria-label={label}>
      <div className="uc-calendar__head">
        <button type="button" className="uc-icon-btn uc-icon-btn--sm" onClick={() => move(-1)} aria-label="前の月">
          <Icon name="chevronLeft" size={16} />
        </button>
        <h3 className="uc-calendar__title" aria-live="polite">
          {view.year}年 {view.month + 1}月
        </h3>
        <button type="button" className="uc-icon-btn uc-icon-btn--sm" onClick={() => move(1)} aria-label="次の月">
          <Icon name="chevronRight" size={16} />
        </button>
      </div>
      <div className="uc-calendar__grid" aria-label={`${view.year}年${view.month + 1}月`}>
        {weekdays.map((day) => (
          <span key={day} className="uc-calendar__dow" aria-hidden="true">
            {day}
          </span>
        ))}
        {cells.map((cell) => {
          const isToday = cell.key === todayKey;
          return (
            <button
              key={cell.key}
              type="button"
              className={cx("uc-calendar__day", cell.muted && "uc-calendar__day--muted")}
              aria-current={isToday ? "date" : undefined}
              aria-pressed={cell.key === selected}
              aria-label={`${cell.year}年${cell.month + 1}月${cell.day}日`}
              onClick={() => {
                setSelected(cell.key);
                onSelect?.(cell.key);
                if (cell.muted) setView({ year: cell.year, month: cell.month });
              }}
            >
              {cell.day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
