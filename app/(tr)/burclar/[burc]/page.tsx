import { notFound } from 'next/navigation';
import Signs from '@/components/Signs';
import { signMeta } from '@/lib/seo';
import { SIGNS, findSign } from '@/lib/signs';

// /burclar/koc ... /burclar/balik — aynı uzun sayfa, o burçtan başlayarak açılır
type P = { params: Promise<{ burc: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => SIGNS.map((s) => ({ burc: s.slug.tr }));

export async function generateMetadata({ params }: P) {
  const s = findSign((await params).burc, 'tr');
  return s ? signMeta(s, 'tr') : {};
}

export default async function Page({ params }: P) {
  const { burc } = await params;
  if (!findSign(burc, 'tr')) notFound();
  return <Signs lang="tr" start={burc} />;
}
