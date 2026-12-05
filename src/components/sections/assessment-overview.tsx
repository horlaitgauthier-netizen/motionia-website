import { CircleCheck, Info, TriangleAlert } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { href } from '@/lib/routes';
import { ButtonLink } from '@/components/ui/button';
import { Section, SectionHeading } from '@/components/ui/section';
import { dimensionIcons, iconAt } from './icons';

/** Scope & Complexity Assessment: the eight dimensions, what it produces, and its limits. */
export function AssessmentOverview({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const a = dict.assessment;
  return (
    <Section id="assessment" aria-labelledby="assessment-title" className="overflow-hidden">
      <div aria-hidden className="absolute -left-40 top-20 -z-10 size-[600px] rounded-full bg-[radial-gradient(closest-side,rgba(50,168,255,0.10),transparent)]" />
      <SectionHeading id="assessment-title" eyebrow={a.eyebrow} title={a.title} text={a.text} />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">{a.dimensionsTitle}</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {a.dimensions.map((dimension, i) => {
              const Icon = iconAt(dimensionIcons, i);
              return (
                <li key={dimension.title} className="surface flex gap-4 rounded-2xl p-5">
                  <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-sky" strokeWidth={1.75} />
                  <div>
                    <p className="font-medium">{dimension.title}</p>
                    <p className="mt-1 text-sm text-muted">{dimension.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="glow-border flex flex-col rounded-3xl bg-linear-to-b from-ink-3 to-ink-2 p-7 sm:p-8">
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">{a.outputsTitle}</h3>
          <ul className="mt-5 space-y-3.5">
            {a.outputs.map((output) => (
              <li key={output} className="flex items-center gap-3">
                <CircleCheck aria-hidden className="size-5 shrink-0 text-success" strokeWidth={1.75} />
                <span>{output}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 space-y-3 border-t border-line pt-6 text-sm leading-relaxed text-muted">
            <p className="flex gap-3">
              <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-sky" />
              {a.disclaimer}
            </p>
            <p className="flex gap-3">
              <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-violet" />
              {a.hardwareNote}
            </p>
          </div>
          <ButtonLink href={href(locale, 'assessment')} size="lg" arrow className="mt-8 w-full sm:w-auto">
            {dict.common.requestYourAssessment}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
