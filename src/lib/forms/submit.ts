'use server';

import { Resend } from 'resend';
import { assessmentSchema, contactSchema } from './schemas';
import { validate, type FormValues, type Schema } from './validation';

/**
 * Server Action delivering the website forms by email (Resend, provisioned through the
 * Vercel Marketplace). The payload is re-validated here with the same schemas as the browser.
 *
 * Server-side environment variables (never NEXT_PUBLIC_):
 *   RESEND_API_KEY       set by the Resend integration
 *   RESEND_EMAIL_DOMAIN  verified sending domain, set by the Resend integration
 *   FORMS_TO_EMAIL       inbox that receives the requests
 * If one is missing, nothing is sent and the visitor is told so (`not-configured`).
 */
export type FormKind = 'contact' | 'assessment';

export type SubmitResult = { status: 'sent' } | { status: 'not-configured' } | { status: 'error' };

/** Name of the hidden anti-spam field. Humans never see it, so it must stay empty. */
const HONEYPOT = 'website';

const forms = {
  contact: { schema: contactSchema as Schema<string>, title: 'Contact request', company: 'company', name: 'name' },
  assessment: { schema: assessmentSchema as Schema<string>, title: 'Assessment request', company: 'companyName', name: 'contactName' },
} as const;

export async function submitForm(kind: FormKind, payload: Record<string, string>): Promise<SubmitResult> {
  const form = forms[kind];
  if (!form || typeof payload !== 'object' || payload === null) return { status: 'error' };

  // Bots fill every field: pretend success so they do not retry, but send nothing.
  if (typeof payload[HONEYPOT] === 'string' && payload[HONEYPOT].trim() !== '') return { status: 'sent' };

  const values = {} as FormValues<string>;
  for (const field of Object.keys(form.schema)) {
    const value = payload[field];
    values[field] = typeof value === 'string' ? value : '';
  }
  if (Object.keys(validate(form.schema, values)).length > 0) return { status: 'error' };

  const { RESEND_API_KEY, RESEND_EMAIL_DOMAIN, FORMS_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !RESEND_EMAIL_DOMAIN || !FORMS_TO_EMAIL) return { status: 'not-configured' };

  const rows = Object.entries(values).filter(([field, value]) => field !== 'consent' && value.trim() !== '');
  const subject = `[MotionIA] ${form.title}: ${oneLine(values[form.company])} (${oneLine(values[form.name])})`;

  try {
    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: `MotionIA website <website@${RESEND_EMAIL_DOMAIN}>`,
      to: FORMS_TO_EMAIL.split(',').map((address) => address.trim()),
      replyTo: values.email.trim(),
      subject,
      text: rows.map(([field, value]) => `${field}:\n${value.trim()}\n`).join('\n'),
      html: `<h2>${escape(form.title)}</h2><table cellpadding="6" style="border-collapse:collapse">${rows
        .map(
          ([field, value]) =>
            `<tr><th align="left" valign="top" style="border-bottom:1px solid #ddd">${escape(field)}</th>` +
            `<td style="border-bottom:1px solid #ddd;white-space:pre-wrap">${escape(value.trim())}</td></tr>`,
        )
        .join('')}</table>`,
    });
    if (error) {
      console.error('[forms] Resend rejected the email', kind, error.name, error.message);
      return { status: 'error' };
    }
    return { status: 'sent' };
  } catch (error) {
    console.error('[forms] Email delivery failed', kind, error);
    return { status: 'error' };
  }
}

function oneLine(value: string | undefined) {
  return (value ?? '').replace(/\s+/g, ' ').trim().slice(0, 80);
}

function escape(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}
