import type { Metadata } from 'next';
import AdLandingEngine from '@/components/ads/AdLandingEngine';
import { AD_CAMPAIGNS } from '@/lib/ads/campaignConfigs';

export const metadata: Metadata = {
  title: 'Customer Acquisition & Sales Recovery | Bethelmind Digital Solutions',
  description: 'Stop losing customers because nobody followed up. Capture leads, assign agents, and track quotes. ₦140,000 setup + ₦25,000/month.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.bethelmindanalytics.com/business-solutions/sales-recovery' },
};

export default function AdsSalesRecoveryPage() {
  return <AdLandingEngine spec={AD_CAMPAIGNS['sales-recovery']} />;
}
