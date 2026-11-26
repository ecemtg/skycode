import Link from 'next/link';
import { href, type Lang, type RouteKey } from '@/lib/routes';
import { PAGES, UI } from '@/lib/ui';

// Henüz içeriği yazılmamış sayfalar: adres, başlık ve SEO hazır, içerik sonra
export default function Soon({ k, lang }: { k: RouteKey; lang: Lang }) {
  const p = PAGES[k][lang];
  return (
    <section className="soon">
      <h1>{p.title}</h1>
      <p>{p.desc}</p>
      <p>{UI[lang].soon}</p>
      <Link href={href('home', lang)}>← {UI[lang].back}</Link>
    </section>
  );
}
