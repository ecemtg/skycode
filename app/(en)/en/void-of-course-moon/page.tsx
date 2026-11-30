import VocPage from '@/components/VocPage';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('voc', 'en', PAGES.voc.en.title, PAGES.voc.en.desc);

export default function Page() {
  return <VocPage lang="en" />;
}
