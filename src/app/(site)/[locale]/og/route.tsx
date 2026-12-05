import { ImageResponse } from 'next/og';
import { hasLocale, defaultLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { ogImage } from '@/lib/seo';

/**
 * Open Graph image of a locale, served at a stable URL (/en/og, /fr/og) and referenced
 * explicitly by every page's metadata (see ogImage in src/lib/seo.ts).
 */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function GET(_request: Request, { params }: RouteContext<'/[locale]/og'>) {
  const { locale: value } = await params;
  const dict = await getDictionary(hasLocale(value) ? value : defaultLocale);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: 'linear-gradient(135deg, #0B1220 0%, #111C2E 60%, #1a1f4a 100%)',
          color: '#F5F7FA',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 34, fontWeight: 600 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: 'linear-gradient(135deg, #32A8FF, #6C63FF)' }} />
          <span>
            Motion<span style={{ color: '#32A8FF' }}>IA</span>
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>{dict.meta.tagline}</div>
          <div style={{ fontSize: 30, color: '#A7B4C7' }}>{dict.home.hero.support}</div>
        </div>
        <div style={{ display: 'flex', height: 4, width: 220, background: 'linear-gradient(90deg, #32A8FF, #6C63FF)' }} />
      </div>
    ),
    ogImage.size,
  );
}
