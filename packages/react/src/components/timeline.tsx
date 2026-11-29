import type { ReactNode } from "react";
import { cx } from "../utils";

export interface TimelineItem {
  time?: ReactNode;
  title: ReactNode;
  body?: ReactNode;
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="uc-timeline">
      {items.map((item, index) => (
        <li className="uc-timeline__item" key={index}>
          {item.time ? <span className="uc-timeline__time">{item.time}</span> : null}
          <p className="uc-timeline__title">{item.title}</p>
          {item.body ? <p className="uc-timeline__body">{item.body}</p> : null}
        </li>
      ))}
    </ol>
  );
}

export interface StepperProps {
  steps: ReactNode[];
  current: number;
  label?: string;
}

export function Stepper({ steps, current, label = "Progress steps" }: StepperProps) {
  return (
    <ol className="uc-stepper" aria-label={label}>
      {steps.map((step, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <li
            key={index}
            className={cx("uc-stepper__step", done && "uc-stepper__step--done")}
            aria-current={active ? "step" : undefined}
          >
            <span className="uc-stepper__marker" aria-hidden="true">
              {done ? "✓" : index + 1}
            </span>
            <span>{step}</span>
          </li>
        );
      })}
    </ol>
  );
}

export interface SegmentedOption {
  value: string;
  label: ReactNode;
}

export function Segmented({
  options,
  value,
  onChange,
  label,
}: {
  options: SegmentedOption[];
  value: string;
  onChange: (value: string) => void;
  label: string;
}) {
  return (
    <div className="uc-segmented" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className="uc-segmented__option"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Rating({
  value,
  onChange,
  max = 5,
  label = "Rating",
}: {
  value: number;
  onChange?: (value: number) => void;
  max?: number;
  label?: string;
}) {
  return (
    <div className="uc-rating" role="group" aria-label={`${label}: ${value} of ${max}`}>
      {Array.from({ length: max }, (_, index) => {
        const score = index + 1;
        return (
          <button
            key={score}
            type="button"
            className="uc-rating__star"
            aria-label={`${score} of ${max}`}
            aria-pressed={score <= value}
            onClick={() => onChange?.(score)}
          >
            ★
          </button>
        );
      })}
      <span className="uc-rating__value">
        {value}/{max}
      </span>
    </div>
  );
}
