import ContactForm from '@/components/ContactForm';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('contact', 'en', PAGES.contact.en.title, PAGES.contact.en.desc);

export default function Page() {
  return <ContactForm lang="en" />;
}
