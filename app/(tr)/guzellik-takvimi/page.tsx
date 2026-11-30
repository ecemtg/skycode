import BeautyPage from '@/components/BeautyPage';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('beauty', 'tr', PAGES.beauty.tr.title, PAGES.beauty.tr.desc);

export default function Page() {
  return <BeautyPage lang="tr" />;
}
