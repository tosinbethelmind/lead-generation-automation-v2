import type { Metadata } from 'next';
import AdLandingEngine from '@/components/ads/AdLandingEngine';
import { AD_CAMPAIGNS } from '@/lib/ads/campaignConfigs';

export const metadata: Metadata = {
  title: 'Business Inventory & Operations Control | Bethelmind Digital Solutions',
  description: 'Stop losing money through poor stock control. Track purchases, sales, transfers & gross profit. ₦220,000 setup + ₦35,000/month.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.bethelmindanalytics.com/business-solutions/operations-inventory' },
};

export default function AdsInventoryControlPage() {
  return <AdLandingEngine spec={AD_CAMPAIGNS['inventory-control']} />;
}
