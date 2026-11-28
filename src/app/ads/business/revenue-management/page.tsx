import type { Metadata } from 'next';
import AdLandingEngine from '@/components/ads/AdLandingEngine';
import { AD_CAMPAIGNS } from '@/lib/ads/campaignConfigs';

export const metadata: Metadata = {
  title: 'SME Revenue & Payment Management | Bethelmind Digital Solutions',
  description: 'Know who has paid, who owes you, and what your business collected daily. ₦150,000 setup + ₦25,000/month.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.bethelmindanalytics.com/business-solutions/revenue-management' },
};

export default function AdsRevenueManagementPage() {
  return <AdLandingEngine spec={AD_CAMPAIGNS['revenue-management']} />;
}
