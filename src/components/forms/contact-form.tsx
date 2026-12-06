'use client';

import type { Dictionary } from '@/i18n/dictionaries/en';
import type { Locale } from '@/i18n/config';
import { contactSchema, contactSubjects } from '@/lib/forms/schemas';
import { Button } from '@/components/ui/button';
import { ConsentField, HoneypotField, SelectField, TextAreaField, TextField } from './fields';
import { FormStatus } from './form-status';
import { useValidatedForm } from './use-validated-form';

type Props = {
  texts: { contact: Dictionary['contact']; forms: Dictionary['forms'] };
  privacyHref: string;
  locale: Locale;
};

export function ContactForm({ texts, privacyHref, locale }: Props) {
  const { contact, forms } = texts;
  const { errors, status, hasErrors, onSubmit, onChange } = useValidatedForm(contactSchema, 'contact', locale);
  const err = (field: keyof typeof errors) => (errors[field] ? forms.errors[errors[field]] : undefined);
  const common = { texts: { required: forms.required, optional: forms.optional } };
  const f = contact.fields;

  return (
    <form noValidate onSubmit={onSubmit} onChange={onChange} className="space-y-6" aria-label={contact.hero.title}>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField {...common} name="name" label={f.name} required autoComplete="name" error={err('name')} />
        <TextField {...common} name="company" label={f.company} required autoComplete="organization" error={err('company')} />
        <TextField {...common} name="email" type="email" label={f.email} required autoComplete="email" error={err('email')} />
        <TextField {...common} name="phone" type="tel" label={f.phone} autoComplete="tel" error={err('phone')} />
      </div>
      <SelectField
        {...common}
        name="subject"
        label={f.subject}
        required
        placeholder={forms.select}
        options={contactSubjects.map((value, i) => ({ value, label: contact.subjects[i] ?? value }))}
        error={err('subject')}
      />
      <TextAreaField {...common} name="message" label={f.message} required rows={6} error={err('message')} />
      <HoneypotField />
      <ConsentField text={forms.consent} linkLabel={forms.privacyLink} privacyHref={privacyHref} error={err('consent')} />

      <FormStatus hasErrors={hasErrors} status={status} texts={{ summary: forms.errors.summary, notConnected: forms.notConnected, sent: forms.sent, failed: forms.failed }} />

      <Button type="submit" size="lg" disabled={status === 'submitting'}>
        {status === 'submitting' ? forms.sending : contact.submit}
      </Button>
    </form>
  );
}
