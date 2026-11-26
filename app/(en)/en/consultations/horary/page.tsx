import ConsultPage from '@/components/ConsultPage';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('horary', 'en', PAGES.horary.en.title, PAGES.horary.en.desc);

export default function Page() {
  return <ConsultPage k="horary" lang="en" />;
}