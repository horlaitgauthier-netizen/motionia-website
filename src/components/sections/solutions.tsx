import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { href } from '@/lib/routes';
import { IconTile } from '@/components/ui/icon-tile';
import { iconAt, solutionIcons } from './icons';

type Solution = Dictionary['solutions']['items'][number];

/** Home page: six compact service cards, each linking to its detailed description. */
export function SolutionsGrid({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {dict.solutions.items.map((solution, i) => (
        <li key={solution.id}>
          <Link
            href={href(locale, 'solutions', solution.id)}
            className="surface group flex h-full flex-col rounded-3xl p-7 transition duration-300 hover:-translate-y-0.5 hover:border-sky/50"
          >
            <div className="flex items-start justify-between">
              <IconTile icon={iconAt(solutionIcons, i)} />
              <ArrowUpRight aria-hidden className="size-5 text-subtle transition group-hover:text-sky" />
            </div>
            <span className="mt-6 font-mono text-xs text-subtle">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-1 text-lg font-semibold leading-snug">{solution.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{solution.summary}</p>
            <p className="mt-auto pt-6 text-xs text-subtle">
              {solution.points.slice(0, 3).join(' · ')}
              {solution.points.length > 3 && ' · …'}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Solutions page: one detailed block per service, with an anchor for deep links. */
export function SolutionDetail({ solution, index, capabilitiesLabel }: { solution: Solution; index: number; capabilitiesLabel: string }) {
  return (
    <article
      id={solution.id}
      aria-labelledby={`${solution.id}-title`}
      className="surface grid scroll-mt-24 gap-10 rounded-3xl p-8 sm:p-10 lg:grid-cols-[1fr_1.1fr]"
    >
      <div>
        <div className="flex items-center gap-4">
          <IconTile icon={iconAt(solutionIcons, index)} />
          <span className="font-mono text-sm text-subtle">{String(index + 1).padStart(2, '0')} / 06</span>
        </div>
        <h2 id={`${solution.id}-title`} className="mt-6 text-2xl font-semibold sm:text-3xl">
          {solution.title}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">{solution.summary}</p>
      </div>
      <div>
        <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">{capabilitiesLabel}</h3>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {solution.points.map((point) => (
            <li key={point} className="flex items-start gap-3 rounded-xl border border-line-soft bg-ink/40 px-4 py-3 text-sm text-fg">
              <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-sky" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
