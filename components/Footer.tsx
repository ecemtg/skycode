import Link from 'next/link';
import { I18N } from '@/lib/content';
import { href, type Lang, type RouteKey } from '@/lib/routes';
import { PAGES, UI } from '@/lib/ui';

// Sayfa sonu: danışmanlıklar, site sayfaları ve yasal sayfalar (KVKK, gizlilik, çerez)
export default function Footer({ lang }: { lang: Lang }) {
  const t = I18N[lang], u = UI[lang];
  const col = (keys: RouteKey[], label?: (k: RouteKey) => string) => (
    <ul>{keys.map(k => <li key={k}><Link href={href(k, lang)}>{label ? label(k) : PAGES[k][lang].title}</Link></li>)}</ul>
  );
  const navLabel: Partial<Record<RouteKey, string>> = { chart: t.navChart, signs: t.navSigns, planets: t.navPlanets, node: t.navNode, blog: t.navBlog, contact: t.navContact };
  return (
    <footer className="site-foot">
      <div className="in">
        <div className="brandcol">
          <Link className="app" href={href('home', lang)}>SKYCODE</Link>
          <p className="tagline">{u.footTag}</p>
        </div>
        <div><h4>{u.footConsult}</h4>{col(['birth', 'solar', 'synastry', 'horary'])}</div>
        <div><h4>{u.footSite}</h4>{col(['chart', 'signs', 'planets', 'node', 'blog', 'contact'], k => navLabel[k]!)}</div>
        <div><h4>{u.footLegal}</h4>{col(['kvkk', 'privacy', 'cookies'])}</div>
      </div>
      <div className="bottom">
        © {new Date().getFullYear()} SKYCODE · {u.rights}
        {/* Görsel kaynakları: CC BY 4.0 lisansı atıf istiyor */}
        <p className="credits">{t.note2}</p>
      </div>
    </footer>
  );
}
