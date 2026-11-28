import type { Metadata } from 'next';
import AdLandingEngine from '@/components/ads/AdLandingEngine';
import { AD_CAMPAIGNS } from '@/lib/ads/campaignConfigs';

export const metadata: Metadata = {
  title: 'SPSS, STATA & NVivo Statistical Analysis Support | Bethelmind Analytics',
  description: 'Professional SPSS, STATA, R & NVivo statistical analysis with APA tables and Chapter 4 interpretation. Starting from ₦45,000.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.bethelmindanalytics.com/academic-research/statistical-analysis' },
};

export default function AdsStatisticalAnalysisPage() {
  return <AdLandingEngine spec={AD_CAMPAIGNS['statistical-analysis']} />;
}
