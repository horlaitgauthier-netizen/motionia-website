/**
 * Site-wide constants. The public URL comes from NEXT_PUBLIC_SITE_URL (see .env.example):
 * it is used for canonical URLs, hreflang alternates, Open Graph and the sitemap.
 */
export const siteConfig = {
  name: 'MotionIA',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
  /** WhatsApp number in international format, digits only (used for https://wa.me links). */
  whatsapp: '32479916504',
} as const;
