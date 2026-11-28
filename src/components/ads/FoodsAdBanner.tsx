'use client';

import React, { useEffect, useState } from 'react';
import { ArrowDown, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import { BRAND_IDENTITY } from '@/lib/commerce/brandIdentity';
import { captureAdAttribution, trackConversionEvent } from '@/lib/commerce/googleTracking';

export default function FoodsAdBanner({
  minimumOrderNgn,
  minimumSoupLitres,
}: {
  minimumOrderNgn: number;
  minimumSoupLitres: number;
}) {
  const [channel, setChannel] = useState<'google' | 'meta'>('google');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ch = (params.get('channel') || '').toLowerCase();
    const utmSource = (params.get('utm_source') || '').toLowerCase();
    const isMeta =
      ch === 'meta' ||
      params.has('fbclid') ||
      ['facebook', 'instagram', 'meta', 'fb', 'ig'].includes(utmSource);
    const resolved: 'google' | 'meta' = isMeta ? 'meta' : 'google';
    setChannel(resolved);

    captureAdAttribution();
    trackConversionEvent(
      'page_view',
      {
        campaign_key: 'campaign_8_bethelmind_foods',
        ad_channel: resolved,
        business_division: 'bethelmind_foods',
      },
      { dedupeKey: `pv_foods_ad_${resolved}` }
    );
  }, []);

  const waUrl = `https://wa.me/${BRAND_IDENTITY.whatsappNumber}?text=${encodeURIComponent(
    'Hello Bethelmind Foods! I saw your advertisement and would like to place a fresh soup or meal bundle order.'
  )}`;

  return (
    <section className="bg-[#070b14] text-slate-100 border-b border-amber-500/20">
      <div className="max-w-5xl mx-auto px-4 py-6 sm:py-8 space-y-4">
        <div className="flex items-center justify-between gap-2 text-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>
              {channel === 'meta'
                ? 'Fresh Homemade Nigerian Soups • Family & Weekend Stocking'
                : 'Bethelmind Foods • Fresh Nigerian Soups & Bulk Catering'}
            </span>
          </div>
          <span className="text-slate-400 hidden sm:inline">{BRAND_IDENTITY.cacReg}</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
          Enjoy Freshly Prepared Nigerian Soups and Meals Delivered to Your Doorstep.
        </h1>

        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          {channel === 'meta'
            ? 'Skip weekend market stress and hours in the kitchen. Order freshly cooked soups in litres, protein upgrades, family meal bundles, and bulk catering — prepared fresh to order with 24-hour advance scheduling.'
            : 'Order fresh Nigerian soups in litres, protein upgrades, family bundles, weekend meal stocking, and bulk catering with instant delivery-zone calculation.'}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          {[
            `Minimum Order: ₦${minimumOrderNgn.toLocaleString()} (excl. delivery)`,
            `Minimum Soup: ${minimumSoupLitres} Litres`,
            '24-Hour Fresh Prep Notice',
            'Zone-Based Delivery Calculator',
          ].map((rule) => (
            <div
              key={rule}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2 text-slate-200"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{rule}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="#menu"
            onClick={() =>
              trackConversionEvent('cta_click', {
                cta: 'foods_ad_build_order',
                business_division: 'bethelmind_foods',
              })
            }
            className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm inline-flex items-center gap-2"
          >
            <span>BUILD MY FOOD ORDER</span>
            <ArrowDown className="w-4 h-4" />
          </a>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent('click_whatsapp', {
                cta: 'foods_ad_whatsapp',
                business_division: 'bethelmind_foods',
              })
            }
            className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>ORDER VIA WHATSAPP</span>
          </a>
        </div>
      </div>
    </section>
  );
}
