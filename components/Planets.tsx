'use client';

import { useMemo } from 'react';
import type { Lang } from '@/lib/routes';
import { GROUPS, P_LABELS, PLANETS, planetPath } from '@/lib/planets';
import ScrollEntries, { type Entry } from './ScrollEntries';

// Gezegenler sayfası: 10 gezegen alt alta (Güneş → Plüton). Kaydırma ve adres değişimi ScrollEntries'te.
export default function Planets({ lang, start }: { lang: Lang; start?: string }) {
  const L = P_LABELS[lang];
  const entries = useMemo<Entry[]>(() => PLANETS.map((p) => {
    const t = p[lang];
    return {
      id: p.slug[lang], path: planetPath(p, lang), tab: t.name, sym: p.sym, name: t.name, sub: GROUPS[p.group][lang],
      facts: [[L.rules, t.rules], [L.exalt, t.exalt]],
      body: t.body,
    };
  }), [lang, L]);
  return <ScrollEntries lang={lang} page="planets" entries={entries} start={start} jumpLabel={L.jump} />;
}
