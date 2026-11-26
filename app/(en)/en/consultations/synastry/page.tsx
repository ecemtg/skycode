import ConsultPage from '@/components/ConsultPage';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('synastry', 'en', PAGES.synastry.en.title, PAGES.synastry.en.desc);

export default function Page() {
  return <ConsultPage k="synastry" lang="en" />;
}