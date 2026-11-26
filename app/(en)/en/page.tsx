import Home from '@/components/Home';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = { ...pageMeta('home', 'en', PAGES.home.en.title, PAGES.home.en.desc), title: { absolute: PAGES.home.en.title } };

export default function Page() {
  return <Home lang="en" />;
}
