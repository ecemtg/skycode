'use client';
import { useEffect, useState } from 'react';
import { I18N, PTXT, SIGNS } from '@/lib/content';
import { skyEvents, skyNow } from '@/lib/sky';
import type { Lang } from '@/lib/routes';

type Ev = { type: string; body?: string; kind?: string; date: Date; sign: number };
type Pos = { body: string; sign: number; deg: number; rx: boolean };

const BODY_KEY: Record<string, string> = { Sun: 'sun', Moon: 'moon', Mercury: 'mercury', Venus: 'venus', Mars: 'mars', Jupiter: 'jupiter', Saturn: 'saturn', Uranus: 'uranus', Neptune: 'neptune', Pluto: 'pluto' };
const BODY_SYM: Record<string, string> = { Sun: '☉', Moon: '☽', Mercury: '☿', Venus: '♀', Mars: '♂', Jupiter: '♃', Saturn: '♄', Uranus: '♅', Neptune: '♆', Pluto: '♇' };
// Türkçe bulunma eki: Koç'ta, Boğa'da ...
const LOC_TR = ["Koç'ta", "Boğa'da", "İkizler'de", "Yengeç'te", "Aslan'da", "Başak'ta", "Terazi'de", "Akrep'te", "Yay'da", "Oğlak'ta", "Kova'da", "Balık'ta"];
const ECL: Record<Lang, Record<string, string>> = {
  tr: { total: 'Tam', partial: 'Parçalı', annular: 'Halkalı', penumbral: 'Yarı Gölgeli', hybrid: 'Melez' },
  en: { total: 'Total', partial: 'Partial', annular: 'Annular', penumbral: 'Penumbral', hybrid: 'Hybrid' },
};

function evText(e: Ev, lang: Lang) {
  const en = lang === 'en', P = e.body ? (PTXT[lang] as Record<string, { n: string }>)[BODY_KEY[e.body]].n : '', S = SIGNS[lang][e.sign];
  const where = en ? `in ${S}` : LOC_TR[e.sign];
  switch (e.type) {
    case 'rx':         return { sym: BODY_SYM[e.body!], t: en ? `${P} Retrograde Begins` : `${P} Retrosu Başlıyor`, where };
    case 'direct':     return { sym: BODY_SYM[e.body!], t: en ? `${P} Stations Direct` : `${P} Düz Harekete Dönüyor`, where };
    case 'newMoon':    return { sym: '●', t: en ? 'New Moon' : 'Yeniay', where };
    case 'fullMoon':   return { sym: '○', t: en ? 'Full Moon' : 'Dolunay', where };
    case 'solarEcl':   return { sym: '◐', t: en ? `${ECL.en[e.kind!]} Solar Eclipse` : `${ECL.tr[e.kind!]} Güneş Tutulması`, where };
    case 'lunarEcl':   return { sym: '◑', t: en ? `${ECL.en[e.kind!]} Lunar Eclipse` : `${ECL.tr[e.kind!]} Ay Tutulması`, where };
    default:           return { sym: '☉', t: en ? `Sun Enters ${S}` : `Güneş ${S} Burcunda`, where: '' };
  }
}

// Yaklaşan gökyüzü olayları ve şu an gökyüzü: sayfa açılınca o güne göre tarayıcıda hesaplanır
export default function SkyEvents({ lang }: { lang: Lang }) {
  const t = I18N[lang] as unknown as Record<string, string> & { daysLeft: (n: number) => string };
  const [sky, setSky] = useState<{ events: Ev[]; now: Pos[] } | { err: true } | null>(null);

  useEffect(() => {
    // gösteri başladıktan sonra hesapla, takılmasın
    const id = setTimeout(async () => {
      try {
        const A = await import('astronomy-engine'), now = new Date();
        setSky({ events: skyEvents(A, now, 200), now: skyNow(A, now) });
      } catch { setSky({ err: true }); }
    }, 1200);
    return () => clearTimeout(id);
  }, []);

  const loc = lang === 'en' ? 'en-GB' : 'tr-TR';
  const fmt = new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'long', timeZone: 'Europe/Istanbul' });
  const fmtT = new Intl.DateTimeFormat(loc, { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' });
  const dayKey = (d: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(d);

  return (
    <>
      <div className="sec-head"><div><h2>{t.evTitle}</h2></div></div>
      <div className="now" aria-live="polite">
        {sky && 'err' in sky ? t.evErr : sky && <>
          <span className="lbl">{t.nowLbl}</span>
          {sky.now.map(p => (
            <span key={p.body} title={(PTXT[lang] as Record<string, { n: string }>)[BODY_KEY[p.body]].n}>
              <b>{BODY_SYM[p.body]}&#xFE0E;</b> <span>{SIGNS[lang][p.sign]} {p.deg}°</span>
              {p.rx && <> <span className="rx" title="retro">℞</span></>}
            </span>
          ))}
        </>}
      </div>
      <div className="events">
        {!sky || 'err' in sky
          ? (!sky ? [0, 1, 2, 3].map(i => <div key={i} className="ev ph" />) : null)
          : sky.events.slice(0, 4).map((e, i) => {
            const x = evText(e, lang);
            const today = new Date(dayKey(new Date()) + 'T00:00:00Z');
            const days = Math.round((+new Date(dayKey(e.date) + 'T00:00:00Z') - +today) / 864e5);
            const cnt = days <= 0 ? t.today : days === 1 ? t.tomorrow : t.daysLeft(days);
            return (
              <article key={i} className="ev">
                {i === 0 && <span className="count">{cnt}</span>}
                <span className="sym" aria-hidden="true">{x.sym}&#xFE0E;</span>
                <h3>{x.t}</h3>
                <div className="meta">{[x.where, `${fmt.format(e.date)} · ${fmtT.format(e.date)}`].filter(Boolean).join(' · ')}</div>
              </article>
            );
          })}
      </div>
      {sky && !('err' in sky) && <p className="ev-tz">{t.evTz}</p>}
    </>
  );
}
