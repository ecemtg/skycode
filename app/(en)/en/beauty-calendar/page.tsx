import BeautyPage from '@/components/BeautyPage';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('beauty', 'en', PAGES.beauty.en.title, PAGES.beauty.en.desc);

export default function Page() {
  return <BeautyPage lang="en" />;
}
