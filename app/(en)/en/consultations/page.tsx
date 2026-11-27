import Catalog from '@/components/Catalog';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('consult', 'en', PAGES.consult.en.title, PAGES.consult.en.desc);

export default function Page() {
  return <Catalog lang="en" />;
}
