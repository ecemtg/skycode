import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('synastry', 'tr', PAGES.synastry.tr.title, PAGES.synastry.tr.desc);

export default function Page() {
  return <Soon k="synastry" lang="tr" />;
}
