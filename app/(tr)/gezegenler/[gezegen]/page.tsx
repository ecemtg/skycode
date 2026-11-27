import { notFound } from 'next/navigation';
import Planets from '@/components/Planets';
import { planetMeta } from '@/lib/seo';
import { PLANETS, findPlanet } from '@/lib/planets';

// /gezegenler/gunes ... /gezegenler/pluton — aynı uzun sayfa, o gezegenden başlayarak açılır
type P = { params: Promise<{ gezegen: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PLANETS.map((p) => ({ gezegen: p.slug.tr }));

export async function generateMetadata({ params }: P) {
  const p = findPlanet((await params).gezegen, 'tr');
  return p ? planetMeta(p, 'tr') : {};
}

export default async function Page({ params }: P) {
  const { gezegen } = await params;
  if (!findPlanet(gezegen, 'tr')) notFound();
  return <Planets lang="tr" start={gezegen} />;
}
