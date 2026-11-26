import Show from './show/Show';
import Consultations from './Consultations';
import SkyEvents from './SkyEvents';
import { I18N } from '@/lib/content';
import type { Lang } from '@/lib/routes';

// Ana sayfa: açılış gösterisi → danışmanlıklar → yaklaşan gökyüzü olayları
export default function Home({ lang }: { lang: Lang }) {
  const t = I18N[lang];
  return (
    <>
      <h1 className="skip">SKYCODE</h1>
      <Show lang={lang} />
      <section className="below" id="danismanlik">
        <div className="wrap">
          <Consultations lang={lang} />
          <SkyEvents lang={lang} />
          <p className="note"><span>{t.note1}</span><br /><span>{t.note2}</span></p>
        </div>
      </section>
    </>
  );
}
