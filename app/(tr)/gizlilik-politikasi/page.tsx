import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('privacy', 'tr', PAGES.privacy.tr.title, PAGES.privacy.tr.desc);

export default function Page() {
  return <Soon k="privacy" lang="tr" />;
}
