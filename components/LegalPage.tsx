import Link from 'next/link';
import { LEGAL, UPDATED, type LegalKey } from '@/lib/legal';
import { href, type Lang } from '@/lib/routes';
import { PAGES } from '@/lib/ui';

// KVKK / Gizlilik / Çerez sayfaları: metinler lib/legal.ts'te
const KEYS: LegalKey[] = ['kvkk', 'privacy', 'cookies'];

export default function LegalPage({ k, lang }: { k: LegalKey; lang: Lang }) {
  const d = LEGAL[k][lang];
  return (
    <article className="cpage legal">
      <nav className="crumb" aria-label="breadcrumb">
        <Link href={href('home', lang)}>SKYCODE</Link> / {PAGES[k][lang].title}
      </nav>
      <h1>{PAGES[k][lang].title}</h1>
      <p>{d.intro}</p>
      {d.sections.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.list && <ul>{s.list.map((x) => <li key={x}>{x}</li>)}</ul>}
          {s.p?.map((x) => <p key={x}>{x}</p>)}
        </section>
      ))}
      <footer className="legal-foot">
        <p>{lang === 'tr' ? 'Son güncelleme' : 'Last updated'}: {UPDATED[lang]}</p>
        <p>{KEYS.filter((x) => x !== k).map((x, i) => <span key={x}>{i > 0 && ' · '}<Link href={href(x, lang)}>{PAGES[x][lang].title}</Link></span>)}</p>
      </footer>
    </article>
  );
}
