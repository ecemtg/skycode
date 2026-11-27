import ContactForm from '@/components/ContactForm';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('contact', 'tr', PAGES.contact.tr.title, PAGES.contact.tr.desc);

export default function Page() {
  return <ContactForm lang="tr" />;
}
