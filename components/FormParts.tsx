import type { Ref } from "react";
import { Icon } from "./Icon";

export type Errors = Record<string, string | undefined>;

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Error summary at the top of a form: focused on a failed submit, each line links to its field. */
export function ErrorSummary({ errors, ref }: { errors: Errors; ref: Ref<HTMLDivElement> }) {
  const list = Object.entries(errors).filter((e): e is [string, string] => !!e[1]);
  if (!list.length) return null;
  return (
    <div ref={ref} tabIndex={-1} className="notice notice--error" role="alert" aria-labelledby="summary-title">
      <Icon name="alert" />
      <div>
        <p id="summary-title" className="t-label-lg">
          {list.length === 1 ? "1 thing needs fixing" : `${list.length} things need fixing`}
        </p>
        <ul className="list-reset">
          {list.map(([k, msg]) => (
            <li key={k}>
              <a href={`#${k}`} className="inline-link">
                {msg}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** The message under a field. Its id is `${name}-error`, for the field's aria-describedby. */
export function FieldError({ name, errors }: { name: string; errors: Errors }) {
  return errors[name] ? (
    <p id={`${name}-error`} className="field__error t-caption">
      <Icon name="alert" size={16} /> {errors[name]}
    </p>
  ) : null;
}

/** aria-describedby for a field: its help text (if any) then its error (if any). */
export function describedBy(name: string, errors: Errors, help?: boolean) {
  return [help && `${name}-help`, errors[name] && `${name}-error`].filter(Boolean).join(" ") || undefined;
}
