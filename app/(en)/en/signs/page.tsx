import Signs from '@/components/Signs';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('signs', 'en', PAGES.signs.en.title, PAGES.signs.en.desc);

export default function Page() {
  return <Signs lang="en" />;
}
