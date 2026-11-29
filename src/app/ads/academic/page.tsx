import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import GroupedAdLanding from '@/components/ads/GroupedAdLanding';

export const metadata: Metadata = {
  title: 'Academic Research & Statistical Analysis | Bethelmind Digital Solutions',
  description:
    'SPSS, STATA & NVivo statistical analysis (from ₦45k), MSc/MBA research methodology consultation (from ₦75k), and PhD methodology advisory (from ₦150k).',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.bethelmindanalytics.com/academic-research' },
};

const ACADEMIC_OFFERS = [
  { slug: 'statistical-analysis', label: '1. SPSS / STATA / NVivo (₦45k+)' },
  { slug: 'msc-mba', label: '2. MSc / MBA Consultation (₦75k+)' },
  { slug: 'phd', label: '3. PhD Methodology (₦150k+)' },
];

export default function AdsAcademicGroupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#070b14]" />}>
      <GroupedAdLanding
        groupTitle="Group 2 • Academic Research"
        offers={ACADEMIC_OFFERS}
        defaultSlug="statistical-analysis"
      />
    </Suspense>
  );
}
