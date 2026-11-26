import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('signs', 'en', PAGES.signs.en.title, PAGES.signs.en.desc);

export default function Page() {
  return <Soon k="signs" lang="en" />;
}
