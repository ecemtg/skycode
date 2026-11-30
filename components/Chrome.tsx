'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { I18N } from '@/lib/content';
import { counterpart, href, type Lang } from '@/lib/routes';

// Sitenin iskeleti: banner (menü düğmesi · SKYCODE · dil), solda açılır menü sütunu, içerik
export default function Chrome({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = I18N[lang];
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const narrow = () => matchMedia('(max-width:860px)').matches;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && open) { setOpen(false); btn.current?.focus(); } };
    // dar ekranda menü içeriğin üstünde açıldığı için dışarı tıklayınca kapanır
    const onDown = (e: PointerEvent) => {
      const el = e.target as Element;
      if (open && narrow() && !el.closest('#side, .banner')) setOpen(false);
    };
    addEventListener('keydown', onKey); addEventListener('pointerdown', onDown);
    return () => { removeEventListener('keydown', onKey); removeEventListener('pointerdown', onDown); };
  }, [open]);

  const nav: [Parameters<typeof href>[0], string][] = [
    ['consult', t.navConsult], ['chart', t.navChart], ['signs', t.navSigns], ['planets', t.navPlanets],
    ['voc', t.navVoc], ['beauty', t.navBeauty], ['node', t.navNode], ['blog', t.navBlog], ['contact', t.navContact],
  ];

  return (
    <>
      <a className="skip" href="#main">{lang === 'tr' ? 'İçeriğe geç' : 'Skip to content'}</a>
      <header className="banner" data-ctrl="">
        <button ref={btn} type="button" className="burger" aria-expanded={open} aria-controls="side"
          aria-label={open ? t.menuClose : t.menuOpen} onClick={() => setOpen(o => !o)}><span /></button>
        <Link className="app" href={href('home', lang)}>SKYCODE</Link>
        <div className="lang" role="group" aria-label={t.langGroup}>
          <Link href={counterpart(pathname, 'tr')} aria-current={lang === 'tr' ? 'true' : undefined} hrefLang="tr" lang="tr">TR</Link>
          <Link href={counterpart(pathname, 'en')} aria-current={lang === 'en' ? 'true' : undefined} hrefLang="en" lang="en">EN</Link>
        </div>
      </header>
      <div className={'shell' + (open ? ' menu-open' : '')}>
        <main id="main">{children}</main>
        <aside className="side" id="side" inert={!open} data-ctrl="">
          <div className="side-in">
            <nav aria-label={t.navLabel}>
              {nav.map(([k, label]) => (
                <Link key={k} href={href(k, lang)} aria-current={pathname === href(k, lang) || pathname.startsWith(href(k, lang) + '/') ? 'page' : undefined}
                  onClick={() => { if (narrow()) setOpen(false); }}>{label}</Link>
              ))}
            </nav>
          </div>
        </aside>
      </div>
    </>
  );
}
