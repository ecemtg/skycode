'use client';

import Link from 'next/link';
import { useState } from 'react';
import { CATEGORIES, CONSULTS, formatPrice, type Category, type ConsultKey } from '@/lib/consult';
import { I18N } from '@/lib/content';
import { href, type Lang } from '@/lib/routes';
import { PAGES } from '@/lib/ui';
import { ICONS } from './Consultations';

// Katalog sayfası: 4 danışmanlık kartı + kategori filtresi (Tümü / Kişisel / İlişki / Öngörü)
const ORDER: ConsultKey[] = ['birth', 'solar', 'synastry', 'horary'];
const DESC: Record<ConsultKey, string> = { birth: 'k1d', solar: 'k2d', synastry: 'k3d', horary: 'k4d' };
const TXT = {
  tr: { all: 'Tümü', filter: 'Kategoriye göre filtrele', count: '{n} danışmanlık' },
  en: { all: 'All', filter: 'Filter by category', count: '{n} consultations' },
};

export default function Catalog({ lang }: { lang: Lang }) {
  const t = I18N[lang] as unknown as Record<string, string>;
  const x = TXT[lang];
  const [cat, setCat] = useState<Category | 'all'>('all');
  const list = ORDER.filter((k) => cat === 'all' || CONSULTS[k].category === cat);
  const btns: [Category | 'all', string][] = [['all', x.all], ...(Object.keys(CATEGORIES) as Category[]).map((c) => [c, CATEGORIES[c][lang]] as [Category, string])];

  return (
    <section className="catalog">
      <nav className="crumb" aria-label="breadcrumb">
        <Link href={href('home', lang)}>SKYCODE</Link> / {PAGES.consult[lang].title}
      </nav>
      <h1>{PAGES.consult[lang].title}</h1>
      <p className="lead">{PAGES.consult[lang].desc}</p>

      <div className="filters" role="group" aria-label={x.filter}>
        {btns.map(([c, label]) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>{label}</button>
        ))}
      </div>
      <p className="count" aria-live="polite">{x.count.replace('{n}', String(list.length))}</p>

      <div className="cons">
        {list.map((k) => {
          const c = CONSULTS[k];
          return (
            <Link key={k} className="con" href={href(k, lang)}>
              <svg viewBox="0 0 64 64" aria-hidden="true">{ICONS[k]}</svg>
              <span className="tag">{CATEGORIES[c.category][lang]}</span>
              <h3>{PAGES[k][lang].title}</h3>
              <p>{t[DESC[k]]}</p>
              <span className="price">{formatPrice(c.price, lang)}</span>
              <span className="go">{t.consGo}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
