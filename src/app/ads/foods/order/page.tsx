import React from 'react';
import type { Metadata } from 'next';
import { readFoodsStore, sanitizeFoodsStoreForPublic } from '@/lib/foods-store';
import FoodsLandingClient from '@/components/foods/FoodsLandingClient';
import FoodsAdBanner from '@/components/ads/FoodsAdBanner';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Order Fresh Nigerian Soups & Meals in Litres | Bethelmind Foods',
  description:
    'Freshly prepared Nigerian soups, family bundles, weekend food stocking, and bulk catering delivered to your doorstep. ₦50,000 minimum order, 3-litre soup minimum, 24-hour advance order.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.bethelmindanalytics.com/foods' },
};

export default function AdsFoodsOrderPage() {
  const publicStore = sanitizeFoodsStoreForPublic(readFoodsStore());

  return (
    <div>
      <FoodsAdBanner
        minimumOrderNgn={publicStore.settings.minimumOrderValueNgn}
        minimumSoupLitres={publicStore.settings.minimumSoupLitres}
      />
      <FoodsLandingClient
        initialProducts={publicStore.products}
        initialProteins={publicStore.proteins}
        initialSettings={publicStore.settings}
        hideHero
      />
    </div>
  );
}
