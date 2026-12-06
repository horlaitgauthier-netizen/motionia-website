import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** Texts every field needs: the required/optional markers. */
export type FieldTexts = { required: string; optional: string };

type BaseProps = {
  name: string;
  label: string;
  texts: FieldTexts;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
};

const control =
  'mt-2 block w-full rounded-xl border bg-ink/60 px-4 py-3 text-[0.95rem] text-fg placeholder:text-subtle transition focus:border-sky focus:outline-none focus:ring-4 focus:ring-sky/15';

function controlClasses(error?: string) {
  return cn(control, error ? 'border-danger/70' : 'border-line hover:border-line/100 hover:bg-ink/80');
}

/** Optional marker, hint and error are announced as the field description, not as part of its name. */
function describedBy(props: Pick<BaseProps, 'name' | 'required' | 'hint' | 'error'>) {
  const { name, required, hint, error } = props;
  return [!required && `${name}-optional`, hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(' ') || undefined;
}

function Field({ name, label, texts, required, hint, error, className, children }: BaseProps & { children: ReactNode }) {
  return (
    <div className={className}>
      {/* The label holds the exact visible name only: markers live outside it. */}
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-fg">
          <label htmlFor={name}>{label}</label>
          {required && <span aria-hidden className="ml-1 text-sky">*</span>}
        </span>
        {!required && (
          <span id={`${name}-optional`} className="text-xs text-subtle">
            {texts.optional}
          </span>
        )}
      </div>
      {children}
      {hint && (
        <p id={`${name}-hint`} className="mt-1.5 text-xs text-subtle">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({ type = 'text', autoComplete, ...props }: BaseProps & { type?: 'text' | 'email' | 'tel'; autoComplete?: string }) {
  return (
    <Field {...props}>
      <input
        id={props.name}
        name={props.name}
        type={type}
        autoComplete={autoComplete}
        aria-required={props.required || undefined}
        aria-invalid={props.error ? true : undefined}
        aria-describedby={describedBy(props)}
        className={controlClasses(props.error)}
      />
    </Field>
  );
}

export function TextAreaField({ rows = 5, ...props }: BaseProps & { rows?: number }) {
  return (
    <Field {...props}>
      <textarea
        id={props.name}
        name={props.name}
        rows={rows}
        aria-required={props.required || undefined}
        aria-invalid={props.error ? true : undefined}
        aria-describedby={describedBy(props)}
        className={cn(controlClasses(props.error), 'resize-y')}
      />
    </Field>
  );
}

type Option = { value: string; label: string };

export function SelectField({ options, placeholder, onValueChange, ...props }: BaseProps & { options: Option[]; placeholder: string; onValueChange?: (value: string) => void }) {
  return (
    <Field {...props}>
      <select
        id={props.name}
        name={props.name}
        defaultValue=""
        onChange={onValueChange ? (e) => onValueChange(e.target.value) : undefined}
        aria-required={props.required || undefined}
        aria-invalid={props.error ? true : undefined}
        aria-describedby={describedBy(props)}
        className={cn(controlClasses(props.error), 'appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2020%2020%27%20fill%3D%27%23A7B4C7%27%3E%3Cpath%20d%3D%27M5.5%207.5%2010%2012l4.5-4.5%27%20stroke%3D%27%23A7B4C7%27%20stroke-width%3D%271.5%27%20fill%3D%27none%27/%3E%3C/svg%3E")] bg-[length:1.1rem] bg-[right_0.9rem_center] bg-no-repeat pr-10')}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

/** GDPR consent checkbox with a link to the privacy notice. */
export function ConsentField({ text, linkLabel, privacyHref, error }: { text: string; linkLabel: string; privacyHref: string; error?: string }) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          aria-required
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'consent-error' : undefined}
          className="mt-1 size-4 shrink-0 accent-sky"
        />
        <label htmlFor="consent" className="text-sm leading-relaxed text-muted">
          {text}{' '}
          <Link href={privacyHref} className="text-sky underline-offset-4 hover:underline">
            {linkLabel}
          </Link>
          .
        </label>
      </div>
      {error && (
        <p id="consent-error" className="mt-1.5 pl-7 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

/** Anti-spam trap: hidden from people and assistive technologies, so only bots fill it. */
export function HoneypotField() {
  return (
    <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
