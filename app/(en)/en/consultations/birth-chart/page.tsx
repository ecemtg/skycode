import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('birth', 'en', PAGES.birth.en.title, PAGES.birth.en.desc);

export default function Page() {
  return <Soon k="birth" lang="en" />;
}
