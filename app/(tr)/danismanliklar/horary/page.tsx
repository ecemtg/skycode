import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('horary', 'tr', PAGES.horary.tr.title, PAGES.horary.tr.desc);

export default function Page() {
  return <Soon k="horary" lang="tr" />;
}
