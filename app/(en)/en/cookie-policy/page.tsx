import LegalPage from '@/components/LegalPage';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('cookies', 'en', PAGES.cookies.en.title, PAGES.cookies.en.desc);

export default function Page() {
  return <LegalPage k="cookies" lang="en" />;
}
