import type { Metadata } from 'next';
import { defaultLocale, localeLabels, locales, type Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { href, type PageKey } from './routes';
import { siteConfig } from './site';

/** hreflang alternates for a page, including x-default (the default language). */
export function languageAlternates(page: PageKey): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((locale) => [locale, href(locale, page)])),
    'x-default': href(defaultLocale, page),
  };
}

/** Shared Open Graph image, generated per locale by src/app/(site)/[locale]/og/route.tsx. */
export const ogImage = {
  size: { width: 1200, height: 630 },
  path: (locale: Locale) => `/${locale}/og`,
};

/** Complete metadata for a public page: title, description, canonical, hreflang and Open Graph. */
export function pageMetadata(locale: Locale, page: PageKey, dict: Dictionary): Metadata {
  const { title: rawTitle, description } = dict.meta.pages[page];
  const title = page === 'home' ? rawTitle : `${rawTitle} | ${siteConfig.name}`;
  const url = href(locale, page);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: languageAlternates(page) },
    openGraph: {
      type: 'website',
      siteName: siteConfig.name,
      title,
      description,
      url,
      locale: localeLabels[locale].og,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeLabels[l].og),
      images: [{ url: ogImage.path(locale), ...ogImage.size, alt: dict.meta.tagline }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [ogImage.path(locale)] },
  };
}
