import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('node', 'tr', PAGES.node.tr.title, PAGES.node.tr.desc);

export default function Page() {
  return <Soon k="node" lang="tr" />;
}
