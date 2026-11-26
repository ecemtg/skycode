'use client';

import { useEffect, useRef, useState } from 'react';

// Tarih kutusu (GG.AA.YYYY): elle yazılır (rakamlar soldan, noktalar kendiliğinden: "06121990" → "06.12.1990")
// ya da sağdaki simgeyle açılan kendi takvimimizden seçilir (kutunun altında, solda açılır; ay ve yıl listeden seçilir).
export function formatDate(raw: string) {
  const d = raw.replace(/\D/g, '').slice(0, 8);
  if (d.length > 4) return `${d.slice(0, 2)}.${d.slice(2, 4)}.${d.slice(4)}`;
  if (d.length > 2) return `${d.slice(0, 2)}.${d.slice(2)}`;
  return d;
}

// "06.12.1990" → "1990-12-06"; eksik ya da olmayan bir tarihse (ör. 31.02) boş döner
export function toISO(s: string) {
  const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(s);
  if (!m) return '';
  const [, dd, mm, yy] = m.map(Number);
  const dt = new Date(Date.UTC(yy, mm - 1, dd));
  if (dt.getUTCFullYear() !== yy || dt.getUTCMonth() !== mm - 1 || dt.getUTCDate() !== dd) return '';
  return `${m[3]}-${m[2]}-${m[1]}`;
}

const TXT = {
  tr: { months: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'], days: ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'], open: 'Takvimden seç', month: 'Ay', year: 'Yıl', ph: 'GG.AA.YYYY' },
  en: { months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], days: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'], open: 'Pick from calendar', month: 'Month', year: 'Year', ph: 'DD.MM.YYYY' },
};
const pad = (n: number) => String(n).padStart(2, '0');

type Props = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'type'> & {
  value: string;
  onValue: (v: string) => void;
  lang?: 'tr' | 'en';
};

export default function DateInput({ value, onValue, lang = 'tr', ...rest }: Props) {
  const t = TXT[lang];
  const now = new Date();
  const [open, setOpen] = useState(false);
  const [view, setView] = useState({ y: 1990, m: 0 });
  const box = useRef<HTMLDivElement>(null);

  // Takvim açılınca yazılı tarihin ayını göster (yoksa 1990 Ocak: doğum tarihleri için makul başlangıç)
  function toggle() {
    if (!open) {
      const iso = toISO(value);
      setView(iso ? { y: +iso.slice(0, 4), m: +iso.slice(5, 7) - 1 } : { y: 1990, m: 0 });
    }
    setOpen((o) => !o);
  }

  // Dışarı tıklayınca ya da Esc'e basınca kapan
  useEffect(() => {
    if (!open) return;
    const out = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setOpen(false); } }; // pop-up form kapanmasın, sadece takvim
    document.addEventListener('mousedown', out);
    document.addEventListener('keydown', esc, true);
    return () => { document.removeEventListener('mousedown', out); document.removeEventListener('keydown', esc, true); };
  }, [open]);

  const first = (new Date(view.y, view.m, 1).getDay() + 6) % 7; // Pazartesi = 0
  const count = new Date(view.y, view.m + 1, 0).getDate();
  const cells = [...Array(first).fill(0), ...Array.from({ length: count }, (_, i) => i + 1)];
  const sel = toISO(value);
  const years = Array.from({ length: now.getFullYear() - 1900 + 1 }, (_, i) => now.getFullYear() - i);
  const step = (d: number) => setView(({ y, m }) => { const x = new Date(y, m + d, 1); return { y: x.getFullYear(), m: x.getMonth() }; });
  const future = (day: number) => new Date(view.y, view.m, day) > now;

  return (
    <div className="di" ref={box}>
      <input {...rest} type="text" inputMode="numeric" autoComplete="off" placeholder={t.ph} maxLength={10}
        value={value} onChange={(e) => onValue(formatDate(e.target.value))} />
      <button type="button" className="di-btn" aria-label={t.open} aria-expanded={open} onClick={toggle}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>
      </button>
      {open && (
        <div className="di-pop" role="dialog" aria-label={t.open}>
          <div className="di-head">
            <button type="button" className="di-nav" aria-label="‹" onClick={() => step(-1)}>‹</button>
            <select aria-label={t.month} value={view.m} onChange={(e) => setView((v) => ({ ...v, m: +e.target.value }))}>
              {t.months.map((n, i) => <option key={n} value={i}>{n}</option>)}
            </select>
            <select aria-label={t.year} value={view.y} onChange={(e) => setView((v) => ({ ...v, y: +e.target.value }))}>
              {years.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
            <button type="button" className="di-nav" aria-label="›" onClick={() => step(1)}>›</button>
          </div>
          <div className="di-grid">
            {t.days.map((d) => <span key={d} className="di-dow">{d}</span>)}
            {cells.map((day, i) => day === 0 ? <span key={'e' + i} /> : (
              <button key={day} type="button" disabled={future(day)}
                className={sel === `${view.y}-${pad(view.m + 1)}-${pad(day)}` ? 'on' : ''}
                onClick={() => { onValue(`${pad(day)}.${pad(view.m + 1)}.${view.y}`); setOpen(false); }}>{day}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
