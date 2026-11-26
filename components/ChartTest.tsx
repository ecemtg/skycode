'use client';

import { useState } from 'react';
import { SIGNS } from '@/lib/content';
import { natalChart, zonedToUtc } from '@/lib/chart';
import PlacePicker, { type Place } from './PlacePicker';
import TimeInput, { TIME_RE } from './TimeInput';
import DateInput, { toISO } from './DateInput';

// DENEME: doğum bilgileri → harita çizimi + gezegen yerleşimleri tablosu (yorum yok).
// Doğruluk henüz Astro.com ile karşılaştırılmadı.
type Planet = { body: string; lon: number; rx: boolean; house: number };
type Chart = { planets: Planet[]; houses: number[]; asc: number; mc: number; vertex: number; vertexHouse: number; aspects: { a: string; b: string; type: string; orb: number }[] };

const VS = '︎'; // sembollerin emoji gibi değil, düz yazı olarak çizilmesi için
const SIGN_SYM = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'].map((s) => s + VS);
const P_SYM: Record<string, string> = { Sun: '☉', Moon: '☽', Mercury: '☿', Venus: '♀', Mars: '♂', Jupiter: '♃', Saturn: '♄', Uranus: '♅', Neptune: '♆', Pluto: '♇', Chiron: '⚷', Node: '☊' };
const P_TR: Record<string, string> = { Sun: 'Güneş', Moon: 'Ay', Mercury: 'Merkür', Venus: 'Venüs', Mars: 'Mars', Jupiter: 'Jüpiter', Saturn: 'Satürn', Uranus: 'Uranüs', Neptune: 'Neptün', Pluto: 'Plüton', Chiron: 'Chiron', Node: 'Kuzey Ay Düğümü' };
const ASP_COLOR: Record<string, string> = { trine: '#7FA8E0', sext: '#7FA8E0', square: '#E08A8A', opp: '#E08A8A' };

const sign = (l: number) => Math.floor(l / 30);
const deg = (l: number) => { const d = l % 30; return `${Math.floor(d)}°${String(Math.floor((d % 1) * 60)).padStart(2, '0')}′`; };

export default function ChartTest() {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [place, setPlace] = useState<Place | null>(null);
  const [msg, setMsg] = useState('');
  const [res, setRes] = useState<{ c: Chart; utc: Date; off: number; place: Place } | null>(null);

  async function draw(e: React.FormEvent) {
    e.preventDefault();
    const iso = toISO(date);
    if (!iso || iso < '1900-01-01') { setMsg('Doğum tarihini GG.AA.YYYY biçiminde gir (ör. 06.12.1990).'); return; }
    if (!place) { setMsg('Listeden bir şehir seç.'); return; }
    if (!TIME_RE.test(time)) { setMsg('Saati SS:DD biçiminde gir (ör. 00:20).'); return; }
    setMsg('');
    // Chiron tablosu (~75 KB) sadece harita çizilirken yüklenir
    const [A, { chironLon }] = await Promise.all([import('astronomy-engine'), import('@/lib/chiron')]);
    const { utc, offsetHours } = zonedToUtc(iso, time, place.tz); // saat dilimi şehirden otomatik
    setRes({ c: natalChart(A, utc, place.lat, place.lon, chironLon) as Chart, utc, off: offsetHours, place });
  }

  return (
    <article className="cpage chart-test">
      <p className="eyebrow">Deneme · doğruluk henüz kontrol edilmedi</p>
      <h1>Doğum Haritası</h1>

      <form className="ct-form" onSubmit={draw}>
        <div className="fld"><label htmlFor="ct-d">Doğum tarihi</label><DateInput id="ct-d" value={date} onValue={setDate} /></div>
        <div className="fld"><label htmlFor="ct-t">Doğum saati</label><TimeInput id="ct-t" value={time} onValue={setTime} /></div>
        <div className="fld wide">
          <label htmlFor="ct-q">Doğum yeri</label>
          <PlacePicker id="ct-q" value={place} onChange={setPlace} placeholder="Şehir adı yaz, listeden seç" />
          {place && <p className="hintx">Saat dilimi: {place.tz} (otomatik) · {place.lat.toFixed(2)}, {place.lon.toFixed(2)}</p>}
        </div>
        {msg && <p className="msg wide">{msg}</p>}
        <button type="submit" className="cta wide">Haritayı Çiz</button>
      </form>

      {res && (
        <>
          <Wheel c={res.c} />
          <div className="ct-tables">
            <section className="ct-card">
            <h2>Gezegenler ve Noktalar</h2>
            <table className="ct-table">
              <thead><tr><th>Gezegen</th><th>Burç</th><th>Derece</th><th>Ev</th></tr></thead>
              <tbody>
                <Row cls="angle" name="Yükselen (ASC)" lon={res.c.asc} house={1} />
                <Row cls="angle" name="Tepe Noktası (MC)" lon={res.c.mc} house={10} />
                <Row cls="angle" name="Vertex (Vx)" lon={res.c.vertex} house={res.c.vertexHouse} />
                {res.c.planets.map((p) => (
                  <Row key={p.body} sym={P_SYM[p.body]} name={P_TR[p.body]} rx={p.rx && p.body !== 'Node'} lon={p.lon} house={p.house} />
                ))}
              </tbody>
            </table>
            </section>
            <section className="ct-card">
            <h2>Evler (Placidus)</h2>
            <table className="ct-table">
              <thead><tr><th>Ev</th><th>Burç</th><th>Derece</th></tr></thead>
              <tbody>
                {res.c.houses.map((h, i) => (
                  <tr key={i} className={i % 3 === 0 ? 'angle' : ''}>
                    <td>{i + 1}. Ev{[' · ASC', '', '', ' · IC', '', '', ' · DSC', '', '', ' · MC', '', ''][i]}</td>
                    <td>{SIGN_SYM[sign(h)]} {SIGNS.tr[sign(h)]}</td>
                    <td>{deg(h)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </section>
          </div>
          <p className="hintx">
            Kontrol için: dünya saati {res.utc.toISOString().slice(0, 16).replace('T', ' ')} UTC · saat dilimi {res.place.tz}, fark +{res.off} · koordinat {res.place.lat.toFixed(3)}, {res.place.lon.toFixed(3)} · ev sistemi Placidus · Kuzey Ay Düğümü gerçek (true) · Chiron: NASA/JPL Horizons
          </p>
        </>
      )}
    </article>
  );
}

function Row({ name, lon, house, sym, rx, cls }: { name: string; lon: number; house: number; sym?: string; rx?: boolean; cls?: string }) {
  return (
    <tr className={cls}>
      <td>{sym && <span className="ct-sym">{sym.length === 1 ? sym + VS : sym}</span>} {name}{rx && <span className="rx"> ℞</span>}</td>
      <td>{SIGN_SYM[sign(lon)]} {SIGNS.tr[sign(lon)]}</td>
      <td>{deg(lon)}</td>
      <td>{house}</td>
    </tr>
  );
}

// Harita çarkı: yükselen solda; dışta burçlar, içte ev çizgileri, gezegenler ve açı çizgileri
function Wheel({ c }: { c: Chart }) {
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
    <svg className="wheel" viewBox="-322 -322 644 644" role="img" aria-label="Doğum haritası çizimi">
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
