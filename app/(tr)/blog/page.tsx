import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('blog', 'tr', PAGES.blog.tr.title, PAGES.blog.tr.desc);

export default function Page() {
  return <Soon k="blog" lang="tr" />;
}
