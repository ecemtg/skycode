import Show from './show/Show';
import Consultations from './Consultations';
import ChartCta from './ChartCta';
import SkyEvents from './SkyEvents';
import type { Lang } from '@/lib/routes';

// Ana sayfa: açılış gösterisi → ücretsiz harita daveti → danışmanlıklar → yaklaşan gökyüzü olayları
export default function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <h1 className="skip">SKYCODE</h1>
      <Show lang={lang} />
      <section className="below" id="danismanlik">
        <div className="wrap">
          <ChartCta lang={lang} />
          <Consultations lang={lang} />
          <SkyEvents lang={lang} />
        </div>
      </section>
    </>
  );
}
