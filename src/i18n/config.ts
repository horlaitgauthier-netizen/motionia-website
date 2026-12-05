/**
 * Internationalization configuration.
 * Add a locale here, add its dictionary in ./dictionaries, and every route, the sitemap
 * and the language selector pick it up automatically.
 */
export const locales = ['en', 'fr'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeLabels: Record<Locale, { short: string; long: string; og: string }> = {
  en: { short: 'EN', long: 'English', og: 'en_GB' },
  fr: { short: 'FR', long: 'Français', og: 'fr_FR' },
};

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
