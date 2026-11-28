import type { Metadata } from 'next';
import AdLandingEngine from '@/components/ads/AdLandingEngine';
import { AD_CAMPAIGNS } from '@/lib/ads/campaignConfigs';

export const metadata: Metadata = {
  title: 'WhatsApp Business Automation | Bethelmind Digital Solutions',
  description: 'Handle customer FAQs, catalogues, bookings, and human handover on WhatsApp. From ₦100,000 setup + ₦20,000/month.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.bethelmindanalytics.com/business-automation' },
};

export default function AdsWhatsappAutomationPage() {
  return <AdLandingEngine spec={AD_CAMPAIGNS['whatsapp-automation']} />;
}
