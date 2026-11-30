'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { SIGNS } from '@/lib/content';
import { trNow, vocByDay } from '@/lib/voc';
import { BEAUTY, beautyScore } from '@/lib/beauty';
import { VOC_TEXT } from '@/lib/voc-text';
import { href, type Lang } from '@/lib/routes';
import { PAGES } from '@/lib/ui';
import { MonthNav, fmtTime, gridInfo, useVoc, type Seg } from './VocCalendar';
import { vocWarn } from './BeautyCalendar';

// Güzellik Takvimi sayfası: nasıl hesaplanıyor, kurallar tablosu, gün gün liste.
// Ana sayfa takviminden #YYYY-AA-GG ile gelinirse o ay açılır, o gün vurgulanır.
export default function BeautyPage({ lang }: { lang: Lang }) {
  const t = VOC_TEXT[lang];
  const [{ y, m }, setYM] = useState(trNow());
  const [sel, setSel] = useState<string | null>(null);
  const st = useVoc(y, m);
  const ft = fmtTime(lang), g = gridInfo(y, m);
  const fd = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'tr-TR', { day: 'numeric', month: 'short', weekday: 'short', timeZone: 'UTC' });
  const ok = st && !('err' in st) ? st : null;
  const byDay: Record<string, Seg[]> = ok ? vocByDay(ok.periods, y, m) as Record<string, Seg[]> : {};

  useEffect(() => {
    const read = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (/^\d{4}-\d{2}-\d{2}$/.test(h)) { setSel(h); setYM({ y: +h.slice(0, 4), m: +h.slice(5, 7) - 1 }); }
    };
    read(); addEventListener('hashchange', read);
    return () => removeEventListener('hashchange', read);
  }, []);
  useEffect(() => {
    if (sel && ok) document.querySelector('.beauty-days tr.sel')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [sel, ok]);

  return (
    <article className="cpage voc-page">
      <nav className="crumb" aria-label="breadcrumb">
        <Link href={href('home', lang)}>SKYCODE</Link> / {PAGES.beauty[lang].title}
      </nav>
      <h1>{PAGES.beauty[lang].title}</h1>

      <section>
        <p>{t.beautyIntro}</p>
        <p>{lang === 'en' ? 'See also: ' : 'Ayrıca bak: '}<Link href={href('voc', lang)}>{PAGES.voc[lang].title}</Link></p>
      </section>

      <section>
        <div className="voc-scroll">
          <table className="voc-table wrap">
            <thead><tr>{t.ruleCols.map(c => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>
              {BEAUTY.map(r => (
                <tr key={r.id}>
                  <td><b>{r.sym}&#xFE0E; {t.beauty[r.id].n}</b><br /><span className="sub">{t.beauty[r.id].why}</span></td>
                  <td>{r.phase === 'wax' ? t.wax : t.wane}</td>
                  <td>{r.best.map(i => SIGNS[lang][i]).join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="voc-method">{t.beautyNote}</p>
      </section>

      <section>
        <div className="voc-th"><h2>{lang === 'en' ? 'Day by day' : 'Gün gün'}</h2><MonthNav lang={lang} y={y} m={m} set={(y, m) => { setYM({ y, m }); setSel(null); }} /></div>
        {st && 'err' in st ? <p>{t.err}</p> : !ok ? <p className="voc-wait">{t.empty}</p> : (
          <div className="voc-scroll">
            <table className="voc-table wrap beauty-days">
              <thead><tr>
                <th scope="col">{lang === 'en' ? 'Day' : 'Gün'}</th><th scope="col">{lang === 'en' ? 'Moon' : 'Ay'}</th>
                <th scope="col">{lang === 'en' ? 'Good for' : 'Uygun işler'}</th>
              </tr></thead>
              <tbody>
                {Array.from({ length: g.days }, (_, i) => {
                  const key = g.key(i + 1), d = ok.days[key];
                  const acts = BEAUTY.map(r => ({ r, sc: beautyScore(r, d) })).filter(x => x.sc);
                  const warn = vocWarn(t, ft, byDay[key]);
                  return (
                    <tr key={key} className={[sel === key && 'sel', key === g.today && 'is-today'].filter(Boolean).join(' ') || undefined}>
                      <td>{fd.format(Date.UTC(y, m, i + 1))}</td>
                      <td>{d.phase === 'wax' ? t.wax : t.wane}<br /><span className="sub">{SIGNS[lang][d.sign]}</span></td>
                      <td>
                        {acts.length ? acts.map(({ r, sc }) => (
                          <span key={r.id} className={'btag' + (sc === 2 ? ' best' : '')}>{r.sym}&#xFE0E; {t.beauty[r.id].n}{sc === 2 && ' ★'}</span>
                        )) : <span className="sub">{lang === 'en' ? 'Moon void of course most of the day' : 'Ay günün çoğunda boşlukta'}</span>}
                        {acts.length > 0 && warn.map(w => <span key={w} className="sub warn-line">☾ {w}</span>)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <p className="voc-method">{lang === 'en' ? 'Moon phase and sign at noon, Turkey time (UTC+3). ☾ = Moon void of course in those hours.' : 'Ay’ın evresi ve burcu öğlen saatine göre, Türkiye saatiyle. ☾ = o saatlerde Ay boşlukta.'}</p>
      </section>
    </article>
  );
}
