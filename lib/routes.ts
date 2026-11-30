// Sitenin adresleri: Türkçe kökte, İngilizce /en altında. Adreslerde Türkçe karakter yok.
import { SIGNS, signPath } from './signs';
import { PLANETS, planetPath } from './planets';

export type Lang = 'tr' | 'en';

export const ROUTES = {
  home:     { tr: '/',                                   en: '/en' },
  consult:  { tr: '/danismanliklar',                     en: '/en/consultations' },
  birth:    { tr: '/danismanliklar/dogum-haritasi',      en: '/en/consultations/birth-chart' },
  solar:    { tr: '/danismanliklar/gunes-donus-haritasi', en: '/en/consultations/solar-return' },
  synastry: { tr: '/danismanliklar/sinastri',            en: '/en/consultations/synastry' },
  horary:   { tr: '/danismanliklar/horary',              en: '/en/consultations/horary' },
  chart:    { tr: '/dogum-haritasi-cikar',               en: '/en/birth-chart-calculator' },
  signs:    { tr: '/burclar',                            en: '/en/signs' },
  planets:  { tr: '/gezegenler',                         en: '/en/planets' },
  node:     { tr: '/kuzey-ay-dugumu',                    en: '/en/north-node' },
  voc:      { tr: '/ay-boslukta',                        en: '/en/void-of-course-moon' },
  beauty:   { tr: '/guzellik-takvimi',                   en: '/en/beauty-calendar' },
  blog:     { tr: '/blog',                               en: '/en/blog' },
  contact:  { tr: '/iletisim',                           en: '/en/contact' },
  kvkk:     { tr: '/kvkk',                               en: '/en/data-protection' },
  privacy:  { tr: '/gizlilik-politikasi',                en: '/en/privacy-policy' },
  cookies:  { tr: '/cerez-politikasi',                   en: '/en/cookie-policy' },
} as const;

export type RouteKey = keyof typeof ROUTES;

export const href = (key: RouteKey, lang: Lang) => ROUTES[key][lang];

// Dil değiştirirken aynı sayfanın diğer dildeki adresi
export function counterpart(pathname: string, to: Lang): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  // tek burç adresi: /burclar/koc ↔ /en/signs/aries
  const m = clean.match(/^(?:\/burclar|\/en\/signs)\/([a-z]+)$/);
  const s = m && SIGNS.find((x) => x.slug.tr === m[1] || x.slug.en === m[1]);
  if (s) return signPath(s, to);
  // tek gezegen adresi: /gezegenler/gunes ↔ /en/planets/sun
  const g = clean.match(/^(?:\/gezegenler|\/en\/planets)\/([a-z]+)$/);
  const p = g && PLANETS.find((x) => x.slug.tr === g[1] || x.slug.en === g[1]);
  if (p) return planetPath(p, to);
  for (const r of Object.values(ROUTES)) {
    if (r.tr === clean || r.en === clean) return r[to];
  }
  return ROUTES.home[to];
}
