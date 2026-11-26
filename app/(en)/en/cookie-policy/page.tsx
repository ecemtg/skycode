import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('cookies', 'en', PAGES.cookies.en.title, PAGES.cookies.en.desc);

export default function Page() {
  return <Soon k="cookies" lang="en" />;
}
