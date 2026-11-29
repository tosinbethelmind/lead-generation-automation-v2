import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import GroupedAdLanding from '@/components/ads/GroupedAdLanding';

export const metadata: Metadata = {
  title: 'Business Solutions & Automation | Bethelmind Digital Solutions',
  description:
    'Revenue & Payment Management, Inventory & Operations Control, Sales Recovery CRM, and WhatsApp Business Automation for Nigerian SMEs.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.bethelmindanalytics.com/business-solutions' },
};

const BUSINESS_OFFERS = [
  { slug: 'revenue-management', label: '1. Revenue & Payments (₦185k Once)' },
  { slug: 'inventory-control', label: '2. Inventory Control (₦265k Once)' },
  { slug: 'sales-recovery', label: '3. Sales Recovery CRM (₦175k Once)' },
  { slug: 'whatsapp-automation', label: '4. WhatsApp AI (From ₦135k Once)' },
];

export default function AdsBusinessGroupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#070b14]" />}>
      <GroupedAdLanding
        groupTitle="Group 1 • Business Solutions"
        offers={BUSINESS_OFFERS}
        defaultSlug="revenue-management"
      />
    </Suspense>
  );
}
