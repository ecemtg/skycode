import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('cookies', 'tr', PAGES.cookies.tr.title, PAGES.cookies.tr.desc);

export default function Page() {
  return <Soon k="cookies" lang="tr" />;
}
