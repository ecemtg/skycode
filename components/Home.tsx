import Show from './show/Show';
import Consultations from './Consultations';
import ChartCta from './ChartCta';
import SkyBand from './SkyBand';
import SkyEvents from './SkyEvents';
import VocCalendar from './VocCalendar';
import BeautyCalendar from './BeautyCalendar';
import type { Lang } from '@/lib/routes';

// Ana sayfa: açılış gösterisi → ücretsiz harita daveti → danışmanlıklar → yaklaşan gökyüzü olayları → Ay boşlukta takvimi → güzellik takvimi
export default function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <h1 className="skip">SKYCODE</h1>
      <Show lang={lang} />
      <section className="below" id="danismanlik">
        <div className="wrap">
          <SkyBand lang={lang} />
          <ChartCta lang={lang} />
          <Consultations lang={lang} />
          <SkyEvents lang={lang} />
          <VocCalendar lang={lang} />
          <BeautyCalendar lang={lang} />
        </div>
      </section>
    </>
  );
}
