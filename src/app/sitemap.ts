import type { MetadataRoute } from 'next';
import { defaultLocale, locales } from '@/i18n/config';
import { href, pages, type PageKey } from '@/lib/routes';
import { languageAlternates } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

// Pages excluded from the sitemap (not meant to be indexed).
const excluded: PageKey[] = ['privacy'];

export default function sitemap(): MetadataRoute.Sitemap {
  const absolute = (path: string) => `${siteConfig.url}${path}`;

  return (Object.keys(pages) as PageKey[])
    .filter((page) => !excluded.includes(page))
    .flatMap((page) =>
      locales.map((locale) => ({
        url: absolute(href(locale, page)),
        changeFrequency: 'monthly' as const,
        priority: page === 'home' ? 1 : page === 'assessment' ? 0.9 : 0.7,
        alternates: {
          languages: Object.fromEntries(
            Object.entries(languageAlternates(page)).map(([lang, path]) => [lang, absolute(path)]),
          ),
        },
      })),
    )
    .sort((a, b) => Number(b.url.includes(`/${defaultLocale}`)) - Number(a.url.includes(`/${defaultLocale}`)));
}
