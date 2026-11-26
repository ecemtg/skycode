import Link from 'next/link';
import OrderForm from './OrderForm';
import { CONSULTS, type ConsultKey } from '@/lib/consult';
import { href, type Lang } from '@/lib/routes';
import { PAGES } from '@/lib/ui';

// Danışmanlık "nedir" sayfası: başlık + iki paragraf + "Danışmanlık Al" (pop-up form / WhatsApp)
export default function ConsultPage({ k, lang }: { k: ConsultKey; lang: Lang }) {
  const c = CONSULTS[k]!;
  const t = c.text[lang];
  return (
    <article className="cpage">
      <nav className="crumb" aria-label="breadcrumb">
        <Link href={href('home', lang)}>SKYCODE</Link> / <Link href={href('consult', lang)}>{PAGES.consult[lang].title}</Link>
      </nav>
      <h1>{t.title}</h1>
      {t.paras.map((p, i) => <p key={i}>{p}</p>)}
      <OrderForm c={c} lang={lang} title={PAGES[k][lang].title} />
    </article>
  );
}
