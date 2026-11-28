'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import AdLandingEngine from '@/components/ads/AdLandingEngine';
import { AD_CAMPAIGNS } from '@/lib/ads/campaignConfigs';

interface OfferTab {
  slug: string;
  label: string;
}

export default function GroupedAdLanding({
  groupTitle,
  offers,
  defaultSlug,
}: {
  groupTitle: string;
  offers: OfferTab[];
  defaultSlug: string;
}) {
  const searchParams = useSearchParams();
  const initialOffer = searchParams?.get('offer') || '';
  const validSlugs = offers.map((o) => o.slug);
  const [activeSlug, setActiveSlug] = useState<string>(
    validSlugs.includes(initialOffer) ? initialOffer : defaultSlug
  );

  useEffect(() => {
    const paramOffer = searchParams?.get('offer') || '';
    if (validSlugs.includes(paramOffer)) {
      setActiveSlug(paramOffer);
    }
  }, [searchParams]);

  const handleSelectOffer = (slug: string) => {
    setActiveSlug(slug);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('offer', slug);
      window.history.replaceState({}, '', url.toString());
    }
  };

  const activeSpec = AD_CAMPAIGNS[activeSlug] || AD_CAMPAIGNS[defaultSlug];

  return (
    <div className="bg-[#070b14]">
      {/* Streamlined Group Offer Switcher */}
      <div className="bg-slate-950 border-b border-slate-800/90 px-4 py-2.5">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {groupTitle}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {offers.map((offer) => {
              const isActive = offer.slug === activeSlug;
              return (
                <button
                  key={offer.slug}
                  type="button"
                  onClick={() => handleSelectOffer(offer.slug)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    isActive
                      ? 'bg-[#d4af37] text-[#070b14]'
                      : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {offer.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <AdLandingEngine key={activeSpec.slug} spec={activeSpec} />
    </div>
  );
}
