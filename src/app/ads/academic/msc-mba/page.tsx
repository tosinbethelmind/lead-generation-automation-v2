import type { Metadata } from 'next';
import AdLandingEngine from '@/components/ads/AdLandingEngine';
import { AD_CAMPAIGNS } from '@/lib/ads/campaignConfigs';

export const metadata: Metadata = {
  title: 'MSc & MBA Research Methodology Consultation | Bethelmind Analytics',
  description: 'Expert MSc & MBA research methodology guidance, alignment matrices, and supervisor revision support. Starting from ₦75,000.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.bethelmindanalytics.com/academic-research/msc-mba-dissertation' },
};

export default function AdsMscMbaPage() {
  return <AdLandingEngine spec={AD_CAMPAIGNS['msc-mba']} />;
}
