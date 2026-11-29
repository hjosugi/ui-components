import { forwardRef } from "react";
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cx } from "../utils";

export interface FieldProps {
  label?: ReactNode;
  htmlFor?: string;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

export function Field({ label, htmlFor, hint, error, required = false, className, children }: FieldProps) {
  return (
    <div className={cx("uc-field", className)}>
      {label ? (
        <label className="uc-label" htmlFor={htmlFor}>
          {label}
          {required ? (
            <span className="uc-label__required" aria-hidden="true">
              {" "}
              *
            </span>
          ) : null}
        </label>
      ) : null}
      {children}
      {error ? (
        <span className="uc-error" role="alert">
          {error}
        </span>
      ) : hint ? (
        <span className="uc-help">{hint}</span>
      ) : null}
    </div>
  );
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ invalid = false, className, ...rest }, ref) {
  return <input ref={ref} className={cx("uc-input", className)} aria-invalid={invalid || undefined} {...rest} />;
});

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }>(
  function Textarea({ invalid = false, className, ...rest }, ref) {
    return <textarea ref={ref} className={cx("uc-textarea", className)} aria-invalid={invalid || undefined} {...rest} />;
  },
);

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(function Select(
  { className, children, ...rest },
  ref,
) {
  return (
    <select ref={ref} className={cx("uc-select", className)} {...rest}>
      {children}
    </select>
  );
});

export interface ChoiceProps extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode;
  hint?: ReactNode;
}

export function Checkbox({ label, hint, className, ...rest }: ChoiceProps) {
  return (
    <label className={cx("uc-choice", className)}>
      <input type="checkbox" {...rest} />
      <span className="uc-choice__text">
        <span>{label}</span>
        {hint ? <span className="uc-choice__hint">{hint}</span> : null}
      </span>
    </label>
  );
}

export function Radio({ label, hint, className, ...rest }: ChoiceProps) {
  return (
    <label className={cx("uc-choice", className)}>
      <input type="radio" {...rest} />
      <span className="uc-choice__text">
        <span>{label}</span>
        {hint ? <span className="uc-choice__hint">{hint}</span> : null}
      </span>
    </label>
  );
}

export interface SwitchProps extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode;
}

export function Switch({ label, className, ...rest }: SwitchProps) {
  return (
    <label className={cx("uc-switch", className)}>
      <input type="checkbox" role="switch" {...rest} />
      <span className="uc-switch__track" aria-hidden="true" />
      <span>{label}</span>
    </label>
  );
}

export interface SliderProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  formatValue?: (value: number) => string;
}

export function Slider({ label, formatValue, className, ...rest }: SliderProps) {
  const raw = rest.value ?? rest.defaultValue ?? 0;
  const numeric = typeof raw === "number" ? raw : Number(raw);
  const shown = Number.isFinite(numeric) && formatValue ? formatValue(numeric) : String(raw);
  return (
    <div className={cx("uc-slider", className)}>
      <input type="range" aria-label={label} {...rest} />
      <span className="uc-slider__value" aria-hidden="true">
        {shown}
      </span>
    </div>
  );
}
