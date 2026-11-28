'use client';

import { useState } from 'react';
import { SIGNS } from '@/lib/content';
import { natalChart, zonedToUtc } from '@/lib/chart';
import { elementScores, modeScores, ELEMENTS, MODES } from '@/lib/elements';
import { CONSULTS } from '@/lib/consult';
import type { Lang } from '@/lib/routes';
import { PAGES } from '@/lib/ui';
import PlacePicker, { type Place } from './PlacePicker';
import TimeInput, { TIME_RE } from './TimeInput';
import DateInput, { toISO } from './DateInput';
import OrderForm from './OrderForm';

// Ücretsiz doğum haritası: doğum bilgileri → çark çizimi, element puanları, gezegen ve ev tabloları (yorum yok)
// → altta "Danışmanlık Al" (doğum bilgileri önceden dolu pop-up form).
type Planet = { body: string; lon: number; rx: boolean; house: number };
type Chart = { planets: Planet[]; houses: number[]; asc: number; mc: number; vertex: number; vertexHouse: number; aspects: { a: string; b: string; type: string; orb: number }[] };
type Result = { c: Chart; utc: Date; off: number; place: Place; date: string; time: string };

const T = {
  tr: {
    lead: 'Doğum tarihini, saatini ve yerini gir; doğduğun anın gökyüzünü gör.',
    date: 'Doğum tarihi', time: 'Doğum saati', place: 'Doğum yeri', placePh: 'Şehir adı yaz, listeden seç', tz: 'Saat dilimi', auto: 'otomatik',
    draw: 'Haritamı Çıkar',
    errDate: 'Doğum tarihini GG.AA.YYYY biçiminde gir (ör. 06.12.1990).', errPlace: 'Listeden bir şehir seç.', errTime: 'Saati SS:DD biçiminde gir (ör. 00:20).', errCalc: 'Harita hesaplanamadı. Sayfayı yenileyip tekrar dene.',
    wheel: 'Doğum haritası çizimi',
    elements: 'Element Dengen', el: { fire: 'Ateş', earth: 'Toprak', air: 'Hava', water: 'Su' }, pts: 'puan',
    modes: 'Nitelik Dengen', md: { cardinal: 'Öncü', fixed: 'Sabit', mutable: 'Değişken' },
    planets: 'Gezegenler ve Noktalar', houses: 'Evler (Placidus)', colPlanet: 'Gezegen', colSign: 'Burç', colDeg: 'Derece', colHouse: 'Ev', house: 'Ev',
    asc: 'Yükselen (ASC)', mc: 'Tepe Noktası (MC)',
    names: { Sun: 'Güneş', Moon: 'Ay', Mercury: 'Merkür', Venus: 'Venüs', Mars: 'Mars', Jupiter: 'Jüpiter', Saturn: 'Satürn', Uranus: 'Uranüs', Neptune: 'Neptün', Pluto: 'Plüton', Chiron: 'Chiron', Node: 'Kuzey Ay Düğümü' } as Record<string, string>,
    ctaTitle: 'Haritanın yorumunu ister misin?',
    ctaText: 'Gördüğün her yerleşimin bir anlamı var. Haritan, senin için kişisel olarak yorumlanır; doğum bilgilerin forma hazır gelir.',
    note: 'Ev sistemi Placidus · gerçek Kuzey Ay Düğümü · Chiron: NASA/JPL',
  },
  en: {
    lead: 'Enter your birth date, time and place to see the sky at the moment you were born.',
    date: 'Date of birth', time: 'Time of birth', place: 'Place of birth', placePh: 'Type a city and pick from the list', tz: 'Time zone', auto: 'automatic',
    draw: 'Get My Chart',
    errDate: 'Enter your birth date as DD.MM.YYYY (e.g. 06.12.1990).', errPlace: 'Pick a city from the list.', errTime: 'Enter the time as HH:MM (e.g. 00:20).', errCalc: 'The chart could not be calculated. Please reload the page and try again.',
    wheel: 'Birth chart drawing',
    elements: 'Your Element Balance', el: { fire: 'Fire', earth: 'Earth', air: 'Air', water: 'Water' }, pts: 'points',
    modes: 'Your Modality Balance', md: { cardinal: 'Cardinal', fixed: 'Fixed', mutable: 'Mutable' },
    planets: 'Planets and Points', houses: 'Houses (Placidus)', colPlanet: 'Planet', colSign: 'Sign', colDeg: 'Degree', colHouse: 'House', house: 'House',
    asc: 'Ascendant (ASC)', mc: 'Midheaven (MC)',
    names: { Sun: 'Sun', Moon: 'Moon', Mercury: 'Mercury', Venus: 'Venus', Mars: 'Mars', Jupiter: 'Jupiter', Saturn: 'Saturn', Uranus: 'Uranus', Neptune: 'Neptune', Pluto: 'Pluto', Chiron: 'Chiron', Node: 'North Node' } as Record<string, string>,
    ctaTitle: 'Would you like a reading of your chart?',
    ctaText: 'Every placement you see has a meaning. Your chart is read personally for you; your birth details are already filled in.',
    note: 'Placidus houses · true North Node · Chiron: NASA/JPL',
  },
};

const VS = '︎'; // sembollerin emoji gibi değil, düz yazı olarak çizilmesi için
const SIGN_SYM = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'].map((s) => s + VS);
const P_SYM: Record<string, string> = { Sun: '☉', Moon: '☽', Mercury: '☿', Venus: '♀', Mars: '♂', Jupiter: '♃', Saturn: '♄', Uranus: '♅', Neptune: '♆', Pluto: '♇', Chiron: '⚷', Node: '☊' };
const ASP_COLOR: Record<string, string> = { trine: '#7FA8E0', sext: '#7FA8E0', square: '#E08A8A', opp: '#E08A8A' };

const sign = (l: number) => Math.floor(l / 30);
const deg = (l: number) => { const d = l % 30; return `${Math.floor(d)}°${String(Math.floor((d % 1) * 60)).padStart(2, '0')}′`; };

export default function BirthChartTool({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [place, setPlace] = useState<Place | null>(null);
  const [msg, setMsg] = useState('');
  const [res, setRes] = useState<Result | null>(null);

  async function draw(e: React.FormEvent) {
    e.preventDefault();
    const iso = toISO(date);
    if (!iso || iso < '1900-01-01' || iso > new Date().toISOString().slice(0, 10)) { setMsg(t.errDate); return; }
    if (!TIME_RE.test(time)) { setMsg(t.errTime); return; }
    if (!place) { setMsg(t.errPlace); return; }
    setMsg('');
    try {
      // Chiron tablosu (~75 KB) sadece harita çizilirken yüklenir
      const [A, { chironLon }] = await Promise.all([import('astronomy-engine'), import('@/lib/chiron')]);
      const { utc, offsetHours } = zonedToUtc(iso, time, place.tz); // saat dilimi şehirden otomatik
      setRes({ c: natalChart(A, utc, place.lat, place.lon, chironLon) as Chart, utc, off: offsetHours, place, date, time });
    } catch (err) {
      // dosya yüklenemezse (ör. bağlantı koptu) ya da hesap hata verirse ziyaretçi boş ekranla kalmasın
      console.error('[harita]', err); setRes(null); setMsg(t.errCalc); return;
    }
    requestAnimationFrame(() => document.getElementById('chart-result')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }

  const signName = (l: number) => SIGNS[lang][sign(l)];

  return (
    <article className="cpage chart-tool">
      <h1>{PAGES.chart[lang].title}</h1>
      <p className="ct-lead">{t.lead}</p>

      <form className="ct-form" onSubmit={draw} noValidate>
        <div className="fld"><label htmlFor="ct-d">{t.date}</label><DateInput id="ct-d" lang={lang} value={date} onValue={setDate} /></div>
        <div className="fld"><label htmlFor="ct-t">{t.time}</label><TimeInput id="ct-t" value={time} onValue={setTime} placeholder={lang === 'tr' ? 'SS:DD' : 'HH:MM'} /></div>
        <div className="fld wide">
          <label htmlFor="ct-q">{t.place}</label>
          <PlacePicker id="ct-q" lang={lang} value={place} onChange={setPlace} placeholder={t.placePh} />
          {place && <p className="hintx">{t.tz}: {place.tz} ({t.auto})</p>}
        </div>
        {msg && <p className="msg wide" role="alert">{msg}</p>}
        <button type="submit" className="cta wide">{t.draw}</button>
      </form>

      {res && (
        <div id="chart-result" className="ct-result">
          <Wheel c={res.c} label={t.wheel} />

          <div className="ct-balance">
            <Balance title={t.elements} keys={ELEMENTS} scores={elementScores(res.c)} names={t.el} cls="el" pts={t.pts} />
            <Balance title={t.modes} keys={MODES} scores={modeScores(res.c)} names={t.md} cls="md" pts={t.pts} />
          </div>

          <div className="ct-tables">
            <section className="ct-card">
              <h2>{t.planets}</h2>
              <table className="ct-table">
                <thead><tr><th>{t.colPlanet}</th><th>{t.colSign}</th><th>{t.colDeg}</th><th>{t.colHouse}</th></tr></thead>
                <tbody>
                  <Row cls="angle" name={t.asc} lon={res.c.asc} house={1} signName={signName} />
                  <Row cls="angle" name={t.mc} lon={res.c.mc} house={10} signName={signName} />
                  <Row cls="angle" name="Vertex (Vx)" lon={res.c.vertex} house={res.c.vertexHouse} signName={signName} />
                  {res.c.planets.map((p) => (
                    <Row key={p.body} sym={P_SYM[p.body]} name={t.names[p.body]} rx={p.rx && p.body !== 'Node'} lon={p.lon} house={p.house} signName={signName} />
                  ))}
                </tbody>
              </table>
            </section>
            <section className="ct-card">
              <h2>{t.houses}</h2>
              <table className="ct-table">
                <thead><tr><th>{t.colHouse}</th><th>{t.colSign}</th><th>{t.colDeg}</th></tr></thead>
                <tbody>
                  {res.c.houses.map((h, i) => (
                    <tr key={i} className={i % 3 === 0 ? 'angle' : ''}>
                      <td>{lang === 'tr' ? `${i + 1}. ${t.house}` : `${t.house} ${i + 1}`}{[' · ASC', '', '', ' · IC', '', '', ' · DSC', '', '', ' · MC', '', ''][i]}</td>
                      <td>{SIGN_SYM[sign(h)]} {signName(h)}</td>
                      <td>{deg(h)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
          <p className="hintx">{t.note}</p>

          <section className="ct-card ct-cta">
            <h2>{t.ctaTitle}</h2>
            <p>{t.ctaText}</p>
            {/* key: yeni harita çizilince form yeni bilgilerle baştan kurulur */}
            <OrderForm key={res.utc.getTime() + res.place.label} c={CONSULTS.birth} lang={lang} title={PAGES.birth[lang].title}
              initial={{ birthDate: res.date, birthTime: res.time, birthPlace: res.place.label }} />
          </section>
        </div>
      )}
    </article>
  );
}

// Element / nitelik puanları: çubuklar, sadece puanlar (hesap yöntemi gösterilmez)
function Balance({ title, keys, scores, names, cls, pts }: { title: string; keys: string[]; scores: Record<string, number>; names: Record<string, string>; cls: string; pts: string }) {
  const max = Math.max(...Object.values(scores), 1);
  return (
    <section className="ct-card ct-el">
      <h2>{title}</h2>
      <ul>
        {keys.map((k, i) => (
          <li key={k}>
            <span className="el-name">{names[k]}</span>
            <span className="el-bar"><span className={cls + i} style={{ width: `${(scores[k] / max) * 100}%` }} /></span>
            <span className="el-pts">{scores[k]} <small>{pts}</small></span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Row({ name, lon, house, sym, rx, cls, signName }: { name: string; lon: number; house: number; sym?: string; rx?: boolean; cls?: string; signName: (l: number) => string }) {
  return (
    <tr className={cls}>
      <td>{sym && <span className="ct-sym">{sym + VS}</span>} {name}{rx && <span className="rx"> ℞</span>}</td>
      <td>{SIGN_SYM[sign(lon)]} {signName(lon)}</td>
      <td>{deg(lon)}</td>
      <td>{house}</td>
    </tr>
  );
}

// Harita çarkı: yükselen solda; dışta burçlar, içte ev çizgileri, gezegenler ve açı çizgileri
function Wheel({ c, label }: { c: Chart; label: string }) {
  const R0 = 290, R1 = 250, R2 = 160;
  const pt = (lon: number, r: number): [number, number] => {
    const th = ((180 + lon - c.asc) * Math.PI) / 180;
    return [r * Math.cos(th), -r * Math.sin(th)];
  };
  const line = (lon: number, r1: number, r2: number, cls: string, key: string | number) => {
    const [x1, y1] = pt(lon, r1), [x2, y2] = pt(lon, r2);
    return <line key={key} className={cls} x1={x1} y1={y1} x2={x2} y2={y2} />;
  };

  // Birbirine yakın gezegenlerin sembolleri üst üste binmesin diye görüntü açılarını aç
  const sorted = [...c.planets].sort((a, b) => a.lon - b.lon);
  const shown = sorted.map((p) => p.lon);
  for (let it = 0; it < 20; it++) {
    for (let i = 0; i < shown.length; i++) {
      const j = (i + 1) % shown.length;
      let d = shown[j] - shown[i]; if (d < 0) d += 360;
      if (d < 8) { shown[i] -= (8 - d) / 2; shown[j] += (8 - d) / 2; }
    }
  }
  const lonOf = (b: string) => c.planets.find((p) => p.body === b)!.lon;

  return (
    <svg className="wheel" viewBox="-322 -322 644 644" role="img" aria-label={label}>
      <circle r={R0} className="w-ring" />
      <circle r={R1} className="w-ring" />
      <circle r={R2} className="w-ring" />
      {SIGN_SYM.map((s, i) => {
        const [x, y] = pt(i * 30 + 15, (R0 + R1) / 2);
        return (
          <g key={i}>
            {line(i * 30, R1, R0, 'w-sign', 's' + i)}
            <text x={x} y={y} className={'w-zod el' + (i % 4)}>{s}</text>
          </g>
        );
      })}
      {c.houses.map((h, i) => {
        const next = c.houses[(i + 1) % 12];
        let span = next - h; if (span < 0) span += 360;
        const [x, y] = pt(h + span / 2, R2 + 14);
        return (
          <g key={'h' + i}>
            {line(h, i % 3 === 0 ? 0 : R2, R1, i % 3 === 0 ? 'w-axis' : 'w-house', 'hl' + i)}
            <text x={x} y={y} className="w-hn">{i + 1}</text>
          </g>
        );
      })}
      {c.aspects.filter((a) => a.type !== 'conj').map((a, i) => {
        const [x1, y1] = pt(lonOf(a.a), R2), [x2, y2] = pt(lonOf(a.b), R2);
        return <line key={'a' + i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={ASP_COLOR[a.type]} strokeWidth={a.orb < 2 ? 1.4 : 0.8} opacity={0.75} />;
      })}
      {sorted.map((p, i) => {
        const [gx, gy] = pt(shown[i], 222), [dx, dy] = pt(shown[i], 196);
        return (
          <g key={p.body}>
            {line(p.lon, R1, R1 - 8, 'w-tick', 't' + p.body)}
            <text x={gx} y={gy} className="w-pl">{P_SYM[p.body] + VS}</text>
            <text x={dx} y={dy} className="w-deg">{Math.floor(p.lon % 30)}°{p.rx && p.body !== 'Node' ? '℞' : ''}</text>
          </g>
        );
      })}
      {(() => { const [x, y] = pt(c.vertex, R0 + 14); return <g>{line(c.vertex, R2, R0, 'w-vxl', 'vx')}<text x={x} y={y} className="w-vx">Vx</text></g>; })()}
      {(() => { const [x, y] = pt(c.asc, R0 + 2); return <text x={x - 6} y={y - 8} className="w-lbl" textAnchor="end">ASC</text>; })()}
      {(() => { const [x, y] = pt(c.mc, R0 + 2); return <text x={x + 6} y={y - 6} className="w-lbl" textAnchor="start">MC</text>; })()}
    </svg>
  );
}
