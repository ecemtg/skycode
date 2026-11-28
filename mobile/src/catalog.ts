import { CATEGORIES, CONSULTS, formatPrice, type Category, type ConsultKey } from '@/lib/consult';
import { I18N } from '@/lib/content';
import type { Lang } from '@/lib/routes';
import { PAGES } from '@/lib/ui';

// Katalog: sitedeki Danışmanlıklar sayfasıyla aynı sıra, filtre ve kart metinleri.
export const ORDER: ConsultKey[] = ['birth', 'solar', 'synastry', 'horary'];
const DESC: Record<ConsultKey, string> = { birth: 'k1d', solar: 'k2d', synastry: 'k3d', horary: 'k4d' };

export const catalogList = (cat: Category | 'all') => ORDER.filter((k) => cat === 'all' || CONSULTS[k].category === cat);

export function cardText(key: ConsultKey, lang: Lang) {
  const c = CONSULTS[key];
  const t = I18N[lang] as unknown as Record<string, string>;
  return { title: PAGES[key][lang].title, tag: CATEGORIES[c.category][lang], desc: t[DESC[key]], price: formatPrice(c.price, lang), go: t.consGo };
}

export const FILTER = { tr: { all: 'Tümü', count: '{n} danışmanlık' }, en: { all: 'All', count: '{n} consultations' } } as const;
