import Planets from '@/components/Planets';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('planets', 'tr', PAGES.planets.tr.title, PAGES.planets.tr.desc);

export default function Page() {
  return <Planets lang="tr" />;
}
