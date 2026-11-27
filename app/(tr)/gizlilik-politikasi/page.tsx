import LegalPage from '@/components/LegalPage';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('privacy', 'tr', PAGES.privacy.tr.title, PAGES.privacy.tr.desc);

export default function Page() {
  return <LegalPage k="privacy" lang="tr" />;
}
