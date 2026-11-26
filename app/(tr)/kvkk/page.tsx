import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('kvkk', 'tr', PAGES.kvkk.tr.title, PAGES.kvkk.tr.desc);

export default function Page() {
  return <Soon k="kvkk" lang="tr" />;
}
