import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('horary', 'en', PAGES.horary.en.title, PAGES.horary.en.desc);

export default function Page() {
  return <Soon k="horary" lang="en" />;
}
