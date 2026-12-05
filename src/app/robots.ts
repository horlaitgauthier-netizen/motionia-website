import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    // /app and /api are reserved for the future authenticated platform.
    rules: { userAgent: '*', allow: '/', disallow: ['/app/', '/api/'] },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
