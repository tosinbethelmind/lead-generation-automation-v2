'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle2, ShieldCheck, MessageCircle, ArrowRight } from 'lucide-react';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/home/Footer';
import {
  BRAND_IDENTITY,
  DEFAULT_COMMERCIAL_CATALOG,
  type CommercialDivision,
  type CommercialProduct,
} from '@/lib/commerce/brandIdentity';

const DIVISION_TABS: { id: CommercialDivision; label: string; subtitle: string; href: string }[] = [
  {
    id: 'digital_business_solutions',
    label: '1. Digital Business Solutions',
    subtitle: 'Primary Cashflow • 50% Milestone Deposit / 50% On Live Approval',
    href: '/business-solutions',
  },
  {
    id: 'business_automation',
    label: '2. Business Automation',
    subtitle: 'One-Time Setup • ₦0 Monthly Subscriptions (Optional Pay-As-You-Go Updates)',
    href: '/business-automation',
  },
  {
    id: 'business_intelligence',
    label: '3. Business Intelligence',
    subtitle: 'Specialised Data & Research • PDF + Excel Deliverables',
    href: '/business-intelligence',
  },
];

export default function PricingPage() {
  const [activeDivision, setActiveDivision] = useState<CommercialDivision>('digital_business_solutions');
  const [products, setProducts] = useState<CommercialProduct[]>(DEFAULT_COMMERCIAL_CATALOG);

  useEffect(() => {
    fetch('/api/commerce/products')
      .then((r) => r.json())
      .then((data) => {
        if (data?.success && Array.isArray(data.products) && data.products.length > 0) {
          setProducts(data.products);
        }
      })
      .catch(() => {});
  }, []);

  const visibleProducts = products.filter((p) => p.division === activeDivision && p.active);
  const activeTabMeta = DIVISION_TABS.find((t) => t.id === activeDivision)!;

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 font-sans">
      <Navbar />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{BRAND_IDENTITY.companyName} • {BRAND_IDENTITY.cacReg}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            Transparent One-Time Pricing (₦0 Monthly Fees)
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            Start with our 3 fastest-selling Nigerian SME systems at 50% milestone deposit — pay the remaining 50% only after live approval on your phone within 48 hours.
          </p>
        </div>

        {/* Top 3 Flagship High-ROI Packages */}
        <section className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Top 3 High-ROI Flagship Systems (48-Hour Launch)
            </h2>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
              50% Deposit • ₦0 Monthly Subscriptions
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Google Visibility + 24/7 WhatsApp AI Closer',
                total: '₦80,000',
                deposit: '₦40,000',
                demoHref: '/tools/whatsapp-speed-lead',
                desc: 'Official Mobile Website + Google Maps visibility + 24/7 WhatsApp AI Closer (< 3s replies).',
                points: [
                  'Pre-built Official Mobile Website (1 yr hosting)',
                  'Google Business Profile (Maps) optimization',
                  '24/7 WhatsApp AI Closer + OPay/Moniepoint Shield',
                ],
              },
              {
                name: '24/7 Booking + Automated Deposit Lock',
                total: '₦80,000',
                deposit: '₦40,000',
                demoHref: '/tools/deposit-booking',
                desc: 'For salons, spas, clinics & shortlets. Slots only lock after Paystack/Moniepoint verifies the deposit.',
                points: [
                  '24/7 mobile booking & appointment calendar',
                  'Fake-alert proof deposit verification before lock',
                  'Automated WhatsApp reminders • ₦0/month forever',
                ],
              },
              {
                name: 'Solar Load Sizing + WhatsApp BOQ Engine',
                total: '₦95,000',
                deposit: '₦45,000',
                demoHref: '/tools/solar-boq',
                desc: '30s Nigerian appliance & 51.2V LiFePO4 sizer that sends branded PDF & WhatsApp BOQ quotes.',
                points: [
                  '2026 Nigerian panel & 51.2V LiFePO4 pricing',
                  'DisCo Band A & ₦1,200/L diesel payback matrix',
                  'Instant WhatsApp BOQ quote + 50% deposit prompt',
                ],
              },
            ].map((pkg) => (
              <div
                key={pkg.name}
                className="p-6 rounded-2xl bg-slate-900 border border-[#d4af37]/40 flex flex-col justify-between space-y-5 shadow-xl"
              >
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-white">{pkg.name}</h3>
                  <div>
                    <div className="text-2xl font-black text-[#d4af37]">
                      {pkg.total}{' '}
                      <span className="text-xs font-semibold text-emerald-400">One-Time</span>
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {pkg.deposit} (50% deposit) &bull; balance on live approval
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{pkg.desc}</p>
                  <ul className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
                    {pkg.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <a
                    href={`https://wa.me/${BRAND_IDENTITY.whatsappNumber}?text=${encodeURIComponent(
                      `Hello Bethelmind! I want to launch ${pkg.name} (${pkg.deposit} 50% milestone deposit / ${pkg.total} total).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-[#070b14] font-bold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Launch with {pkg.deposit} Deposit</span>
                  </a>
                  <Link
                    href={pkg.demoHref}
                    className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <span>Test Live Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Full Division Catalog */}
        <div className="pt-4 border-t border-slate-800/80 text-center space-y-2">
          <h2 className="text-xl font-bold text-white">Full Commercial Division Catalog</h2>
          <p className="text-xs text-slate-400">
            Paystack checkout &amp; Moniepoint corporate settlement ({BRAND_IDENTITY.settlementAccountNumber}).
          </p>
        </div>

        {/* Division Selector */}
        <div className="flex flex-wrap justify-center gap-2">
          {DIVISION_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveDivision(tab.id)}
              className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition border ${
                activeDivision === tab.id
                  ? 'bg-[#d4af37] text-[#070b14] border-[#d4af37]'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="text-center text-xs sm:text-sm text-[#d4af37] font-semibold">
          {activeTabMeta.subtitle}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleProducts.map((product) => {
            const depositNgn = Math.round((product.priceNgn * product.depositPercent) / 100);
            return (
              <div
                key={product.id}
                className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="text-xs font-semibold text-slate-400">
                    Turnaround: {product.turnaroundTime}
                  </div>
                  <h2 className="text-xl font-bold text-white">{product.name}</h2>
                  <div>
                    <div className="text-2xl font-black text-[#d4af37]">
                      ₦{product.priceNgn.toLocaleString()}
                      {product.priceMaxNgn ? ` – ₦${product.priceMaxNgn.toLocaleString()}` : ''}
                    </div>
                    {product.monthlyMaintenanceNgn > 0 && (
                      <div className="text-xs text-emerald-400 font-semibold mt-1">
                        Monthly maintenance: ₦{product.monthlyMaintenanceNgn.toLocaleString()}/mo
                      </div>
                    )}
                    {product.depositPercent < 100 && (
                      <div className="text-xs text-slate-400 mt-1">
                        {product.depositPercent}% deposit: ₦{depositNgn.toLocaleString()} &bull; Balance before handover
                      </div>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300">{product.description}</p>
                  <ul className="space-y-2 text-xs text-slate-300 pt-2 border-t border-slate-800">
                    {product.deliverables.map((d, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <Link
                    href={activeTabMeta.href}
                    className="w-full py-3 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-[#070b14] font-bold text-sm flex items-center justify-center gap-2 transition"
                  >
                    <span>Select &amp; Start Order</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={`https://wa.me/${BRAND_IDENTITY.whatsappNumber}?text=${encodeURIComponent(
                      `Hello Bethelmind! I would like a quote for ${product.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                    <span>WhatsApp Quote ({BRAND_IDENTITY.whatsappDisplay})</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
