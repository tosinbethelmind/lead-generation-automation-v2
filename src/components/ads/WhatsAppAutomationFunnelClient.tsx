'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import ServiceCheckoutBox from '@/components/commerce/ServiceCheckoutBox';
import { AD_CAMPAIGNS, type AdChannel } from '@/lib/ads/campaignConfigs';
import {
  BRAND_IDENTITY,
  DEFAULT_COMMERCIAL_CATALOG,
  type CommercialProduct,
} from '@/lib/commerce/brandIdentity';
import { captureAdAttribution, trackConversionEvent } from '@/lib/commerce/googleTracking';

interface TierOption {
  id: string;
  productId: string;
  badge: string;
  title: string;
  priceLabel: string;
  subLabel: string;
  bullets: string[];
  ctaText: string;
  highlight?: boolean;
}

const TIER_OPTIONS: TierOption[] = [
  {
    id: 'tier1',
    productId: 'bs-whatsapp-kit-5k',
    badge: 'Fastest Start • Instant Delivery',
    title: 'Tier 1: WhatsApp Auto-Closer & Fake-Alert Setup Kit',
    priceLabel: '₦5,000 One-Time',
    subLabel: '100% credited if you upgrade to Tier 2 or Tier 3 within 14 days',
    bullets: [
      'Ready-to-copy 24/7 WhatsApp Business auto-reply & price-menu scripts',
      'Paystack & Moniepoint payment-link guide (stop fake transfer alerts)',
      '30-day WhatsApp Status & Click-to-WhatsApp ad hook templates',
      'Free custom Mobile Website + Bot live preview for your business',
    ],
    ctaText: 'Get Instant Access — ₦5,000',
    highlight: true,
  },
  {
    id: 'tier2',
    productId: 'bs-whatsapp-starter-80k',
    badge: 'Most Popular • 48-Hour Delivery',
    title: 'Tier 2: Official Mobile Website + 24/7 WhatsApp Closer',
    priceLabel: '₦80,000 One-Time',
    subLabel: 'Pay ₦40,000 deposit to start • ₦40,000 balance after live test on your phone',
    bullets: [
      'Official Mobile Business Website + Google Maps visibility (1 yr hosting)',
      '24/7 WhatsApp auto-reply menu, FAQ & instant order capture',
      'Paystack & verified Moniepoint payment link integration',
      '₦0 monthly subscriptions forever',
    ],
    ctaText: 'Start With ₦40,000 Deposit',
  },
  {
    id: 'tier3',
    productId: 'bs-sales-recovery',
    badge: 'Scale & Multi-Staff Teams',
    title: 'Tier 3: Full WhatsApp Bot + Sales Recovery CRM',
    priceLabel: '₦175,000 One-Time',
    subLabel: 'Pay 50% deposit (₦87,500) to start • ₦0 monthly per-seat fees',
    bullets: [
      'Multi-agent WhatsApp & web lead pipeline with follow-up reminders',
      'Meta & Google ad attribution + lost-deal reason analytics',
      'Automated quotation handoff & Paystack/Moniepoint reconciliation',
      'Full team onboarding & Year 1 cloud hosting included',
    ],
    ctaText: 'Select Full Suite (₦87.5k Deposit)',
  },
];

function detectAdChannel(search: string): AdChannel {
  const params = new URLSearchParams(search);
  const channel = (params.get('channel') || '').toLowerCase();
  if (channel === 'meta') return 'meta';
  if (channel === 'google') return 'google';
  const utm = (params.get('utm_source') || '').toLowerCase();
  if (params.has('fbclid') || ['facebook', 'instagram', 'meta', 'fb', 'ig'].includes(utm)) {
    return 'meta';
  }
  return 'google';
}

export default function WhatsAppAutomationFunnelClient() {
  const checkoutRef = useRef<HTMLDivElement>(null);
  const spec = AD_CAMPAIGNS['whatsapp-automation'];

  const [channel, setChannel] = useState<AdChannel>('meta');
  const [selectedTierId, setSelectedTierId] = useState<string>('tier1');

  useEffect(() => {
    const detected = detectAdChannel(window.location.search);
    setChannel(detected);
    captureAdAttribution();
    trackConversionEvent(
      'page_view',
      {
        campaign_key: spec.campaignKey,
        ad_channel: detected,
        business_division: spec.division,
      },
      { dedupeKey: `pv_wa_3tier_${detected}` }
    );
  }, [spec.campaignKey, spec.division]);

  const copy = channel === 'meta' ? spec.meta : spec.google;
  const activeTier = TIER_OPTIONS.find((t) => t.id === selectedTierId) || TIER_OPTIONS[0];
  const activeProduct: CommercialProduct =
    DEFAULT_COMMERCIAL_CATALOG.find((p) => p.id === activeTier.productId) ||
    DEFAULT_COMMERCIAL_CATALOG.find((p) => p.id === 'bs-whatsapp-kit-5k') ||
    DEFAULT_COMMERCIAL_CATALOG[0];

  const selectTierAndScroll = (tierId: string, source: string) => {
    setSelectedTierId(tierId);
    trackConversionEvent('cta_click', { cta: source, tier_id: tierId });
    checkoutRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const directWaUrl = `https://wa.me/${BRAND_IDENTITY.whatsappNumber}?text=${encodeURIComponent(
    spec.whatsappPrefill
  )}`;

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 font-sans pb-24 sm:pb-14">
      {/* Distraction-Free Header */}
      <header className="sticky top-0 z-40 bg-[#070b14]/95 border-b border-slate-800/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#d4af37]/20 border border-[#d4af37]/40 flex items-center justify-center font-black text-xs text-[#d4af37] shrink-0">
              BM
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold text-white truncate">
                {BRAND_IDENTITY.companyName}
              </div>
              <div className="text-[10px] text-slate-400 truncate">{BRAND_IDENTITY.cacReg}</div>
            </div>
          </div>
          <a
            href={directWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent('click_whatsapp', { cta: 'wa_funnel_header' })}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs inline-flex items-center gap-1.5 shrink-0 transition"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp Desk</span>
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pt-8 sm:pt-12 space-y-14">
        {/* HERO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/30 text-[#d4af37] text-[11px] font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{copy.eyebrow}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-black text-white leading-[1.12] tracking-tight">
              {copy.headline}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{copy.subheadline}</p>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <span className="text-slate-400">Entry Offer: </span>
                <strong className="text-[#d4af37] text-sm">Start at ₦5,000 Kit</strong>
                <span className="text-slate-400"> &bull; ₦80k Website+Bot &bull; ₦0/mo</span>
              </div>
              <span className="text-emerald-400 font-semibold">Instant Paystack / Moniepoint</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => selectTierAndScroll('tier1', 'hero_start_5k')}
                className="px-6 py-3.5 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-[#070b14] font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-[#d4af37]/20 transition"
              >
                <Zap className="w-4 h-4" />
                <span>START FOR ₦5,000 NOW</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('click_whatsapp', { cta: 'hero_wa_demo' })}
                className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{copy.whatsappCtaLabel}</span>
              </a>
            </div>
          </div>

          {/* LIVE WORKFLOW PREVIEW CARD */}
          <div className="lg:col-span-5 p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#d4af37] inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{spec.demoTitle}</span>
              </span>
            </div>
            <div className="space-y-2.5">
              {spec.demoRows.map((row, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-950 border border-slate-800/90 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="text-slate-400">{row.label}</div>
                    <div className="font-bold text-white mt-0.5">{row.metric}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 font-semibold text-[11px] shrink-0">
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
            <div className="text-[11px] text-slate-400 pt-1">{spec.demoDisclaimer}</div>
          </div>
        </section>

        {/* 3-TIER VALUE LADDER */}
        <section className="space-y-6">
          <div className="max-w-2xl space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
              Choose Your Starting Level
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Start Today for ₦5,000 — Or Let Us Build Everything for You
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Every tier includes ₦0 monthly retainers to Bethelmind. Test with the ₦5,000 kit and
              we credit 100% of it if you upgrade within 14 days.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TIER_OPTIONS.map((tier) => {
              const isSelected = tier.id === selectedTierId;
              return (
                <div
                  key={tier.id}
                  className={`p-6 rounded-2xl border flex flex-col justify-between space-y-5 transition ${
                    isSelected
                      ? 'bg-slate-900 border-[#d4af37] ring-1 ring-[#d4af37]/50'
                      : tier.highlight
                        ? 'bg-slate-900 border-[#d4af37]/50'
                        : 'bg-slate-900/70 border-slate-800'
                  }`}
                >
                  <div className="space-y-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#d4af37]/15 text-[#d4af37] text-[10px] font-bold uppercase">
                      {tier.highlight && <Flame className="w-3 h-3" />}
                      {tier.badge}
                    </span>
                    <h3 className="text-lg font-black text-white leading-snug">{tier.title}</h3>
                    <div>
                      <div className="text-2xl font-black text-[#d4af37]">{tier.priceLabel}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{tier.subLabel}</div>
                    </div>
                    <ul className="space-y-2 pt-2 border-t border-slate-800 text-xs text-slate-200">
                      {tier.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectTierAndScroll(tier.id, `select_${tier.id}`)}
                    className={`w-full py-3 rounded-xl font-black text-xs transition ${
                      isSelected
                        ? 'bg-[#d4af37] text-[#070b14]'
                        : 'bg-slate-800 hover:bg-[#d4af37] text-white hover:text-[#070b14]'
                    }`}
                  >
                    {isSelected ? `Selected: ${tier.ctaText}` : tier.ctaText}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* INSTANT CHECKOUT SECTION */}
        <section ref={checkoutRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Instant Verified Payment
            </span>
            <h2 className="text-2xl font-black text-white">
              Complete Your Order in 60 Seconds
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Pay securely via <strong>Paystack</strong> or direct{' '}
              <strong>Moniepoint Corporate Transfer</strong> ({BRAND_IDENTITY.settlementAccountNumber} —{' '}
              {BRAND_IDENTITY.companyName}).
            </p>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs text-slate-300">
              <div className="font-bold text-white">Need to ask a question before paying?</div>
              <p>Message our Nigerian desk directly on WhatsApp and get a live walkthrough.</p>
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('click_whatsapp', { cta: 'checkout_side_wa' })}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp Now</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ServiceCheckoutBox
              key={activeProduct.id}
              product={activeProduct}
              onRequestCustomQuote={() => {
                window.open(directWaUrl, '_blank', 'noopener,noreferrer');
              }}
            />
          </div>
        </section>
      </main>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-[#070b14]/95 border-t border-slate-800 px-3 py-2.5 flex gap-2">
        <button
          type="button"
          onClick={() => selectTierAndScroll('tier1', 'sticky_mobile_5k')}
          className="flex-1 py-3 rounded-xl bg-[#d4af37] text-[#070b14] font-black text-xs"
        >
          Start ₦5,000 Kit
        </button>
        <a
          href={directWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs inline-flex items-center justify-center gap-1.5"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
