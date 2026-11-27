import type { MetadataRoute } from 'next';
import { INDEXING, SITE_URL } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  if (!INDEXING) return { rules: { userAgent: '*', disallow: '/' } }; // şimdilik hiçbir sayfa listelenmesin
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: SITE_URL + '/sitemap.xml' };
}
