import Link from 'next/link';
import { I18N } from '@/lib/content';
import { href, type Lang, type RouteKey } from '@/lib/routes';

// Ana sayfadaki 4 danışmanlık kartı; her biri kendi "nedir" sayfasına gider, form oradan açılır
const ICONS: Record<string, React.ReactNode> = {
  birth: <><circle cx="32" cy="32" r="29" /><circle cx="32" cy="32" r="19" /><path d="M32 3v10M32 51v10M3 32h10M51 32h10M11.5 11.5l7 7M45.5 45.5l7 7M52.5 11.5l-7 7M18.5 45.5l-7 7" /><circle className="dot" cx="40" cy="22" r="2" /><circle className="dot" cx="24" cy="40" r="2" /><circle className="dot" cx="42" cy="38" r="1.5" /></>,
  solar: <><circle cx="32" cy="32" r="29" /><circle cx="32" cy="32" r="8" /><path d="M32 3v8M32 53v8M3 32h8M53 32h8M14 14l5 5M45 45l5 5M50 14l-5 5M19 45l-5 5" /><path d="M32 18a14 14 0 1 1-13.4 10" /><path d="M17 24l1.6 4.2 4.4-.8" /></>,
  synastry: <><circle cx="24" cy="32" r="20" /><circle cx="40" cy="32" r="20" /><circle className="dot" cx="18" cy="26" r="2" /><circle className="dot" cx="46" cy="38" r="2" /><circle className="dot" cx="32" cy="32" r="2.5" /></>,
  horary: <><circle cx="32" cy="32" r="29" /><path d="M32 3v8M32 53v8M3 32h8M53 32h8" /><path d="M25 25a7 7 0 1 1 9.5 6.5c-1.8.8-2.5 2-2.5 3.8V38" /><circle className="dot" cx="32" cy="44" r="2" /></>,
};
const CARDS: [RouteKey, 'k1' | 'k2' | 'k3' | 'k4'][] = [['birth', 'k1'], ['solar', 'k2'], ['synastry', 'k3'], ['horary', 'k4']];

export default function Consultations({ lang }: { lang: Lang }) {
  const t = I18N[lang] as unknown as Record<string, string>;
  return (
    <>
      <div className="sec-head"><div><h2>{t.consTitle}</h2><p>{t.consLead}</p></div></div>
      <div className="cons">
        {CARDS.map(([key, k]) => (
          <Link key={key} className="con" href={href(key, lang)}>
            <svg viewBox="0 0 64 64" aria-hidden="true">{ICONS[key]}</svg>
            <h3>{t[k + 't']}</h3>
            <p>{t[k + 'd']}</p>
            <span className="go">{t.consGo}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
