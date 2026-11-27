import LegalPage from '@/components/LegalPage';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('kvkk', 'tr', PAGES.kvkk.tr.title, PAGES.kvkk.tr.desc);

export default function Page() {
  return <LegalPage k="kvkk" lang="tr" />;
}
