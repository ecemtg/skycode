import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('signs', 'tr', PAGES.signs.tr.title, PAGES.signs.tr.desc);

export default function Page() {
  return <Soon k="signs" lang="tr" />;
}
