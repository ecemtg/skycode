import { notFound } from 'next/navigation';
import Signs from '@/components/Signs';
import { signMeta } from '@/lib/seo';
import { SIGNS, findSign } from '@/lib/signs';

// /en/signs/aries ... /en/signs/pisces — the same long page, opened at that sign
type P = { params: Promise<{ sign: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => SIGNS.map((s) => ({ sign: s.slug.en }));

export async function generateMetadata({ params }: P) {
  const s = findSign((await params).sign, 'en');
  return s ? signMeta(s, 'en') : {};
}

export default async function Page({ params }: P) {
  const { sign } = await params;
  if (!findSign(sign, 'en')) notFound();
  return <Signs lang="en" start={sign} />;
}
