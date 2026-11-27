'use client';

import { useMemo } from 'react';
import type { Lang } from '@/lib/routes';
import { ELEMENTS, LABELS, MODALITIES, SIGNS, signPath, signTitle } from '@/lib/signs';
import ScrollEntries, { type Entry } from './ScrollEntries';

// Burçlar sayfası: 12 burç alt alta (Koç → Balık). Kaydırma ve adres değişimi ScrollEntries'te.
export default function Signs({ lang, start }: { lang: Lang; start?: string }) {
  const L = LABELS[lang];
  const entries = useMemo<Entry[]>(() => SIGNS.map((s, i) => ({
    id: s.slug[lang], path: signPath(s, lang), tab: signTitle(i, lang), sym: s.sym,
    name: s[lang].name, sub: s[lang].dates,
    facts: [[L.element, ELEMENTS[s.element][lang]], [L.modality, MODALITIES[s.modality][lang]], [L.ruler, s[lang].ruler]],
    body: s[lang].body,
  })), [lang, L]);
  return <ScrollEntries lang={lang} page="signs" entries={entries} start={start} jumpLabel={L.jump} />;
}
