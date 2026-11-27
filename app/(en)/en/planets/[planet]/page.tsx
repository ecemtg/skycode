import { notFound } from 'next/navigation';
import Planets from '@/components/Planets';
import { planetMeta } from '@/lib/seo';
import { PLANETS, findPlanet } from '@/lib/planets';

// /en/planets/sun ... /en/planets/pluto — the same long page, opened at that planet
type P = { params: Promise<{ planet: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PLANETS.map((p) => ({ planet: p.slug.en }));

export async function generateMetadata({ params }: P) {
  const p = findPlanet((await params).planet, 'en');
  return p ? planetMeta(p, 'en') : {};
}

export default async function Page({ params }: P) {
  const { planet } = await params;
  if (!findPlanet(planet, 'en')) notFound();
  return <Planets lang="en" start={planet} />;
}
