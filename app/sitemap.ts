import type { MetadataRoute } from 'next';
import { ROUTES } from '@/lib/routes';
import { SITE_URL } from '@/lib/seo';
import { SIGNS, signPath } from '@/lib/signs';
import { PLANETS, planetPath } from '@/lib/planets';

// Her sayfa iki dilde, birbirine hreflang ile bağlı
export default function sitemap(): MetadataRoute.Sitemap {
  const pairs = [...Object.values(ROUTES), ...SIGNS.map((s) => ({ tr: signPath(s, 'tr'), en: signPath(s, 'en') })),
    ...PLANETS.map((p) => ({ tr: planetPath(p, 'tr'), en: planetPath(p, 'en') }))];
  return pairs.flatMap(r => (['tr', 'en'] as const).map(l => ({
    url: SITE_URL + (r[l] === '/' ? '' : r[l]),
    changeFrequency: 'weekly' as const,
    alternates: { languages: { tr: SITE_URL + (r.tr === '/' ? '' : r.tr), en: SITE_URL + r.en } },
  })));
}
