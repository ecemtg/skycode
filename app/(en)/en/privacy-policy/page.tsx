import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('privacy', 'en', PAGES.privacy.en.title, PAGES.privacy.en.desc);

export default function Page() {
  return <Soon k="privacy" lang="en" />;
}
