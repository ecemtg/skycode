import Chrome from './Chrome';
import Footer from './Footer';
import Sagi from './Sagi';
import type { Lang } from '@/lib/routes';
import '@/app/globals.css';

// Yazı tipleri projenin içinde (@fontsource, OFL lisanslı): derlemede ve ziyarette Google'a istek gitmez.
// Her dosya unicode-range'li; Türkçe karakterler (latin-ext) sadece gerektiğinde yüklenir.
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/jost/300.css';
import '@fontsource/jost/400.css';
import '@fontsource/jost/500.css';
import '@fontsource/ibm-plex-mono/400.css';

// İki dilin kök düzeni aynı; sadece <html lang> değişir
export default function Root({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang}>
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
