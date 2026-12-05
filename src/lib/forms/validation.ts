/**
 * Minimal, dependency-free form validation shared by every form.
 * Rules return an error key; the message itself comes from the dictionary (forms.errors).
 * The same schemas are meant to be re-used server-side once submission is implemented.
 */
export type ErrorKey = 'required' | 'email' | 'phone' | 'tooLong' | 'consent';

export type Rule =
  | { type: 'required' }
  | { type: 'email' }
  | { type: 'phone' }
  | { type: 'consent' }
  | { type: 'maxLength'; max: number };

export type Schema<F extends string> = Record<F, Rule[]>;
export type FormValues<F extends string> = Record<F, string>;
export type FormErrors<F extends string> = Partial<Record<F, ErrorKey>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9 ().-]{6,20}$/;

export const rules = {
  required: { type: 'required' },
  email: { type: 'email' },
  phone: { type: 'phone' },
  consent: { type: 'consent' },
  max: (max: number): Rule => ({ type: 'maxLength', max }),
} as const satisfies Record<string, Rule | ((n: number) => Rule)>;

function check(rule: Rule, value: string): ErrorKey | null {
  const v = value.trim();
  switch (rule.type) {
    case 'required':
      return v ? null : 'required';
    case 'consent':
      return value === 'on' || value === 'true' ? null : 'consent';
    case 'email':
      return !v || EMAIL.test(v) ? null : 'email';
    case 'phone':
      return !v || PHONE.test(v) ? null : 'phone';
    case 'maxLength':
      return v.length <= rule.max ? null : 'tooLong';
  }
}

export function validate<F extends string>(schema: Schema<F>, values: FormValues<F>): FormErrors<F> {
  const errors: FormErrors<F> = {};
  for (const field of Object.keys(schema) as F[]) {
    for (const rule of schema[field]) {
      const error = check(rule, values[field] ?? '');
      if (error) {
        errors[field] = error;
        break;
      }
    }
  }
  return errors;
}

/** Reads the fields of a schema from a submitted form. Checkboxes give "on" when checked. */
export function readForm<F extends string>(schema: Schema<F>, form: HTMLFormElement): FormValues<F> {
  const data = new FormData(form);
  const values = {} as FormValues<F>;
  for (const field of Object.keys(schema) as F[]) {
    const value = data.get(field);
    values[field] = typeof value === 'string' ? value : '';
  }
  return values;
}
