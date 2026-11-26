import ConsultPage from '@/components/ConsultPage';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('synastry', 'tr', PAGES.synastry.tr.title, PAGES.synastry.tr.desc);

export default function Page() {
  return <ConsultPage k="synastry" lang="tr" />;
}