import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocale, hasLocale, type Locale } from '@/i18n/config';

/**
 * Locale routing: a URL without a language prefix is redirected to the visitor's
 * preferred supported language (Accept-Language), or English by default.
 *   /            -> /en  (or /fr)
 *   /solutions   -> /en/solutions
 */
function preferredLocale(request: NextRequest): Locale {
  const header = request.headers.get('accept-language') ?? '';
  const ranked = header
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=');
      return { lang: tag.toLowerCase().split('-')[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  return ranked.map((r) => r.lang).find(hasLocale) ?? defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split('/')[1] ?? '';
  if (hasLocale(first)) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next.js internals, metadata files, static assets, the API and the future platform (/app).
  matcher: ['/((?!_next|api|app(?:/|$)|sitemap\\.xml|robots\\.txt|icon\\.svg|favicon\\.ico|opengraph-image|.*\\.[\\w]+$).*)'],
};
