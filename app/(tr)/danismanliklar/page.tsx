import Catalog from '@/components/Catalog';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('consult', 'tr', PAGES.consult.tr.title, PAGES.consult.tr.desc);

export default function Page() {
  return <Catalog lang="tr" />;
}
