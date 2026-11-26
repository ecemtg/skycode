import Home from '@/components/Home';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = { ...pageMeta('home', 'tr', PAGES.home.tr.title, PAGES.home.tr.desc), title: { absolute: PAGES.home.tr.title } };

export default function Page() {
  return <Home lang="tr" />;
}
