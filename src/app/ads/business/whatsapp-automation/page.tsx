import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import WhatsAppAutomationFunnelClient from '@/components/ads/WhatsAppAutomationFunnelClient';

export const metadata: Metadata = {
  title: '24/7 WhatsApp Auto-Closer & Payment Kit | Bethelmind Digital Solutions',
  description:
    'Stop answering endless "How much?" DMs and sending account numbers manually. Start with our ₦5,000 Auto-Closer Kit or ₦80k Mobile Website + WhatsApp Bot.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.bethelmindanalytics.com/ads/business/whatsapp-automation' },
};

export default function WhatsAppAutomationAdPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#070b14]" />}>
      <WhatsAppAutomationFunnelClient />
    </Suspense>
  );
}
