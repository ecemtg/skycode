import VocPage from '@/components/VocPage';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('voc', 'tr', PAGES.voc.tr.title, PAGES.voc.tr.desc);

export default function Page() {
  return <VocPage lang="tr" />;
}
