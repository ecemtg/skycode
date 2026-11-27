import Link from 'next/link';
import { I18N } from '@/lib/content';
import { href, type Lang } from '@/lib/routes';

// Ana sayfada gösterinin altında: ücretsiz doğum haritası daveti
export default function ChartCta({ lang }: { lang: Lang }) {
  const t = I18N[lang] as unknown as Record<string, string>;
  return (
    <section className="chart-cta">
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="29" /><circle cx="32" cy="32" r="21" /><circle cx="32" cy="32" r="9" />
        <path d="M3 32h58M32 3v58M11.5 11.5l41 41M52.5 11.5l-41 41" />
        <circle className="dot" cx="44" cy="20" r="2.2" /><circle className="dot" cx="18" cy="38" r="2" /><circle className="dot" cx="40" cy="47" r="1.6" />
      </svg>
      <div>
        <h2>{t.chartCtaTitle}</h2>
        <p>{t.chartCtaText}</p>
      </div>
      <Link className="cta" href={href('chart', lang)}>{t.chartCtaBtn}</Link>
    </section>
  );
}
