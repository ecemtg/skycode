'use client';
import Link from 'next/link';
import { useState } from 'react';
import { trNow, vocByDay } from '@/lib/voc';
import { BEAUTY, beautyScore } from '@/lib/beauty';
import { VOC_TEXT } from '@/lib/voc-text';
import { href, type Lang } from '@/lib/routes';
import { MonthNav, fmtTime, gridInfo, useVoc, type Seg } from './VocCalendar';

type T = (typeof VOC_TEXT)['tr'];
// Uygun günde Ay bir süre boşluktaysa: o saatlerde yapılmaz
export function vocWarn(t: T, ft: Intl.DateTimeFormat, segs?: Seg[]) {
  return (segs || []).map(s => s.startsHere && s.endsHere ? t.vocBetween(ft.format(s.from), ft.format(s.to))
    : s.startsHere ? t.vocAfter(ft.format(s.from)) : t.vocBefore(ft.format(s.to)));
}

// Ana sayfa bölümü: bir iş seçilir, Ay takvimine göre uygun günler parlar, en iyi günlerde ★.
// Ay boşluk hesabını kullanır: günün yarısından çoğu boşluktaysa gün uygun sayılmaz, kısmen boşluksa saat uyarısı çıkar.
export default function BeautyCalendar({ lang }: { lang: Lang }) {
  const t = VOC_TEXT[lang];
  const [{ y, m }, setYM] = useState(trNow());
  const [act, setAct] = useState(BEAUTY[0].id);
  const rule = BEAUTY.find(r => r.id === act)!;
  const st = useVoc(y, m, 1800);
  const ft = fmtTime(lang), g = gridInfo(y, m);
  const ok = st && !('err' in st) ? st : null;
  const byDay: Record<string, Seg[]> = ok ? vocByDay(ok.periods, y, m) as Record<string, Seg[]> : {};

  return (
    <section className="voc-home" aria-labelledby="beauty-h">
      <div className="sec-head">
        <div><h2 id="beauty-h">{t.beautyTitle}</h2><p>{t.beautyHint}</p></div>
        <MonthNav lang={lang} y={y} m={m} set={(y, m) => setYM({ y, m })} />
      </div>
      <div className="chips" role="group" aria-label={t.beautyTitle}>
        {BEAUTY.map(r => (
          <button key={r.id} type="button" aria-pressed={act === r.id} onClick={() => setAct(r.id)}>
            <span aria-hidden="true">{r.sym}&#xFE0E;</span> {t.beauty[r.id].n}
          </button>
        ))}
      </div>
      <p className="voc-hint">{t.beauty[act].why} · {rule.phase === 'wax' ? t.wax : t.wane}</p>
      {st && 'err' in st ? <p className="ev-tz">{t.err}</p> : (
        <div className={'voc-cal' + (ok ? '' : ' loading')} role="grid" aria-busy={!ok}>
          {t.week.map(w => <div key={w} className="wd" role="columnheader">{w}</div>)}
          {Array.from({ length: g.lead }, (_, i) => <div key={'e' + i} className="pad" />)}
          {Array.from({ length: g.days }, (_, i) => {
            const key = g.key(i + 1), sc = ok ? beautyScore(rule, ok.days[key]) : 0;
            const cls = 'day' + (sc ? ' on' : '') + (sc === 2 ? ' best' : '') + (key === g.today ? ' today' : '');
            const body = <>
              <b>{i + 1}{sc === 2 && <i aria-label={t.best}> ★</i>}</b>
              {sc > 0 && vocWarn(t, ft, byDay[key]).map(w => <small key={w} className="warn">☾ {w}</small>)}
            </>;
            return sc
              ? <Link key={key} className={cls} href={`${href('beauty', lang)}#${key}`} role="gridcell">{body}</Link>
              : <div key={key} className={cls} role="gridcell">{body}</div>;
          })}
        </div>
      )}
      <p className="voc-foot"><Link href={href('beauty', lang)}>{t.beautyOpen}</Link><span>{lang === 'en' ? 'Turkey time (UTC+3).' : 'Saatler Türkiye saatiyle.'}</span></p>
    </section>
  );
}
