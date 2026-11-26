import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('node', 'en', PAGES.node.en.title, PAGES.node.en.desc);

export default function Page() {
  return <Soon k="node" lang="en" />;
}
