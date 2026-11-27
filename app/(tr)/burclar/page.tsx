import Signs from '@/components/Signs';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('signs', 'tr', PAGES.signs.tr.title, PAGES.signs.tr.desc);

export default function Page() {
  return <Signs lang="tr" />;
}
