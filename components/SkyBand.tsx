'use client';
import { useEffect, useState } from 'react';
import { SIGNS } from '@/lib/content';
import { SEASON_TEXT, SIGN_SYM, mottoFor } from '@/lib/motto';
import type { Lang } from '@/lib/routes';

type S = { sun: number; until: Date; moon: number };

// Doğum haritası kutusunun üstündeki şerit: Güneş'in mevsimi (bir ay) + bugün Ay'ın burcu ve günün mottosu.
// Tarayıcıda gerçek gökyüzünden hesaplanır; Güneş burç değiştirince yazı kendiliğinden değişir.
export default function SkyBand({ lang }: { lang: Lang }) {
  const t = SEASON_TEXT[lang];
  const [s, setS] = useState<S | null>(null);

  useEffect(() => {
    const id = setTimeout(async () => {
      try {
        const A = await import('astronomy-engine'), now = new Date(), at = A.MakeTime(now);
        const sl = A.SunPosition(at).elon, sun = Math.floor(sl / 30);
        const ing = A.SearchSunLongitude(((sun + 1) * 30) % 360, at, 40);
        const moon = Math.floor((((A.EclipticGeoMoon(at).lon % 360) + 360) % 360) / 30);
        if (ing) setS({ sun, until: ing.date, moon });
      } catch { /* şerit görünmez, sayfa etkilenmez */ }
    }, 800);
    return () => clearTimeout(id);
  }, []);

  if (!s) return <div className="skyband ph" aria-hidden="true" />;
  // bitiş günü Türkiye saatiyle
  const u = new Date(+s.until + 3 * 36e5), sunName = SIGNS[lang][s.sun];
  return (
    <section className="skyband" aria-label={lang === 'en' ? 'Season and motto of the day' : 'Mevsim ve günün mottosu'}>
      <p className="sb-row">
        <span className="sym" aria-hidden="true">{SIGN_SYM[s.sun]}&#xFE0E;</span>
        <span className="sb-main"><span className="lbl">{t.season(sunName)}</span> <b>{t.hb(s.sun)}</b></span>
        <span className="sb-side">{t.until(u.getUTCDate(), u.getUTCMonth())}</span>
      </p>
      <p className="sb-row">
        <span className="sym" aria-hidden="true">☽&#xFE0E;</span>
        <span className="sb-main"><span className="lbl">{t.moon(s.moon, SIGNS[lang][s.moon])}</span> <q>{mottoFor(lang, s.moon, Date.now())}</q></span>
      </p>
    </section>
  );
}
