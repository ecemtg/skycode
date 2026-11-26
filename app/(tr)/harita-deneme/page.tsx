import ChartTest from '@/components/ChartTest';

// Gizli deneme sayfası: menüde ve site haritasında yok, arama motorlarına kapalı
export const metadata = { title: 'Harita Deneme', robots: { index: false, follow: false } };

export default function Page() {
  return <ChartTest />;
}
