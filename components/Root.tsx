import { Cormorant_Garamond, IBM_Plex_Mono, Jost } from 'next/font/google';
import Chrome from './Chrome';
import Footer from './Footer';
import Sagi from './Sagi';
import type { Lang } from '@/lib/routes';
import '@/app/globals.css';

// Yazı tipleri siteyle birlikte sunulur (Google'a istek gitmez); Türkçe karakterler için latin-ext
const display = Cormorant_Garamond({ subsets: ['latin', 'latin-ext'], weight: ['400', '500'], style: ['normal', 'italic'], variable: '--font-display', display: 'swap' });
const body = Jost({ subsets: ['latin', 'latin-ext'], weight: ['300', '400', '500'], variable: '--font-body', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin', 'latin-ext'], weight: ['400'], variable: '--font-mono', display: 'swap' });

// İki dilin kök düzeni aynı; sadece <html lang> değişir
export default function Root({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <Chrome lang={lang}>
          {children}
          <Footer lang={lang} />
        </Chrome>
        <Sagi lang={lang} />
      </body>
    </html>
  );
}
