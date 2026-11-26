import type { Metadata } from 'next';
import Root from '@/components/Root';
import { SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'SKYCODE', template: '%s · SKYCODE' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Root lang="en">{children}</Root>;
}
