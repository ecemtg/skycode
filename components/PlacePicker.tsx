'use client';

import { useEffect, useRef, useState } from 'react';

// Şehir seçme kutusu: yazarken öneri listesi açılır, seçince kapanır.
// Open-Meteo şehir araması (ücretsiz, anahtarsız): koordinat + saat dilimi verir. Servise sadece yazılan şehir adı gider.
export type Place = { name: string; label: string; lat: number; lon: number; tz: string };
type Hit = { id: number; name: string; admin1?: string; country?: string; latitude: number; longitude: number; timezone: string };

export default function PlacePicker({ id, value, onChange, lang = 'tr', placeholder }: {
  id: string; value: Place | null; onChange: (p: Place | null) => void; lang?: string; placeholder?: string;
}) {
  const [q, setQ] = useState(value?.label ?? '');
  const [hits, setHits] = useState<Place[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [state, setState] = useState<'' | 'busy' | 'none' | 'err'>('');
  const typed = useRef(false);

  // Yazmayı bitirdikten kısa süre sonra ara (her harfte istek atma)
  useEffect(() => {
    if (!typed.current) return;
    const term = q.trim();
    if (term.length < 2) { setHits([]); setOpen(false); setState(''); return; }
    const ctl = new AbortController();
    const timer = setTimeout(async () => {
      setState('busy');
      try {
        const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(term)}&count=6&language=${lang}&format=json`, { signal: ctl.signal });
        const j: { results?: Hit[] } = await r.json();
        const list = (j.results ?? []).map((h) => ({
          name: h.name, lat: h.latitude, lon: h.longitude, tz: h.timezone,
          label: [h.name, h.admin1 !== h.name ? h.admin1 : '', h.country].filter(Boolean).join(', '),
        }));
        setHits(list); setActive(list.length ? 0 : -1); setOpen(true); setState(list.length ? '' : 'none');
      } catch (e) { if ((e as Error).name !== 'AbortError') setState('err'); }
    }, 300);
    return () => { clearTimeout(timer); ctl.abort(); };
  }, [q, lang]);

  function pick(p: Place) {
    typed.current = false;
    onChange(p); setQ(p.label); setHits([]); setOpen(false); setActive(-1); setState('');
  }

  function onKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!open || !hits.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => (a + 1) % hits.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => (a - 1 + hits.length) % hits.length); }
    else if (e.key === 'Enter' && active >= 0) { e.preventDefault(); pick(hits[active]); }
    else if (e.key === 'Escape') { setOpen(false); }
  }

  const listId = id + '-list';
  const tr = lang === 'tr';
  return (
    <div className="pp">
      <input id={id} role="combobox" aria-autocomplete="list" aria-expanded={open} aria-controls={listId}
        aria-activedescendant={open && active >= 0 ? `${id}-o${active}` : undefined}
        autoComplete="off" placeholder={placeholder} value={q}
        onChange={(e) => { typed.current = true; setQ(e.target.value); if (value) onChange(null); }}
        onKeyDown={onKey} onBlur={() => setTimeout(() => setOpen(false), 150)} onFocus={() => hits.length && setOpen(true)} />
      {open && hits.length > 0 && (
        <ul id={listId} role="listbox" className="pp-list">
          {hits.map((h, i) => (
            <li key={h.label + i} id={`${id}-o${i}`} role="option" aria-selected={i === active}
              className={i === active ? 'on' : ''} onMouseEnter={() => setActive(i)} onMouseDown={(e) => { e.preventDefault(); pick(h); }}>
              {h.label}
            </li>
          ))}
        </ul>
      )}
      {state === 'busy' && <p className="hintx">{tr ? 'Aranıyor…' : 'Searching…'}</p>}
      {state === 'none' && <p className="hintx">{tr ? 'Şehir bulunamadı.' : 'No city found.'}</p>}
      {state === 'err' && <p className="hintx">{tr ? 'Şehir aranamadı (bağlantı hatası).' : 'Search failed (connection error).'}</p>}
    </div>
  );
}
