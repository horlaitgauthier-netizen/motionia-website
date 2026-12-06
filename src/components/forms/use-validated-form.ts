'use client';

import { useState, type FormEvent } from 'react';
import { readForm, validate, type FormErrors, type Schema } from '@/lib/forms/validation';
import { submitForm, type FormKind, type SubmitResult } from '@/lib/forms/submit';
import type { Locale } from '@/i18n/config';

type Status = 'idle' | 'submitting' | SubmitResult['status'];

/**
 * Shared behavior of the website forms: validate on submit, focus the first invalid field,
 * re-validate a field as soon as it is corrected, then hand the values to the submit handler.
 */
export function useValidatedForm<F extends string>(schema: Schema<F>, kind: FormKind, locale: Locale) {
  const [errors, setErrors] = useState<FormErrors<F>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [attempted, setAttempted] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = readForm(schema, form);
    const found = validate(schema, values);
    setErrors(found);
    setAttempted(true);

    const firstInvalid = (Object.keys(schema) as F[]).find((field) => found[field]);
    if (firstInvalid) {
      setStatus('idle');
      const element = form.elements.namedItem(firstInvalid);
      if (element instanceof HTMLElement) element.focus();
      return;
    }

    setStatus('submitting');
    const honeypot = new FormData(form).get('website');
    let result: SubmitResult;
    try {
      result = await submitForm(kind, { ...values, website: typeof honeypot === 'string' ? honeypot : '' }, locale);
    } catch {
      result = { status: 'error' };
    }
    setStatus(result.status);
    if (result.status === 'sent') {
      form.reset();
      setAttempted(false);
    }
  }

  /** Clears or updates the error of a field while the visitor corrects it. */
  function onChange(event: FormEvent<HTMLFormElement>) {
    const target = event.target as HTMLInputElement;
    const field = target.name as F;
    if (!attempted || !(field in schema)) return;
    const values = readForm(schema, event.currentTarget);
    const fieldError = validate({ [field]: schema[field] } as Schema<F>, values)[field];
    setErrors((previous) => ({ ...previous, [field]: fieldError }));
    if (status !== 'idle' && status !== 'submitting') setStatus('idle');
  }

  const hasErrors = Object.values(errors).some(Boolean);
  return { errors, status, hasErrors, onSubmit, onChange };
}
