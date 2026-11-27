// Sitenin adresleri: Türkçe kökte, İngilizce /en altında. Adreslerde Türkçe karakter yok.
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
  for (const r of Object.values(ROUTES)) {
    if (r.tr === clean || r.en === clean) return r[to];
  }
  return ROUTES.home[to];
}
