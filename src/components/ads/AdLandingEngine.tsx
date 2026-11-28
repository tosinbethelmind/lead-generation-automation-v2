'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Loader2,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BRAND_IDENTITY } from '@/lib/commerce/brandIdentity';
import {
  captureAdAttribution,
  getStoredAttribution,
  trackConversionEvent,
} from '@/lib/commerce/googleTracking';
import type { AdCampaignSpec, AdChannel } from '@/lib/ads/campaignConfigs';

function detectChannelFromSearch(search: string): AdChannel {
  const params = new URLSearchParams(search);
  const channel = (params.get('channel') || '').toLowerCase();
  if (channel === 'meta') return 'meta';
  if (channel === 'google') return 'google';
  const utmSource = (params.get('utm_source') || '').toLowerCase();
  if (params.has('fbclid') || ['facebook', 'instagram', 'meta', 'fb', 'ig'].includes(utmSource)) {
    return 'meta';
  }
  return 'google';
}

function resolveAbVariant(slug: string, search: string): 'A' | 'B' {
  const params = new URLSearchParams(search);
  const explicit = (params.get('variant') || '').toUpperCase();
  if (explicit === 'A' || explicit === 'B') return explicit;
  if (typeof window === 'undefined') return 'A';
  try {
    const key = `bma_ab_${slug}`;
    const saved = sessionStorage.getItem(key);
    if (saved === 'A' || saved === 'B') return saved;
    const picked: 'A' | 'B' = Math.random() < 0.5 ? 'A' : 'B';
    sessionStorage.setItem(key, picked);
    return picked;
  } catch {
    return 'A';
  }
}

export default function AdLandingEngine({ spec }: { spec: AdCampaignSpec }) {
  const formRef = useRef<HTMLDivElement>(null);
  const formStartedRef = useRef(false);

  const [channel, setChannel] = useState<AdChannel>('google');
  const [abVariant, setAbVariant] = useState<'A' | 'B'>('A');

  // Short mobile-first form state
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [businessOrDegree, setBusinessOrDegree] = useState('');
  const [selectedOption, setSelectedOption] = useState(spec.formOptions[0] || spec.serviceName);
  const [challenge, setChallenge] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{ id: string; whatsappUrl: string } | null>(null);

  useEffect(() => {
    const search = window.location.search;
    const detectedChannel = detectChannelFromSearch(search);
    const variant = resolveAbVariant(spec.slug, search);
    setChannel(detectedChannel);
    setAbVariant(variant);

    const attr = captureAdAttribution();
    if (!attr.ab_variant) {
      try {
        const nextAttr = JSON.stringify({ ...attr, ab_variant: `${detectedChannel}_${variant}` });
        sessionStorage.setItem('bma_ads_attribution_v1', nextAttr);
        localStorage.setItem('bma_ads_attribution_v1', nextAttr);
      } catch {}
    }

    trackConversionEvent(
      'page_view',
      {
        campaign_key: spec.campaignKey,
        ad_channel: detectedChannel,
        ab_variant: `${detectedChannel}_${variant}`,
        business_division: spec.division,
      },
      { dedupeKey: `pv_${spec.slug}_${detectedChannel}` }
    );

    trackConversionEvent('view_service', {
      business_division: spec.division,
      service_name: spec.serviceName,
      value: spec.setupPriceNgn,
      currency: 'NGN',
    });
  }, [spec.campaignKey, spec.division, spec.serviceName, spec.setupPriceNgn, spec.slug]);

  const copy = channel === 'meta' ? spec.meta : spec.google;
  const activeHeadline = abVariant === 'B' ? copy.altHeadlineB : copy.headline;

  const directWaUrl = useMemo(() => {
    return `https://wa.me/${BRAND_IDENTITY.whatsappNumber}?text=${encodeURIComponent(
      spec.whatsappPrefill
    )}`;
  }, [spec.whatsappPrefill]);

  const scrollToForm = (ctaSource: string) => {
    trackConversionEvent('cta_click', {
      cta: ctaSource,
      campaign_key: spec.campaignKey,
      ad_channel: channel,
      business_division: spec.division,
    });
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleWhatsAppClick = (ctaSource: string) => {
    trackConversionEvent('click_whatsapp', {
      cta: ctaSource,
      campaign_key: spec.campaignKey,
      ad_channel: channel,
      business_division: spec.division,
      product_selected: selectedOption,
    });
  };

  const handleFormFocus = () => {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      trackConversionEvent('form_start', {
        form_name: spec.campaignKey,
        ad_channel: channel,
        business_division: spec.division,
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);

    try {
      const attr = getStoredAttribution();
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fullName,
          whatsapp,
          businessName: spec.category === 'business' ? businessOrDegree : undefined,
          selectedService: spec.serviceName,
          selectedPackage: `${selectedOption}${
            spec.category === 'academic' && businessOrDegree ? ` (${businessOrDegree})` : ''
          }`,
          agreedPriceNgn: spec.setupPriceNgn,
          message: challenge || `${spec.serviceName} enquiry via ${channel.toUpperCase()} ad`,
          source: `${channel}_ads_${spec.slug}`,
          gclid: attr.gclid,
          gbraid: attr.gbraid,
          wbraid: attr.wbraid,
          utmSource: attr.utm_source || channel,
          utmMedium: attr.utm_medium || (channel === 'meta' ? 'paid_social' : 'cpc'),
          utmCampaign: attr.utm_campaign || spec.campaignKey,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Please check your details and try again.');
      }

      trackConversionEvent(
        'generate_lead',
        {
          lead_id: data.enquiryId,
          campaign_key: spec.campaignKey,
          ad_channel: channel,
          business_division: spec.division,
          value: spec.setupPriceNgn,
          currency: 'NGN',
        },
        {
          dedupeKey: `lead_${data.enquiryId}`,
          userData: { phone_number: whatsapp },
        }
      );

      trackConversionEvent(
        'book_consultation',
        {
          lead_id: data.enquiryId,
          business_division: spec.division,
          value: spec.setupPriceNgn,
          currency: 'NGN',
        },
        { dedupeKey: `consult_${data.enquiryId}` }
      );

      const personalizedWa = `https://wa.me/${BRAND_IDENTITY.whatsappNumber}?text=${encodeURIComponent(
        `Hello ${BRAND_IDENTITY.companyName}! My name is ${fullName}${
          businessOrDegree ? ` (${businessOrDegree})` : ''
        }. I just submitted an enquiry (Ref: ${data.enquiryId}) for ${selectedOption}. ${
          challenge ? `Details: ${challenge}` : ''
        }`
      )}`;

      setSubmitted({ id: data.enquiryId, whatsappUrl: personalizedWa });
    } catch (err: any) {
      setFormError(err?.message || 'Unable to submit right now. Please try WhatsApp directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 font-sans pb-24 sm:pb-12">
      {/* Minimalist Distraction-Free Ad Header */}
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
            onClick={() => handleWhatsAppClick('ad_header_whatsapp')}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs inline-flex items-center gap-1.5 shrink-0 transition"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp Desk</span>
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pt-8 sm:pt-12 space-y-14">
        {/* SECTION 1: HERO */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/30 text-[#d4af37] text-[11px] font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{copy.eyebrow}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-black text-white leading-[1.12] tracking-tight">
              {activeHeadline}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{copy.subheadline}</p>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <span className="text-slate-400">Approved Pricing: </span>
                <strong className="text-[#d4af37] text-sm">{spec.priceHeadline}</strong>
              </div>
              <span className="text-slate-400">{spec.targetAudience}</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => scrollToForm('hero_primary_cta')}
                className="px-6 py-3.5 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-[#070b14] font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-[#d4af37]/20 transition"
              >
                <span>{copy.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsAppClick('hero_whatsapp')}
                className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{copy.whatsappCtaLabel}</span>
              </a>
            </div>
          </div>

          {/* SECTION 5 (Preview Above Fold on Desktop): Real Workflow Demonstration */}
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
            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
              <span>{spec.demoDisclaimer}</span>
              <Link href={spec.demoUrl} className="text-[#d4af37] hover:underline inline-flex items-center gap-1">
                <span>Full Page</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 2 & 3: THE PROBLEM -> THE SOLUTION */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/70 border border-rose-500/20 space-y-3">
            <h2 className="text-lg font-black text-white">{copy.problemLead}</h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              {spec.problems.map((p, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-rose-400 font-black mt-0.5">&times;</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/70 border border-emerald-500/25 space-y-3">
            <h2 className="text-lg font-black text-white">How Bethelmind Solves This</h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              {spec.solutions.map((s, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SECTION 4: HOW IT WORKS (3 STEPS) */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-black text-white">How It Works in 3 Steps</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { step: '01', title: 'Enquire or Book a Demo', text: 'Submit the short form below or message us on WhatsApp with your requirements.' },
              { step: '02', title: 'Review the Proposed Solution', text: 'Inspect the live workflow, scope, and exact Naira milestone quotation.' },
              { step: '03', title: 'Approve & Go Live', text: 'Start with the 60% milestone deposit, review on staging, and launch cleanly.' },
            ].map((item) => (
              <div key={item.step} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1.5">
                <span className="text-[11px] font-black text-[#d4af37]">STEP {item.step}</span>
                <div className="text-sm font-bold text-white">{item.title}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6 & 7: DELIVERABLES & PRICING */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <h2 className="text-lg font-black text-white">What You Receive</h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              {spec.deliverables.map((d, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-[#d4af37]/35 space-y-3">
            <h2 className="text-lg font-black text-white">Transparent Pricing &amp; Scope</h2>
            <div className="text-2xl font-black text-[#d4af37]">{spec.priceHeadline}</div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{spec.pricingNotes}</p>
            <div className="pt-2 border-t border-slate-800 space-y-1.5 text-[11px] text-slate-400">
              <div className="font-bold text-slate-300">Important Exclusions:</div>
              {spec.exclusions.map((ex, i) => (
                <div key={i}>&bull; {ex}</div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8 & 9: TRUST & OBJECTIONS */}
        <section className="space-y-5">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <div className="font-bold text-white">
                {BRAND_IDENTITY.companyName} &bull; {BRAND_IDENTITY.cacReg}
              </div>
              <div className="text-slate-400">
                Corporate Settlement: {BRAND_IDENTITY.settlementBank} ({BRAND_IDENTITY.settlementAccountNumber} —{' '}
                {BRAND_IDENTITY.settlementAccountName})
              </div>
            </div>
            <div className="text-emerald-400 font-bold">
              Direct Desk: {BRAND_IDENTITY.whatsappDisplay}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {spec.objections.map((obj, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1.5">
                <h3 className="text-xs font-bold text-[#d4af37]">{obj.q}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{obj.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 10: SHORT MOBILE-FIRST ENQUIRY FORM & FINAL CTA */}
        <section
          ref={formRef}
          id="ad-enquiry-form"
          className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-[#d4af37]/40 space-y-5"
        >
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-black text-white">{copy.ctaLabel}</h2>
            <p className="text-xs sm:text-sm text-slate-300">
              No account registration required. Submit your details below or chat directly on WhatsApp.
            </p>
          </div>

          {submitted ? (
            <div className="p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-3 text-xs sm:text-sm">
              <div className="font-bold text-emerald-400">
                Enquiry Confirmed (Ref: {submitted.id})
              </div>
              <p className="text-slate-200">
                Thank you, <strong>{fullName}</strong>. Your request for <strong>{selectedOption}</strong> is logged.
                Tap below to continue immediately on WhatsApp.
              </p>
              <a
                href={submitted.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsAppClick('post_submit_whatsapp')}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Continue on WhatsApp ({BRAND_IDENTITY.whatsappDisplay})</span>
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} onFocus={handleFormFocus} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
              <div>
                <label className="block text-slate-300 mb-1">Full Name *</label>
                <input
                  required
                  placeholder="e.g. Chinedu Okafor"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-1">WhatsApp Number *</label>
                <input
                  required
                  type="tel"
                  placeholder="e.g. 0803 123 4567"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-1">
                  {spec.category === 'academic' ? 'Degree Level (e.g. BSc, MSc, MBA, PhD) *' : 'Business Name *'}
                </label>
                <input
                  required
                  placeholder={spec.category === 'academic' ? 'e.g. MSc / MBA / PhD' : 'e.g. Prime Ventures Lagos'}
                  value={businessOrDegree}
                  onChange={(e) => setBusinessOrDegree(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-1">
                  {spec.category === 'academic' ? 'Assistance Type *' : 'Selected Solution *'}
                </label>
                <select
                  value={selectedOption}
                  onChange={(e) => setSelectedOption(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                >
                  {spec.formOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-slate-300 mb-1">
                  {spec.category === 'academic' ? 'Brief Research Description' : 'Brief Business Challenge'}
                </label>
                <textarea
                  rows={2}
                  placeholder={
                    spec.category === 'academic'
                      ? 'Briefly describe your topic, dataset, or supervisor feedback...'
                      : 'Briefly describe what you want to fix first...'
                  }
                  value={challenge}
                  onChange={(e) => setChallenge(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                />
              </div>

              {formError && (
                <div className="sm:col-span-2 p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300">
                  {formError}
                </div>
              )}

              <div className="sm:col-span-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-3.5 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-[#070b14] font-black text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{copy.ctaLabel}</span>
                </button>
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleWhatsAppClick('form_alt_whatsapp')}
                  className="px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Without Form</span>
                </a>
              </div>
            </form>
          )}
        </section>
      </main>

      {/* Sticky Mobile Conversion Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#070b14]/95 border-t border-slate-800 px-3 py-2.5 flex items-center gap-2 backdrop-blur-lg">
        <button
          type="button"
          onClick={() => scrollToForm('sticky_mobile_cta')}
          className="flex-1 py-2.5 rounded-xl bg-[#d4af37] text-[#070b14] font-black text-xs text-center"
        >
          {copy.ctaLabel}
        </button>
        <a
          href={directWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => handleWhatsAppClick('sticky_mobile_whatsapp')}
          className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WHATSAPP</span>
        </a>
      </div>
    </div>
  );
}
