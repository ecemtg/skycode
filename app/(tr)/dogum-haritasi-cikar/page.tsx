import BirthChartTool from '@/components/BirthChartTool';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('chart', 'tr', PAGES.chart.tr.title, PAGES.chart.tr.desc);

export default function Page() {
  return <BirthChartTool lang="tr" />;
}
