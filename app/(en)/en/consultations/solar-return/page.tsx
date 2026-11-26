import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('solar', 'en', PAGES.solar.en.title, PAGES.solar.en.desc);

export default function Page() {
  return <Soon k="solar" lang="en" />;
}
