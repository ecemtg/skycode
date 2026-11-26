import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('blog', 'en', PAGES.blog.en.title, PAGES.blog.en.desc);

export default function Page() {
  return <Soon k="blog" lang="en" />;
}
