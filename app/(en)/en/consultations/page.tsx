import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('consult', 'en', PAGES.consult.en.title, PAGES.consult.en.desc);

export default function Page() {
  return <Soon k="consult" lang="en" />;
}
