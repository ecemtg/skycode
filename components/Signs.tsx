'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { href, type Lang } from '@/lib/routes';
import { ELEMENTS, LABELS, MODALITIES, SIGNS, signPath, signTitle } from '@/lib/signs';
import { PAGES } from '@/lib/ui';

// Burçlar sayfası: 12 burç alt alta (Koç → Balık).
// Kaydırdıkça adres çubuğu o an ekrandaki burca göre değişir (/burclar/koc, /burclar/boga ...).
// replaceState kullanılır: "geri" tuşu her burç için ayrı adım biriktirmez.
// /burclar/boga gibi bir adresle gelinirse sayfa doğrudan o burçtan açılır.

const VS = '︎'; // sembol emoji gibi değil, düz yazı olarak çizilsin (iPhone)

export default function Signs({ lang, start }: { lang: Lang; start?: string }) {
  const L = LABELS[lang];
  const page = PAGES.signs[lang];
  const base = href('signs', lang);
  const [active, setActive] = useState(() => SIGNS.findIndex((s) => s.slug[lang] === start));
  const ready = useRef(false);

  // Adresle gelinen burca atla, sonra kaydırma takibini başlat
  useEffect(() => {
    const i = SIGNS.findIndex((s) => s.slug[lang] === start);
    const go = () => {
      if (i >= 0) document.getElementById(SIGNS[i].slug[lang])?.scrollIntoView({ behavior: 'instant', block: 'start' });
      ready.current = true;
    };
    requestAnimationFrame(() => requestAnimationFrame(go));
  }, [lang, start]);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      if (!ready.current) return;
      const line = innerHeight * 0.35; // ekranın üst üçte biri: o çizgiyi geçen son burç "şu anki" burçtur
      let cur = -1;
      SIGNS.forEach((s, i) => {
        const el = document.getElementById(s.slug[lang]);
        if (el && el.getBoundingClientRect().top <= line) cur = i;
      });
      setActive((prev) => {
        if (prev === cur) return prev;
        const url = cur >= 0 ? signPath(SIGNS[cur], lang) : base;
        if (location.pathname !== url) history.replaceState(null, '', url);
        document.title = (cur >= 0 ? signTitle(cur, lang) : page.title) + ' · SKYCODE';
        return cur;
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(check); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, [lang, base, page.title]);

  const jump = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(slug)?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' });
  };

  return (
    <section className="signs">
      <nav className="crumb" aria-label="breadcrumb">
        <Link href={href('home', lang)}>SKYCODE</Link> / {page.title}
      </nav>
      <h1>{page.title}</h1>
      <p className="lead">{page.desc}</p>

      <nav className="sign-jump" aria-label={L.jump}>
        {SIGNS.map((s, i) => (
          <a key={s.slug[lang]} href={signPath(s, lang)} onClick={(e) => jump(e, s.slug[lang])}
            aria-current={i === active ? 'true' : undefined} title={s[lang].name}>
            <span className="sym" aria-hidden="true">{s.sym + VS}</span>
            <span className="nm">{s[lang].name}</span>
          </a>
        ))}
      </nav>

      {SIGNS.map((s) => {
        const t = s[lang];
        return (
          <article key={s.slug[lang]} id={s.slug[lang]} className="sign" aria-labelledby={s.slug[lang] + '-h'}>
            <header>
              <span className="glyph" aria-hidden="true">{s.sym + VS}</span>
              <div>
                <h2 id={s.slug[lang] + '-h'}>{t.name}</h2>
                <p className="dates">{t.dates}</p>
              </div>
            </header>
            <dl className="facts">
              <div><dt>{L.element}</dt><dd>{ELEMENTS[s.element][lang]}</dd></div>
              <div><dt>{L.modality}</dt><dd>{MODALITIES[s.modality][lang]}</dd></div>
              <div><dt>{L.ruler}</dt><dd>{t.ruler}</dd></div>
            </dl>
            {t.body.map((p, j) => <p key={j}>{p}</p>)}
          </article>
        );
      })}
    </section>
  );
}
