import LegalPage from '@/components/LegalPage';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('privacy', 'en', PAGES.privacy.en.title, PAGES.privacy.en.desc);

export default function Page() {
  return <LegalPage k="privacy" lang="en" />;
}
