import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('kvkk', 'en', PAGES.kvkk.en.title, PAGES.kvkk.en.desc);

export default function Page() {
  return <Soon k="kvkk" lang="en" />;
}
