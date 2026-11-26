import type { MetadataRoute } from 'next';
import { ROUTES } from '@/lib/routes';
import { SITE_URL } from '@/lib/seo';

// Her sayfa iki dilde, birbirine hreflang ile bağlı
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(ROUTES).flatMap(r => (['tr', 'en'] as const).map(l => ({
    url: SITE_URL + (r[l] === '/' ? '' : r[l]),
    changeFrequency: 'weekly' as const,
    alternates: { languages: { tr: SITE_URL + (r.tr === '/' ? '' : r.tr), en: SITE_URL + r.en } },
  })));
}
