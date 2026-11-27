'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { href, type Lang } from '@/lib/routes';
import { PAGES } from '@/lib/ui';

// Burçlar ve Gezegenler sayfalarının ortak iskeleti: bölümler alt alta + üstte yapışkan sembol şeridi.
// Kaydırdıkça adres çubuğu o an ekrandaki bölüme göre değişir (/burclar/koc, /gezegenler/gunes ...).
// replaceState kullanılır: "geri" tuşu her bölüm için ayrı adım biriktirmez.
// /burclar/boga gibi bir adresle gelinirse sayfa doğrudan o bölümden açılır.

export type Entry = {
  id: string;        // bölümün kimliği = adresin son parçası (koc, gunes ...)
  path: string;      // bölümün adresi
  tab: string;       // sekme başlığı ("Koç Burcu", "Güneş")
  sym: string;       // sembol
  name: string;      // başlık
  sub: string;       // başlığın altındaki küçük satır (tarih ya da gezegen grubu)
  facts: [string, string][]; // bilgi kutuları: [etiket, değer]
  body: string[];    // paragraflar
};

const VS = '︎'; // sembol emoji gibi değil, düz yazı olarak çizilsin (iPhone)

export default function ScrollEntries({ lang, page, entries, start, jumpLabel }:
  { lang: Lang; page: 'signs' | 'planets'; entries: Entry[]; start?: string; jumpLabel: string }) {
  const meta = PAGES[page][lang];
  const base = href(page, lang);
  const [active, setActive] = useState(() => entries.findIndex((e) => e.id === start));
  const ready = useRef(false);

  // Adresle gelinen bölüme atla, sonra kaydırma takibini başlat
  useEffect(() => {
    const target = start ? document.getElementById(start) : null;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      target?.scrollIntoView({ behavior: 'instant', block: 'start' });
      ready.current = true;
    }));
  }, [start]);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      if (!ready.current) return;
      const line = innerHeight * 0.35; // ekranın üst üçte biri: o çizgiyi geçen son bölüm "şu anki" bölümdür
      let cur = -1;
      entries.forEach((e, i) => {
        const el = document.getElementById(e.id);
        if (el && el.getBoundingClientRect().top <= line) cur = i;
      });
      setActive((prev) => {
        if (prev === cur) return prev;
        const url = cur >= 0 ? entries[cur].path : base;
        if (location.pathname !== url) history.replaceState(null, '', url);
        document.title = (cur >= 0 ? entries[cur].tab : meta.title) + ' · SKYCODE';
        return cur;
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(check); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, [entries, base, meta.title]);

  const jump = (ev: React.MouseEvent, id: string) => {
    ev.preventDefault();
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' });
  };

  return (
    <section className={'signs ' + page}>
      <nav className="crumb" aria-label="breadcrumb">
        <Link href={href('home', lang)}>SKYCODE</Link> / {meta.title}
      </nav>
      <h1>{meta.title}</h1>
      <p className="lead">{meta.desc}</p>

      <nav className="sign-jump" aria-label={jumpLabel}>
        {entries.map((e, i) => (
          <a key={e.id} href={e.path} onClick={(ev) => jump(ev, e.id)} aria-current={i === active ? 'true' : undefined} title={e.name}>
            <span className="sym" aria-hidden="true">{e.sym + VS}</span>
            <span className="nm">{e.name}</span>
          </a>
        ))}
      </nav>

      {entries.map((e) => (
        <article key={e.id} id={e.id} className="sign" aria-labelledby={e.id + '-h'}>
          <header>
            <span className="glyph" aria-hidden="true">{e.sym + VS}</span>
            <div>
              <h2 id={e.id + '-h'}>{e.name}</h2>
              <p className="dates">{e.sub}</p>
            </div>
          </header>
          <dl className="facts">
            {e.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          {e.body.map((p, j) => <p key={j}>{p}</p>)}
        </article>
      ))}
    </section>
  );
}
