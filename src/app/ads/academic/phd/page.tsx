import type { Metadata } from 'next';
import AdLandingEngine from '@/components/ads/AdLandingEngine';
import { AD_CAMPAIGNS } from '@/lib/ads/campaignConfigs';

export const metadata: Metadata = {
  title: 'PhD Research Methodology Consultation | Bethelmind Analytics',
  description: 'Strengthen your PhD research design, conceptual framework, sampling & analytical modelling. Starting from ₦150,000.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.bethelmindanalytics.com/academic-research/phd-methodology' },
};

export default function AdsPhdPage() {
  return <AdLandingEngine spec={AD_CAMPAIGNS['phd']} />;
}
