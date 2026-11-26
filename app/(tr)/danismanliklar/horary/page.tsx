import ConsultPage from '@/components/ConsultPage';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('horary', 'tr', PAGES.horary.tr.title, PAGES.horary.tr.desc);

export default function Page() {
  return <ConsultPage k="horary" lang="tr" />;
}