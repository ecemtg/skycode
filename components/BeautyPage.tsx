'use client';
import Link from 'next/link';
import { useState } from 'react';
import { SIGNS } from '@/lib/content';
import { trNow, vocByDay } from '@/lib/voc';
import { BEAUTY, beautyScore } from '@/lib/beauty';
import { VOC_TEXT } from '@/lib/voc-text';
import { href, type Lang } from '@/lib/routes';
import { PAGES } from '@/lib/ui';
import { MonthNav, fmtMonth, fmtTime, gridInfo, useVoc, type Seg } from './VocCalendar';

type T = (typeof VOC_TEXT)['tr'];
// Uygun günde Ay bir süre boşluktaysa: o saatlerde yapılmaz
function vocWarn(t: T, ft: Intl.DateTimeFormat, segs?: Seg[]) {
  return (segs || []).map(s => s.startsHere && s.endsHere ? t.vocBetween(ft.format(s.from), ft.format(s.to))
    : s.startsHere ? t.vocAfter(ft.format(s.from)) : t.vocBefore(ft.format(s.to))).join(', ');
}

// Güzellik Takvimi sayfası: her iş için o ayın en iyi ve uygun günleri, virgülle.
// Ay boşluk hesabını kullanır: günün yarısından çoğu boşluktaysa gün listede yok, kısmen boşluksa ☾ (üstüne gelince saat).
export default function BeautyPage({ lang }: { lang: Lang }) {
  const t = VOC_TEXT[lang];
  const [{ y, m }, setYM] = useState(trNow());
  const st = useVoc(y, m);
  const ft = fmtTime(lang), g = gridInfo(y, m);
  const ok = st && !('err' in st) ? st : null;
  const byDay: Record<string, Seg[]> = ok ? vocByDay(ok.periods, y, m) as Record<string, Seg[]> : {};
  const month = fmtMonth(lang, y, m).split(' ')[0];

  const dayList = (ds: number[]) => ds.length === 0 ? <span className="none">—</span> : ds.map((d, i) => {
    const key = g.key(d), w = vocWarn(t, ft, byDay[key]);
    return (
      <span key={d}>
        {i > 0 && ', '}
        <span className={key === g.today ? 'today' : undefined}>{d}</span>
        {w && <abbr className="moon" title={`☾ ${w}`} tabIndex={0}>☾<span className="tip">{w}</span></abbr>}
      </span>
    );
  });

  return (
    <article className="cpage voc-page beauty-page">
      <nav className="crumb" aria-label="breadcrumb">
        <Link href={href('home', lang)}>SKYCODE</Link> / {PAGES.beauty[lang].title}
      </nav>
      <h1>{PAGES.beauty[lang].title}</h1>
      <p>{t.beautyIntro}</p>

      <div className="voc-th"><h2>{fmtMonth(lang, y, m)}</h2><MonthNav lang={lang} y={y} m={m} set={(y, m) => setYM({ y, m })} /></div>
      {st && 'err' in st ? <p>{t.err}</p> : !ok ? <p className="voc-wait">{t.empty}</p> : (
        <ul className="beauty-list">
          {BEAUTY.map(r => {
            const all = Array.from({ length: g.days }, (_, i) => i + 1);
            const best = all.filter(d => beautyScore(r, ok.days[g.key(d)]) === 2);
            const good = all.filter(d => beautyScore(r, ok.days[g.key(d)]) === 1);
            return (
              <li key={r.id}>
                <div className="bl-head">
                  <h3><span aria-hidden="true">{r.sym}&#xFE0E;</span> {t.beauty[r.id].n}</h3>
                  <span className="rule">{r.phase === 'wax' ? t.wax : t.wane} · {t.best}: {r.best.map(i => SIGNS[lang][i]).join(', ')}</span>
                </div>
                <p className="why">{t.beauty[r.id].why}</p>
                <p className="days best"><b>★ {t.best}</b><span>{dayList(best)}{best.length > 0 && ` ${month}`}</span></p>
                <p className="days"><b>{t.good}</b><span>{dayList(good)}{good.length > 0 && ` ${month}`}</span></p>
              </li>
            );
          })}
        </ul>
      )}
      <p className="voc-method">
        {lang === 'en' ? '☾ = the Moon is void of course for some hours that day; hover or tap to see when. ' : '☾ = o gün Ay birkaç saat boşlukta; saati görmek için üstüne gel ya da dokun. '}
        <Link href={href('voc', lang)}>{PAGES.voc[lang].title}</Link>
      </p>
      <p className="voc-method">{t.beautyNote} {lang === 'en' ? 'Moon phase and sign at noon, Turkey time (UTC+3).' : 'Ay’ın evresi ve burcu öğlen saatine göre, Türkiye saatiyle.'}</p>
    </article>
  );
}
