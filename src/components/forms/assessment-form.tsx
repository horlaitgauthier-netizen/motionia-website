'use client';

import { useState, type ReactNode } from 'react';
import { ShieldAlert } from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionaries/en';
import type { Locale } from '@/i18n/config';
import { assessmentOptions, assessmentSchema, type AssessmentSelect } from '@/lib/forms/schemas';
import { Button } from '@/components/ui/button';
import { ConsentField, HoneypotField, SelectField, TextAreaField, TextField } from './fields';
import { FormStatus } from './form-status';
import { useValidatedForm } from './use-validated-form';

type Texts = { assessment: Dictionary['assessmentForm']; forms: Dictionary['forms'] };
type SectionKey = keyof Dictionary['assessmentForm']['sections'];

const sectionOrder: SectionKey[] = ['contact', 'application', 'architecture', 'quality', 'challenges'];

function FormSection({ id, index, title, text, children }: { id: string; index: number; title: string; text: string; children: ReactNode }) {
  return (
    <fieldset id={id} className="surface scroll-mt-24 rounded-3xl p-6 sm:p-8">
      <legend className="sr-only">{title}</legend>
      <div aria-hidden className="mb-7 flex items-baseline gap-4 border-b border-line pb-5">
        <span className="font-mono text-sm text-sky">{String(index + 1).padStart(2, '0')}</span>
        <div>
          <p className="text-xl font-semibold text-fg">{title}</p>
          <p className="mt-1 text-sm text-muted">{text}</p>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

/**
 * Initial lead qualification. Frontend validation only: no automatic score and no quotation.
 * Select values are stable keys (see assessmentOptions), independent of the display language.
 */
export function AssessmentForm({ texts, privacyHref, locale }: { texts: Texts; privacyHref: string; locale: Locale }) {
  const { assessment: a, forms } = texts;
  const { errors, status, hasErrors, onSubmit, onChange } = useValidatedForm(assessmentSchema, 'assessment', locale);
  const [hasHardware, setHasHardware] = useState(false);

  const err = (field: keyof typeof errors) => (errors[field] ? forms.errors[errors[field]] : undefined);
  const common = { texts: { required: forms.required, optional: forms.optional } };
  const f = a.fields;
  const options = (field: AssessmentSelect) =>
    assessmentOptions[field].map((value, i) => ({ value, label: a.options[field][i] ?? value }));
  const select = (field: AssessmentSelect, required = false) => (
    <SelectField {...common} name={field} label={f[field]} required={required} placeholder={forms.select} options={options(field)} error={err(field)} />
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
      <nav aria-label={a.sectionsNav} className="hidden lg:block">
        <ol className="sticky top-28 space-y-1 border-l border-line">
          {sectionOrder.map((key, i) => (
            <li key={key}>
              <a href={`#section-${key}`} className="-ml-px block border-l border-transparent py-2 pl-4 text-sm text-muted transition hover:border-sky hover:text-fg">
                <span className="mr-2 font-mono text-xs text-subtle">{String(i + 1).padStart(2, '0')}</span>
                {a.sections[key].title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <form noValidate onSubmit={onSubmit} onChange={onChange} className="space-y-6" aria-label={a.hero.title}>
        <FormSection id="section-contact" index={0} {...a.sections.contact}>
          <TextField {...common} name="companyName" label={f.companyName} required autoComplete="organization" error={err('companyName')} />
          <TextField {...common} name="contactName" label={f.contactName} required autoComplete="name" error={err('contactName')} />
          <TextField {...common} name="email" type="email" label={f.email} required autoComplete="email" error={err('email')} className="sm:col-span-2" />
        </FormSection>

        <FormSection id="section-application" index={1} {...a.sections.application}>
          <TextField {...common} name="applicationName" label={f.applicationName} required error={err('applicationName')} />
          {select('applicationType', true)}
          {select('applicationSize', true)}
          {select('numberOfUsers')}
          {select('numberOfModules')}
          <TextField {...common} name="technologyStack" label={f.technologyStack} hint={f.technologyStackHint} error={err('technologyStack')} />
        </FormSection>

        <FormSection id="section-architecture" index={2} {...a.sections.architecture}>
          {select('apiAvailability')}
          <SelectField
            {...common}
            name="hardware"
            label={f.hardware}
            placeholder={forms.select}
            options={options('hardware')}
            onValueChange={(value) => setHasHardware(value === 'yes')}
            error={err('hardware')}
          />
          {hasHardware && (
            <TextAreaField {...common} name="hardwareDetails" label={f.hardwareDetails} rows={3} error={err('hardwareDetails')} className="sm:col-span-2" />
          )}
          <TextAreaField {...common} name="externalDependencies" label={f.externalDependencies} hint={f.externalDependenciesHint} rows={3} error={err('externalDependencies')} className="sm:col-span-2" />
        </FormSection>

        <FormSection id="section-quality" index={3} {...a.sections.quality}>
          {select('existingTests')}
          {select('ciCdPlatform')}
          {select('sourceCodeAccess')}
          {select('testEnvironment')}
        </FormSection>

        <FormSection id="section-challenges" index={4} {...a.sections.challenges}>
          <TextAreaField {...common} name="mainChallenges" label={f.mainChallenges} hint={f.mainChallengesHint} required error={err('mainChallenges')} className="sm:col-span-2" />
          <TextAreaField {...common} name="additionalInformation" label={f.additionalInformation} rows={4} error={err('additionalInformation')} className="sm:col-span-2" />
          <p className="flex gap-3 text-sm text-muted sm:col-span-2">
            <ShieldAlert aria-hidden className="size-5 shrink-0 text-violet" />
            {a.privacyNote}
          </p>
        </FormSection>

        <HoneypotField />
      <ConsentField text={forms.consent} linkLabel={forms.privacyLink} privacyHref={privacyHref} error={err('consent')} />
        <FormStatus hasErrors={hasErrors} status={status} texts={{ summary: forms.errors.summary, notConnected: forms.notConnected, sent: forms.sent, failed: forms.failed }} />
        <Button type="submit" size="lg" disabled={status === 'submitting'}>
          {status === 'submitting' ? forms.sending : a.submit}
        </Button>
      </form>
    </div>
  );
}
