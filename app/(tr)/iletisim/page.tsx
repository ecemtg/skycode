import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('contact', 'tr', PAGES.contact.tr.title, PAGES.contact.tr.desc);

export default function Page() {
  return <Soon k="contact" lang="tr" />;
}
