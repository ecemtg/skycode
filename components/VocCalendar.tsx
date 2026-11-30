'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { monthBounds, trNow, vocByDay, vocPeriods } from '@/lib/voc';
import { VOC_TEXT } from '@/lib/voc-text';
import { moonDays } from '@/lib/beauty';
import { href, type Lang } from '@/lib/routes';

export type Voc = { start: Date; end: Date; sign: number };
export type Seg = { from: number; to: number; startsHere: boolean; endsHere: boolean };
export type MoonDay = { phase: 'wax' | 'wane'; sign: number; vocMin: number };

// Bir ayın boşluk dönemleri, tarayıcıda hesaplanır (Astronomy Engine). delay: ana sayfada gösteri takılmasın diye
export function useVoc(y: number, m: number, delay = 0) {
  const [st, setSt] = useState<{ key: string; periods: Voc[]; days: Record<string, MoonDay> } | { err: true } | null>(null);
  useEffect(() => {
    const id = setTimeout(async () => {
      try {
        const A = await import('astronomy-engine');
        const [a, z] = monthBounds(y, m);
        const periods = vocPeriods(A, a, z) as Voc[];
        setSt({ key: `${y}-${m}`, periods, days: moonDays(A, y, m, periods) as Record<string, MoonDay> });
      } catch { setSt({ err: true }); }
    }, delay);
    return () => clearTimeout(id);
  }, [y, m, delay]);
  if (st && !('err' in st) && st.key !== `${y}-${m}`) return null; // ay değişti, yeni hesap bekleniyor
  return st;
}

export const fmtTime = (lang: Lang) => new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' });
export const fmtMonth = (lang: Lang, y: number, m: number) =>
  new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'tr-TR', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(y, m, 15));

export function MonthNav({ lang, y, m, set }: { lang: Lang; y: number; m: number; set: (y: number, m: number) => void }) {
  const t = VOC_TEXT[lang], go = (d: number) => { const x = new Date(Date.UTC(y, m + d, 1)); set(x.getUTCFullYear(), x.getUTCMonth()); };
  return (
    <div className="voc-nav">
      <button type="button" onClick={() => go(-1)} aria-label={t.prev}>‹</button>
      <span aria-live="polite">{fmtMonth(lang, y, m)}</span>
      <button type="button" onClick={() => go(1)} aria-label={t.next}>›</button>
    </div>
  );
}

// Takvim ızgarası için: ayın gün sayısı, baştaki boş kutular (Pazartesi başlangıç), gün anahtarı, bugün
export function gridInfo(y: number, m: number) {
  return {
    days: new Date(Date.UTC(y, m + 1, 0)).getUTCDate(),
    lead: (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7,
    key: (d: number) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
    today: new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10),
  };
}

// Ana sayfa bölümü: aylık takvim, boşluk olan günler işaretli; güne dokununca Ay Boşlukta sayfasına (o güne) gider
export default function VocCalendar({ lang }: { lang: Lang }) {
  const t = VOC_TEXT[lang], now = trNow();
  const { y, m } = now; // yalnız içinde bulunduğumuz ay (kullanıcı kararı)
  const st = useVoc(y, m, 1500);
  const ft = fmtTime(lang);
  const byDay: Record<string, Seg[]> = st && !('err' in st) ? vocByDay(st.periods, y, m) as Record<string, Seg[]> : {};
  const days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const lead = (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7; // Pazartesi başlangıç
  const today = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10);
  const label = (s: Seg) => s.startsHere && s.endsHere ? `${ft.format(s.from)}–${ft.format(s.to)}`
    : s.startsHere ? `${ft.format(s.from)} →` : s.endsHere ? `→ ${ft.format(s.to)}` : t.allDay;

  return (
    <section className="voc-home" aria-labelledby="voc-h">
      <div className="sec-head">
        <div><h2 id="voc-h">{t.calTitle}</h2><p>{t.calHint}</p></div>
        <span className="voc-month">{fmtMonth(lang, y, m)}</span>
      </div>
      {st && 'err' in st ? <p className="ev-tz">{t.err}</p> : (
        <div className={'voc-cal' + (st ? '' : ' loading')} role="grid" aria-busy={!st}>
          {t.week.map(w => <div key={w} className="wd" role="columnheader">{w}</div>)}
          {Array.from({ length: lead }, (_, i) => <div key={'e' + i} className="pad" />)}
          {Array.from({ length: days }, (_, i) => {
            const key = `${y}-${String(m + 1).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}`, segs = byDay[key];
            const cls = 'day' + (segs ? ' on' : '') + (key === today ? ' today' : '');
            const body = <><b>{i + 1}</b>{segs?.map((s, j) => <small key={j}>{label(s)}</small>)}</>;
            return segs
              ? <Link key={key} className={cls} href={`${href('voc', lang)}#${key}`} role="gridcell">{body}</Link>
              : <div key={key} className={cls} role="gridcell">{body}</div>;
          })}
        </div>
      )}
      <p className="voc-foot"><Link href={href('voc', lang)}>{t.open}</Link><span>{lang === 'en' ? 'Turkey time (UTC+3).' : 'Saatler Türkiye saatiyle.'}</span></p>
    </section>
  );
}
