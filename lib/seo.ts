import type { Metadata } from 'next';
import { ROUTES, type Lang, type RouteKey } from './routes';
import { SIGNS, signPath, signTitle, type Sign } from './signs';

// Asıl alan adı alınınca .env / Vercel'de NEXT_PUBLIC_SITE_URL ile değiştirilir; canonical ve site haritası buna göre üretilir
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
export const SITE_NAME = 'SKYCODE';

// Arama motorlarına açık mı? Varsayılan KAPALI (ödev süresince site Google'da listelenmesin).
// Site satışa açılınca Vercel'de SITE_INDEXING=on yapılır; kod değişmez.
export const INDEXING = process.env.SITE_INDEXING === 'on';

// Her sayfanın başlığı, açıklaması, canonical adresi ve dil karşılıkları (hreflang)
export function pageMeta(key: RouteKey, lang: Lang, title: string, description: string): Metadata {
  const r = ROUTES[key];
  return {
    title,
    description,
    robots: INDEXING ? undefined : { index: false, follow: false },
    alternates: {
      canonical: r[lang],
      languages: { tr: r.tr, en: r.en, 'x-default': r.tr },
    },
    openGraph: {
      title, description, url: r[lang], siteName: SITE_NAME,
      locale: lang === 'tr' ? 'tr_TR' : 'en_GB', type: 'website',
    },
  };
}

// Tek burç adresi (/burclar/koc ↔ /en/signs/aries): başlık "Koç Burcu", açıklama metnin ilk cümlesi
export function signMeta(s: Sign, lang: Lang): Metadata {
  const i = SIGNS.indexOf(s);
  const title = signTitle(i, lang);
  const description = s[lang].body[0].split('. ')[0] + '.';
  const url = { tr: signPath(s, 'tr'), en: signPath(s, 'en') };
  return {
    title, description,
    robots: INDEXING ? undefined : { index: false, follow: false },
    alternates: { canonical: url[lang], languages: { tr: url.tr, en: url.en, 'x-default': url.tr } },
    openGraph: { title, description, url: url[lang], siteName: SITE_NAME, locale: lang === 'tr' ? 'tr_TR' : 'en_GB', type: 'article' },
  };
}
