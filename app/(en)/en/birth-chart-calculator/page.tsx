import BirthChartTool from '@/components/BirthChartTool';
import { pageMeta } from '@/lib/seo';
import { PAGES } from '@/lib/ui';

export const metadata = pageMeta('chart', 'en', PAGES.chart.en.title, PAGES.chart.en.desc);

export default function Page() {
  return <BirthChartTool lang="en" />;
}
