import ConsultPage from '@/components/ConsultPage';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('birth', 'tr', PAGES.birth.tr.title, PAGES.birth.tr.desc);

export default function Page() {
  return <ConsultPage k="birth" lang="tr" />;
}