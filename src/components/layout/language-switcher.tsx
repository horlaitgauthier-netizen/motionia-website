'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Languages } from 'lucide-react';
import { hasLocale, localeLabels, locales, type Locale } from '@/i18n/config';
import { cn } from '@/lib/cn';

type Props = { current: Locale; label: string; switchTo: string; className?: string };

/** Switches language while staying on the same page: /en/solutions <-> /fr/solutions. */
export function LanguageSwitcher({ current, label, switchTo, className }: Props) {
  const pathname = usePathname();

  function pathFor(locale: Locale) {
    const segments = pathname.split('/');
    if (hasLocale(segments[1] ?? '')) segments[1] = locale;
    else segments.splice(1, 0, locale);
    return segments.join('/') || `/${locale}`;
  }

  return (
    <nav aria-label={label} className={cn('flex items-center gap-1', className)}>
      <Languages aria-hidden className="mr-1 size-4 text-subtle" />
      {locales.map((locale) => {
        const active = locale === current;
        return (
          <Link
            key={locale}
            href={pathFor(locale)}
            hrefLang={locale}
            lang={locale}
            aria-current={active ? 'true' : undefined}
            aria-label={active ? localeLabels[locale].long : `${switchTo} ${localeLabels[locale].long}`}
            className={cn(
              'rounded-md px-2 py-1 font-mono text-xs font-medium tracking-wider transition-colors',
              active ? 'bg-ink-3 text-fg' : 'text-subtle hover:text-fg',
            )}
          >
            {localeLabels[locale].short}
          </Link>
        );
      })}
    </nav>
  );
}
