import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('consult', 'tr', PAGES.consult.tr.title, PAGES.consult.tr.desc);

export default function Page() {
  return <Soon k="consult" lang="tr" />;
}
