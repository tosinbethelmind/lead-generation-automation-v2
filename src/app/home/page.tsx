'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  UtensilsCrossed,
  GraduationCap,
  Briefcase,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Chrome,
  Cpu,
  Globe2,
  Layers,
  Sparkles,
  Zap,
  Send,
  MessageSquare,
} from 'lucide-react';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/home/Footer';
import ProductApiMatrix, { MatrixFilter } from '@/components/home/ProductApiMatrix';
import registry from '@/data/consolidated_products_registry.json';
import { crossSectorPillars, STORE_LINKS } from '@/data/productsCatalog';
import { BRAND_IDENTITY } from '@/lib/commerce/brandIdentity';

const CLEAR_OFFERS = [
  {
    id: 'business_solutions',
    badge: 'For Nigerian Business Owners',
    tag: 'Most Popular • ₦0 Monthly Fees',
    title: 'Business Website + 24/7 WhatsApp Auto-Closer',
    price: '₦80,000 One-Time',
    subPrice: 'Pay ₦40,000 deposit to start • ₦40,000 balance ONLY after you test it live',
    painHook:
      'Customers search your business on Google and cannot find you — or message you on WhatsApp at night and buy from a competitor because nobody replied fast.',
    bullets: [
      'Official mobile website + Google Maps setup (1 full year hosting & domain included)',
      '24/7 WhatsApp assistant that replies in seconds, shares prices & books orders while you sleep',
      'Fake-alert proof Paystack & Moniepoint/OPay transfer confirmation',
      'Upgrade anytime to Full .com Custom Domain + 3 Staff Emails for ₦150,000 total (₦75k deposit)',
    ],
    ctaLabel: 'Launch My Business Online',
    href: '/business-solutions',
    icon: Briefcase,
    highlight: true,
  },
  {
    id: 'food',
    badge: 'For Busy Homes & Offices',
    tag: 'Cooked Fresh • 24-Hr Notice',
    title: 'Fresh Nigerian Soups & Bulk Meal Packs',
    price: 'Soups from ₦20,000 / Litre',
    subPrice: '3-Litre Soup Minimum (from ₦60,000) • Bulk Rice from ₦12,000 / Litre (3L Min)',
    painHook:
      'Too busy for market runs, cooking gas stress, or weekend kitchen hours? Order rich, freshly cooked Nigerian soups and party trays without lifting a finger.',
    bullets: [
      '3L+ fresh soup bowls: Egusi, Afang, Ogbono, Efo Riro, Banga & more',
      'Jollof, Fried Rice & protein packs for weekend stocking or office lunches',
      'Clear per-litre pricing — order online or straight on WhatsApp in 2 minutes',
    ],
    ctaLabel: 'Order Fresh Food Now',
    href: '/foods',
    icon: UtensilsCrossed,
    highlight: false,
  },
  {
    id: 'academic',
    badge: 'For MSc, MBA & PhD Candidates',
    tag: '100% Confidential • One-Time Fee',
    title: 'Dissertation & Data Analysis Support',
    price: 'Data Analysis from ₦45,000',
    subPrice: 'MSc / MBA from ₦75,000 • PhD Advisory from ₦150,000 (One-Time)',
    painHook:
      'Stuck on your SPSS/STATA analysis, Chapter 3 methodology, or endless supervisor corrections? Get expert, confidential support so you defend and graduate on time.',
    bullets: [
      'Accurate SPSS, STATA, NVivo & R statistical analysis with clear interpretation tables',
      'MSc & MBA dissertation methodology, questionnaire coding & chapter structuring',
      'PhD proposal, systematic literature review & journal publication readiness',
    ],
    ctaLabel: 'Get Research Support',
    href: '/academic-research',
    icon: GraduationCap,
    highlight: false,
  },
];

export default function HomePage() {
  const [matrixTab, setMatrixTab] = useState<MatrixFilter>('all');
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [interest, setInterest] = useState(
    'Business Website + 24/7 WhatsApp Auto-Closer (₦80,000 One-Time / ₦40,000 Deposit)'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [submittedWaUrl, setSubmittedWaUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab') as MatrixFilter | null;
    if (tabParam && ['all', 'extensions', 'apis', 'vaults', 'consulting'].includes(tabParam)) {
      setMatrixTab(tabParam);
    }
  }, []);

  const jumpToMatrix = (tab: MatrixFilter) => {
    setMatrixTab(tab);
    const el = document.getElementById('products-matrix');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuickEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!name.trim() || !whatsapp.trim()) {
      setFormError('Please enter your name and WhatsApp number.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/leads/capture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          businessName: businessName.trim() || undefined,
          whatsapp: whatsapp.trim(),
          interest,
          source: 'homepage_quick_enquiry',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data?.error || 'Could not submit enquiry. Please try again.');
        return;
      }
      setSubmittedWaUrl(
        data?.whatsappUrl ||
          `https://wa.me/${BRAND_IDENTITY.whatsappNumber}?text=${encodeURIComponent(
            `Hello ${BRAND_IDENTITY.companyName}! My name is ${name.trim()}. I am interested in: ${interest}.`
          )}`
      );
      setSubmitted(true);
    } catch {
      setFormError('Network error. Please use the WhatsApp button below.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-50 selection:bg-[#F59E0B]/30 selection:text-white overflow-x-hidden">
      <Navbar />

      <main>
        {/* HERO SECTION — OBSIDIAN LUXURY TECH */}
        <section className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-24 left-1/4 w-[520px] h-[520px] bg-[#00F2FE]/10 rounded-full blur-[160px]" />
            <div className="absolute top-20 right-1/5 w-[480px] h-[480px] bg-[#F59E0B]/10 rounded-full blur-[160px]" />
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)',
                backgroundSize: '56px 56px',
              }}
            />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A0F1D]/90 border border-white/[0.1] text-xs font-mono uppercase tracking-[0.2em] text-[#00F2FE] mb-8 shadow-lg">
              <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Bethelmind Digital Solutions • Global &amp; Lagos Studio</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight leading-[1.06] text-slate-50 mb-7">
              Cross-Sector Chrome Extensions,{' '}
              <span className="bg-gradient-to-r from-[#F59E0B] via-[#FDE68A] to-[#F59E0B] bg-clip-text text-transparent">
                AI/RAG APIs
              </span>{' '}
              &amp; B2B Automation Systems.
            </h1>

            <p className="text-lg sm:text-xl text-slate-300/90 max-w-3xl mx-auto leading-relaxed mb-10">
              Built by{' '}
              <strong className="text-white font-semibold">
                {BRAND_IDENTITY.companyName}
              </strong>{' '}
              — verify B2B leads in 1 click, convert live URLs to clean LLM
              Markdown, audit SSL/SEO, and deploy autonomous workflows.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <a
                href={registry.b2b_lead_verifier.chrome_web_store_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-sm sm:text-base transition-all shadow-[0_0_32px_rgba(245,158,11,0.35)]"
              >
                <Chrome className="w-5 h-5" />
                <span>Try B2B Lead Verifier</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => jumpToMatrix('apis')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#0A0F1D]/90 hover:bg-white/[0.08] border border-[#00F2FE]/30 text-slate-50 font-semibold text-sm sm:text-base transition-all backdrop-blur-xl"
              >
                <Cpu className="w-5 h-5 text-[#00F2FE]" />
                <span>Explore 5 Live Zyla APIs</span>
                <ArrowRight className="w-4 h-4 text-[#00F2FE]" />
              </button>
            </div>

            {/* Trust Bar */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 px-6 py-4 rounded-2xl bg-[#0A0F1D]/70 border border-white/[0.08] backdrop-blur-xl text-xs sm:text-sm font-mono text-slate-300">
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                5 Live APIs on Zyla
              </span>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#00F2FE]" />
                5-Layer SMTP Verification (&lt;1% Bounce)
              </span>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 hover:text-[#F59E0B] transition-colors"
              >
                <Layers className="w-4 h-4 text-[#F59E0B]" />
                360+ Authority Guides
              </Link>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <a
                href={STORE_LINKS.contraProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#00F2FE] transition-colors"
              >
                <Zap className="w-4 h-4 text-emerald-400" />
                0% Escrow via Contra
              </a>
            </div>
          </div>
        </section>

        {/* INTERACTIVE PRODUCT & API MATRIX */}
        <ProductApiMatrix activeTab={matrixTab} onTabChange={setMatrixTab} />

        {/* CROSS-SECTOR SOLUTIONS GRID */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#050914] border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/25 text-[#F59E0B] text-xs font-mono uppercase tracking-widest mb-4">
                  <Globe2 className="w-3.5 h-3.5" />
                  <span>Cross-Sector Engineering</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-serif font-bold text-slate-50 tracking-tight">
                  Five Specialized Pillars.{' '}
                  <span className="text-[#00F2FE]">One Engineering Studio.</span>
                </h2>
              </div>
              <Link
                href="/business-solutions"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F59E0B] hover:text-[#fbbf24]"
              >
                <span>Explore SME Automation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {crossSectorPillars.map((pillar) => (
                <div
                  key={pillar.id}
                  className="flex flex-col justify-between rounded-2xl p-7 bg-[#0D1426]/75 backdrop-blur-xl border border-white/[0.08] hover:border-[#00F2FE]/35 transition-all duration-300"
                >
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-[#00F2FE] mb-3">
                      {pillar.sector}
                    </div>
                    <h3 className="text-xl font-bold text-slate-50 mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed mb-5">
                      {pillar.description}
                    </p>
                    <div className="space-y-2 mb-6">
                      {pillar.tools.map((tool) => (
                        <div
                          key={tool}
                          className="flex items-center gap-2 text-xs font-mono text-slate-300"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{tool}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {pillar.isExternal ? (
                    <a
                      href={pillar.ctaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.04] hover:bg-[#F59E0B] hover:text-slate-950 border border-white/10 text-sm font-semibold text-slate-100 transition-all"
                    >
                      <span>{pillar.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link
                      href={pillar.ctaUrl}
                      className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.04] hover:bg-[#F59E0B] hover:text-slate-950 border border-white/10 text-sm font-semibold text-slate-100 transition-all"
                    >
                      <span>{pillar.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* NIGERIAN DIVISIONS (WEBSITES, FOODS, ACADEMIC RESEARCH) */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#030712] border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#F59E0B] mb-3">
                Nigerian Commercial Divisions • {BRAND_IDENTITY.cacReg}
              </div>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-slate-50 tracking-tight mb-4">
                Turnkey SME Websites, Fresh Foods &amp; Academic Research
              </h2>
              <p className="text-slate-400 text-base sm:text-lg">
                Direct local Naira settlement via {BRAND_IDENTITY.settlementBank} ({BRAND_IDENTITY.settlementAccountNumber}) with ₦0 monthly fees on SME websites.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {CLEAR_OFFERS.map((offer) => {
                const Icon = offer.icon;
                return (
                  <div
                    key={offer.id}
                    className={`flex flex-col justify-between rounded-2xl p-7 backdrop-blur-xl border ${
                      offer.highlight
                        ? 'bg-[#0D1426]/90 border-[#F59E0B]/50 shadow-[0_0_40px_rgba(245,158,11,0.12)]'
                        : 'bg-[#0A0F1D]/80 border-white/[0.08]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="text-xs font-mono text-[#00F2FE] uppercase tracking-wider">
                          {offer.badge}
                        </span>
                        <Icon className="w-5 h-5 text-[#F59E0B]" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-50 mb-2">
                        {offer.title}
                      </h3>
                      <div className="text-2xl font-bold text-[#F59E0B] mb-1">
                        {offer.price}
                      </div>
                      <p className="text-xs text-slate-400 mb-4">{offer.subPrice}</p>
                      <p className="text-sm text-slate-300 leading-relaxed mb-5">
                        {offer.painHook}
                      </p>
                      <ul className="space-y-2 mb-6">
                        {offer.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-xs text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={offer.href}
                      className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-sm transition-all"
                    >
                      <span>{offer.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* QUICK ENQUIRY & CONTRA / SELAR CTA */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#050914] border-t border-white/[0.06]">
          <div className="max-w-4xl mx-auto rounded-3xl p-8 sm:p-10 bg-[#0A0F1D]/90 border border-white/[0.1] shadow-2xl">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-slate-50 mb-3">
                Request a Custom Quote or Instant WhatsApp Response
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Leave your details below to connect directly with our engineering &amp; advisory desk, or book directly on{' '}
                <a
                  href={STORE_LINKS.contraProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00F2FE] underline"
                >
                  Contra (0% Escrow)
                </a>
                .
              </p>
            </div>

            {submitted ? (
              <div className="text-center py-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/15 text-emerald-400 text-sm font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Enquiry received!</span>
                </div>
                <div>
                  <a
                    href={submittedWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F59E0B] text-slate-950 font-bold text-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Continue on WhatsApp Now</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleQuickEnquiry} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Full Name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-[#030712] border border-white/10 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#F59E0B]"
                />
                <input
                  type="text"
                  placeholder="Company / Organization (optional)"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-[#030712] border border-white/10 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#F59E0B]"
                />
                <input
                  type="tel"
                  placeholder="WhatsApp Number (e.g. 08012345678) *"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-[#030712] border border-white/10 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#F59E0B]"
                />
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-[#030712] border border-white/10 text-sm text-slate-100 focus:outline-none focus:border-[#F59E0B]"
                >
                  <option>Business Website + 24/7 WhatsApp Auto-Closer (₦80,000 One-Time / ₦40,000 Deposit)</option>
                  <option>Custom Chrome Extension / Zyla API / RAG Pipeline ($65/hr Contra)</option>
                  <option>CleanTech &amp; ESG Engineering Vault / Advisory</option>
                  <option>Fresh Nigerian Soups &amp; Bulk Meal Packs (Bethelmind Foods)</option>
                  <option>MSc / MBA / PhD Data Analysis &amp; Research Support</option>
                </select>

                {formError && (
                  <p className="sm:col-span-2 text-xs text-rose-400">{formError}</p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="sm:col-span-2 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-sm transition-all disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Submitting...' : 'Send Enquiry & Open WhatsApp'}</span>
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
