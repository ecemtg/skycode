import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('planets', 'en', PAGES.planets.en.title, PAGES.planets.en.desc);

export default function Page() {
  return <Soon k="planets" lang="en" />;
}
