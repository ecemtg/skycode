'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { SIGNS } from '@/lib/content';
import { dayKey, trNow, vocPeriods } from '@/lib/voc';
import { VOC_TEXT } from '@/lib/voc-text';
import { href, type Lang } from '@/lib/routes';
import { PAGES } from '@/lib/ui';
import { MonthNav, fmtTime, useVoc, type Voc } from './VocCalendar';

// Ay Boşlukta sayfası: şu an durumu, ne demek, neler yapılır/yapılmaz, aylık tablo.
// Ana sayfa takviminden #YYYY-AA-GG ile gelinirse o ay açılır ve o günün satırları vurgulanır.
export default function VocPage({ lang }: { lang: Lang }) {
  const t = VOC_TEXT[lang];
  const [{ y, m }, setYM] = useState(trNow());
  const [sel, setSel] = useState<string | null>(null);
  const [now, setNow] = useState<{ cur?: Voc; next?: Voc } | null>(null);
  const st = useVoc(y, m);
  const ft = fmtTime(lang);
  const fd = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'tr-TR', { day: 'numeric', month: 'short', weekday: 'short', timeZone: 'Europe/Istanbul' });
  const when = (d: Date) => `${fd.format(d)} ${ft.format(d)}`;

  // adresteki gün (#2026-12-10)
  useEffect(() => {
    const read = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (/^\d{4}-\d{2}-\d{2}$/.test(h)) { setSel(h); setYM({ y: +h.slice(0, 4), m: +h.slice(5, 7) - 1 }); }
    };
    read(); addEventListener('hashchange', read);
    return () => removeEventListener('hashchange', read);
  }, []);

  // şu an boşlukta mı, değilse sıradaki ne zaman
  useEffect(() => {
    (async () => {
      try {
        const A = await import('astronomy-engine'), n = Date.now();
        const ps = vocPeriods(A, n, n + 6 * 864e5) as Voc[];
        setNow({ cur: ps.find(p => +p.start <= n && +p.end > n), next: ps.find(p => +p.start > n) });
      } catch { /* tablo kendi hatasını gösterir */ }
    })();
  }, []);

  // seçili güne kaydır
  useEffect(() => {
    if (sel && st && !('err' in st)) document.querySelector('.voc-table tr.sel')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [sel, st]);

  const touches = (p: Voc, d: string) => dayKey(+p.start) <= d && dayKey(+p.end - 1) >= d;

  return (
    <article className="cpage voc-page">
      <nav className="crumb" aria-label="breadcrumb">
        <Link href={href('home', lang)}>SKYCODE</Link> / {PAGES.voc[lang].title}
      </nav>
      <h1>{PAGES.voc[lang].title}</h1>

      <p className={'voc-now' + (now?.cur ? ' in' : '')} aria-live="polite">
        <span className="dot" aria-hidden="true" />
        {!now ? t.empty : now.cur ? t.nowIn(when(now.cur.end), SIGNS[lang][now.cur.sign]) : now.next ? t.nowOut(when(now.next.start)) : t.empty}
      </p>

      <section>
        <h2>{t.whatTitle}</h2>
        {t.what.map(p => <p key={p}>{p}</p>)}
      </section>

      <section className="voc-dd">
        <div><h2>{t.dosTitle}</h2><ul className="yes">{t.dos.map(x => <li key={x}>{x}</li>)}</ul></div>
        <div><h2>{t.dontsTitle}</h2><ul className="no">{t.donts.map(x => <li key={x}>{x}</li>)}</ul></div>
      </section>
      <p className="voc-note">{t.note}</p>

      <section id="tablo">
        <div className="voc-th"><h2>{t.tableTitle}</h2><MonthNav lang={lang} y={y} m={m} set={(y, m) => { setYM({ y, m }); setSel(null); }} /></div>
        {st && 'err' in st ? <p>{t.err}</p> : !st ? <p className="voc-wait">{t.empty}</p> : (
          <div className="voc-scroll">
            <table className="voc-table">
              <thead><tr>{t.cols.map(c => <th key={c} scope="col">{c}</th>)}</tr></thead>
              <tbody>
                {st.periods.map(p => {
                  const min = Math.round((+p.end - +p.start) / 6e4);
                  return (
                    <tr key={+p.start} className={sel && touches(p, sel) ? 'sel' : undefined}>
                      <td>{when(p.start)}</td><td>{when(p.end)}</td>
                      <td>{t.dur(Math.floor(min / 60), min % 60)}</td><td>{SIGNS[lang][p.sign]}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <p className="voc-method">{t.method}</p>
      </section>
    </article>
  );
}
