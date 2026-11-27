import Planets from '@/components/Planets';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('planets', 'en', PAGES.planets.en.title, PAGES.planets.en.desc);

export default function Page() {
  return <Planets lang="en" />;
}
