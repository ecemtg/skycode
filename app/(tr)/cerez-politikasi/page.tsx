import LegalPage from '@/components/LegalPage';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('cookies', 'tr', PAGES.cookies.tr.title, PAGES.cookies.tr.desc);

export default function Page() {
  return <LegalPage k="cookies" lang="tr" />;
}
