import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('solar', 'tr', PAGES.solar.tr.title, PAGES.solar.tr.desc);

export default function Page() {
  return <Soon k="solar" lang="tr" />;
}
