import ConsultPage from '@/components/ConsultPage';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('birth', 'en', PAGES.birth.en.title, PAGES.birth.en.desc);

export default function Page() {
  return <ConsultPage k="birth" lang="en" />;
}