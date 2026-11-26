'use client';
import { useEffect, useRef } from 'react';
import { I18N } from '@/lib/content';
import type { Lang } from '@/lib/routes';

// Açılış gösterisi: çerçeve, ikonlar ve gezegen şeridi React'te; 3B sahne ve zaman çizelgesi engine.js'te
export default function Show({ lang }: { lang: Lang }) {
  const root = useRef<HTMLElement>(null);
  const t = I18N[lang];

  useEffect(() => {
    let show: { destroy(): void } | null = null, cancelled = false;
    // motor (three.js + dokular) sayfa metinleri göründükten sonra yüklenir
    import('./engine').then(({ startShow }) => {
      if (!cancelled && root.current) show = startShow(root.current, lang);
    });
    return () => { cancelled = true; show?.destroy(); };
  }, [lang]);

  return (
    <section id="hero" ref={root} aria-label={t.heroLabel}>
      <div id="stage" tabIndex={0} aria-label={t.stageLabel}>
        <canvas id="space" aria-hidden="true" />
        <canvas id="fx" aria-hidden="true" />
        <div id="planetUI" />
        <div className="veil" id="veil" />
        <div className="hint" id="hint">{t.hint}</div>
        <div className="ctrl" data-ctrl="">
          <button type="button" className="ibtn" id="mute" aria-pressed="false" aria-label={t.mute}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path className="spk" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" /><path className="on" d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" /><path className="off" d="M16 9.5l5 5M21 9.5l-5 5" /></svg>
          </button>
          <button type="button" className="ibtn" id="play" aria-label={t.play}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path className="pl" d="M8 5.5v13l10.5-6.5z" /><path className="pa" d="M7.5 5.5h3v13h-3zM13.5 5.5h3v13h-3z" /></svg>
          </button>
        </div>
        <div className="loading" id="loading">{t.loading}</div>
      </div>
      <nav className="pnav" id="pnav" data-ctrl="" aria-label={t.pnavLabel} />
    </section>
  );
}
