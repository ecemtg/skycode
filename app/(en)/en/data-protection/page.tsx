import LegalPage from '@/components/LegalPage';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('kvkk', 'en', PAGES.kvkk.en.title, PAGES.kvkk.en.desc);

export default function Page() {
  return <LegalPage k="kvkk" lang="en" />;
}
