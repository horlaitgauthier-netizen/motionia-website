import type { Dictionary } from '@/i18n/dictionaries/en';
import { iconAt, processIcons } from './icons';

type Steps = Dictionary['process']['steps'];

/** Home page: horizontal seven-step timeline (vertical on small screens). */
export function ProcessTimeline({ steps, stepLabel }: { steps: Steps; stepLabel: string }) {
  return (
    <ol className="relative mt-14 grid gap-4 md:grid-cols-4 lg:grid-cols-7 lg:gap-3">
      <span aria-hidden className="absolute left-0 right-0 top-[1.4rem] hidden h-px bg-linear-to-r from-sky/0 via-sky/50 to-violet/0 lg:block" />
      {steps.map((step, i) => {
        const Icon = iconAt(processIcons, i);
        return (
          <li key={step.title} className="relative flex gap-4 lg:flex-col lg:gap-0">
            <span className="relative z-10 inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-ink-2 text-sky shadow-[0_0_0_6px_var(--color-ink)]">
              <Icon aria-hidden className="size-5" strokeWidth={1.75} />
            </span>
            <div className="lg:mt-5">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-subtle">
                <span className="sr-only">{stepLabel} </span>
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-1 font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** How It Works page: detailed vertical timeline. */
export function ProcessDetailed({ steps, stepLabel }: { steps: Steps; stepLabel: string }) {
  return (
    <ol className="relative mx-auto max-w-4xl">
      <span aria-hidden className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-linear-to-b from-sky/60 via-violet/50 to-sky/0 sm:left-[1.85rem]" />
      {steps.map((step, i) => {
        const Icon = iconAt(processIcons, i);
        return (
          <li key={step.title} className="relative flex gap-6 pb-12 last:pb-0 sm:gap-8">
            <span className="relative z-10 inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-ink-2 text-sky shadow-[0_0_0_8px_var(--color-ink)] sm:size-15">
              <Icon aria-hidden className="size-5 sm:size-6" strokeWidth={1.75} />
            </span>
            <div className="surface flex-1 rounded-2xl p-6 sm:p-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky">
                {stepLabel} {String(i + 1).padStart(2, '0')}
              </p>
              <h2 className="mt-2 text-2xl font-semibold">{step.title}</h2>
              <p className="mt-2 text-lg text-fg/90">{step.text}</p>
              <p className="mt-3 leading-relaxed text-muted">{step.detail}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
