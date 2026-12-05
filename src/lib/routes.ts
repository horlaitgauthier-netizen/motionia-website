import type { Locale } from '@/i18n/config';

/** Public website pages. Paths are shared by every locale: /en/solutions, /fr/solutions… */
export const pages = {
  home: '',
  solutions: '/solutions',
  howItWorks: '/how-it-works',
  technology: '/technology',
  about: '/about',
  contact: '/contact',
  assessment: '/request-an-assessment',
  privacy: '/privacy',
} as const;

export type PageKey = keyof typeof pages;

export function href(locale: Locale, page: PageKey, hash?: string): string {
  return `/${locale}${pages[page]}${hash ? `#${hash}` : ''}`;
}

/** Pages listed in the main navigation, in order. */
export const mainNav: PageKey[] = ['solutions', 'howItWorks', 'technology', 'about', 'contact'];
