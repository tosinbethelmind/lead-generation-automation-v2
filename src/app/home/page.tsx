'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  UtensilsCrossed,
  GraduationCap,
  Briefcase,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Building2,
  CreditCard,
  Clock,
  Send,
  MessageSquare,
  XCircle,
  Sparkles,
} from 'lucide-react';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/home/Footer';
import { BRAND_IDENTITY } from '@/lib/commerce/brandIdentity';

const CLEAR_OFFERS = [
  {
    id: 'business_solutions',
    badge: 'For Nigerian Business Owners',
    tag: 'Most Popular • ₦0 Monthly Fees',
    title: 'Business Website + 24/7 WhatsApp Auto-Closer',
    price: '₦80,000 One-Time',
    subPrice: 'Pay ₦40,000 deposit to start • ₦40,000 balance ONLY after you test it live',
    marketNote: 'Lagos/Abuja agencies charge ₦250k–₦700k + monthly retainers',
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
    marketNote: 'Zero market stress • Delivered straight to your home or office',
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
    marketNote: 'Pay by milestone • Fast turnaround for supervisor deadlines',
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

  const handleQuickEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const cleanName = name.trim();
    const cleanPhone = whatsapp.trim();
    const digitsOnly = cleanPhone.replace(/\D/g, '');
    if (!cleanName) {
      setFormError('Please enter your name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setFormError('Please enter a valid 10–14 digit WhatsApp number.');
      return;
    }

    setFormError('');
    setIsSubmitting(true);

    const msg = `Hello ${BRAND_IDENTITY.companyName}! My name is ${cleanName}${
      businessName.trim() ? ` (${businessName.trim()})` : ''
    }. I am interested in: ${interest}. My WhatsApp number is ${cleanPhone}.`;
    const waUrl = `https://wa.me/${BRAND_IDENTITY.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    setSubmittedWaUrl(waUrl);

    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          businessName: businessName.trim(),
          phone: cleanPhone,
          service: interest,
          source: 'homepage_ad_landing',
        }),
      }).catch(() => {});
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const directWaLink = `https://wa.me/${BRAND_IDENTITY.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${BRAND_IDENTITY.companyName}! I saw your offers on bethelmindanalytics.com and I want to get started.`
  )}`;

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 font-sans pb-20 sm:pb-0">
      <Navbar />

      <main className="pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-20">
        {/* Hero Section — Crystal Clear in 5 Seconds */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{BRAND_IDENTITY.companyName} • {BRAND_IDENTITY.cacReg}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.12]">
              Get More Customers, Clear Your Research, or Order Fresh Bulk Meals —{' '}
              <span className="text-[#d4af37]">Pay Once, No Monthly Fees.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              No confusing tech talk and <strong className="text-white">zero monthly subscriptions</strong>. Pick what you need today: launch your business website &amp; 24/7 WhatsApp sales assistant in 48 hours (from ₦80k one-time), order fresh 3L+ Nigerian soups &amp; rice packs, or get confidential MSc/MBA/PhD data analysis.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/business-solutions"
                className="px-5 py-3.5 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-[#070b14] font-bold text-sm transition inline-flex items-center gap-2"
              >
                <span>Launch Business Online (From ₦80k)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/foods"
                className="px-5 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm border border-slate-700 transition inline-flex items-center gap-2"
              >
                <span>Order Fresh Food</span>
              </Link>
              <Link
                href="/academic-research"
                className="px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-sm border border-slate-800 transition inline-flex items-center gap-2"
              >
                <span>Academic Research</span>
              </Link>
            </div>

            {/* Nigerian Buyer Risk-Reversal Strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#d4af37]" />
                <span><strong>₦0 Monthly Subscriptions</strong> — Own It Forever</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span><strong>50% Deposit</strong> — Balance Only After Live Approval</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span><strong>48-Hour</strong> Working Delivery</span>
              </span>
            </div>
          </div>

          {/* Instant WhatsApp Quote Card */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-7 rounded-2xl bg-slate-900 border border-[#d4af37]/30 shadow-2xl space-y-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400 mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Direct WhatsApp Desk • Fast Reply</span>
                </div>
                <h2 className="text-xl font-bold text-white">Tell Us What You Need</h2>
                <p className="text-xs text-slate-400 mt-1">
                  No sign-up required. Fill this in 30 seconds and chat directly with our team on WhatsApp ({BRAND_IDENTITY.whatsappDisplay}).
                </p>
              </div>

              {submitted ? (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-3 text-sm">
                  <div className="font-bold text-emerald-400">Request Ready!</div>
                  <p className="text-xs text-slate-300">
                    If WhatsApp did not open automatically, tap below to send your request directly to {BRAND_IDENTITY.whatsappDisplay}.
                  </p>
                  <a
                    href={submittedWaUrl || directWaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Open WhatsApp Chat</span>
                  </a>
                </div>
              ) : (
                <form onSubmit={handleQuickEnquiry} className="space-y-3">
                  {formError && (
                    <div role="alert" className="px-3 py-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
                      {formError}
                    </div>
                  )}
                  <input
                    type="text"
                    required
                    placeholder="Your Name (e.g. Chinedu Okafor)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:outline-none focus:border-[#d4af37] text-sm text-white placeholder:text-slate-500"
                  />
                  <input
                    type="text"
                    placeholder="Business or School Name (Optional)"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:outline-none focus:border-[#d4af37] text-sm text-white placeholder:text-slate-500"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Your WhatsApp Number (e.g. 0803...)"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:outline-none focus:border-[#d4af37] text-sm text-white placeholder:text-slate-500"
                  />
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    aria-label="What do you need?"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:outline-none focus:border-[#d4af37] text-sm text-white"
                  >
                    <option>Business Website + 24/7 WhatsApp Auto-Closer (₦80,000 One-Time / ₦40,000 Deposit)</option>
                    <option>Full .com Custom Domain + 3 Staff Emails + Tool (₦150,000 One-Time / ₦75,000 Deposit)</option>
                    <option>Fresh Nigerian Soups &amp; Bulk Meal Packs (From ₦20,000/L Soup, 3L Min)</option>
                    <option>Academic Research &amp; SPSS/STATA Data Analysis (From ₦45,000 One-Time)</option>
                  </select>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] disabled:opacity-60 text-[#070b14] font-bold text-sm transition flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Opening WhatsApp...' : 'Chat & Get Started on WhatsApp'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Three Clear, Relatable Offers */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              What Do You Need Today? Clear Offers. Honest Naira Prices.
            </h2>
            <p className="text-sm text-slate-400">
              Every offer below is built for Nigerian reality — plain pricing, zero forced monthly retainers, and fast delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLEAR_OFFERS.map((offer) => {
              const Icon = offer.icon;
              return (
                <div
                  key={offer.id}
                  className={`p-6 rounded-2xl flex flex-col justify-between space-y-6 transition ${
                    offer.highlight
                      ? 'bg-slate-900 border-2 border-[#d4af37]/60 shadow-xl shadow-[#d4af37]/5'
                      : 'bg-slate-900 border border-slate-800 hover:border-[#d4af37]/40'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="inline-flex items-center gap-2 text-xs font-bold text-[#d4af37] uppercase tracking-wider">
                        <Icon className="w-4 h-4" />
                        <span>{offer.badge}</span>
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {offer.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white leading-snug">{offer.title}</h3>

                    <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                      <div className="text-lg font-black text-emerald-400">{offer.price}</div>
                      <div className="text-xs text-slate-300 font-medium">{offer.subPrice}</div>
                      <div className="text-[11px] text-amber-300/90 pt-0.5">{offer.marketNote}</div>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed">{offer.painHook}</p>

                    <ul className="space-y-2.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
                      {offer.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={offer.href}
                    className={`w-full py-3 rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 ${
                      offer.highlight
                        ? 'bg-[#d4af37] hover:bg-[#e5c158] text-[#070b14]'
                        : 'bg-white/10 hover:bg-[#d4af37] hover:text-[#070b14] text-white'
                    }`}
                  >
                    <span>{offer.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* Nigerian Reality Comparison: Why No Retainers & Why Our Price Makes Sense */}
        <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8 space-y-6">
          <div className="max-w-2xl space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Why Nigerian Business Owners Switch to Us
            </h2>
            <p className="text-sm text-slate-400">
              We priced our Business Solutions for real Nigerian SMEs — no dollar surprises, no monthly subscriptions, and no paying 100% upfront before seeing results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-slate-950/80 border border-rose-500/20 space-y-3">
              <div className="text-sm font-bold text-rose-400 uppercase tracking-wider">
                Typical Nigerian Agency
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>Charges ₦250,000 – ₦700,000+ just for a basic business website</span>
                </li>
                <li className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>Forces ₦20,000 – ₦50,000 monthly retainers or maintenance fees</span>
                </li>
                <li className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>Takes 3 to 6 weeks and asks for heavy upfront payment before you see anything</span>
                </li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-slate-950/80 border border-emerald-500/30 space-y-3">
              <div className="text-sm font-bold text-emerald-400 uppercase tracking-wider">
                Bethelmind Digital Solutions
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>₦80,000 One-Time</strong> (or ₦150,000 Full .com Suite) — 1 full year hosting included</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>₦0 Monthly Subscriptions Forever</strong> — you own your website &amp; WhatsApp setup</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>50% Deposit (₦40k)</strong> — inspect your live working site on your phone in 48h before paying the balance</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Payment & Governance Strip */}
        <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/70 border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div className="space-y-1.5">
            <div className="font-bold text-white flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#d4af37]" />
              <span>Paystack Card &amp; Bank Checkout</span>
            </div>
            <p className="text-xs text-slate-400">
              All online payments are verified automatically via Paystack before any order or build begins.
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="font-bold text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-emerald-400" />
              <span>Verified Corporate Bank Account</span>
            </div>
            <p className="text-xs text-slate-400">
              {BRAND_IDENTITY.settlementBank} ({BRAND_IDENTITY.settlementAccountNumber} — {BRAND_IDENTITY.settlementAccountName}), CAC Reg: 9912717.
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
              <span>See It Live Before Final Payment</span>
            </div>
            <p className="text-xs text-slate-400">
              Test your live website or review your deliverables within 48 hours before settling the remaining 50% balance.
            </p>
          </div>
        </section>
      </main>

      {/* Sticky Mobile Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#070b14]/95 border-t border-slate-800 px-3 py-2.5 flex items-center gap-2 backdrop-blur-lg">
        <Link
          href="/business-solutions"
          className="flex-1 py-2.5 rounded-xl bg-[#d4af37] text-[#070b14] font-bold text-xs text-center"
        >
          Business (₦80k)
        </Link>
        <Link
          href="/foods"
          className="flex-1 py-2.5 rounded-xl bg-slate-800 text-white font-bold text-xs text-center border border-slate-700"
        >
          Food
        </Link>
        <Link
          href="/academic-research"
          className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs text-center"
        >
          Research
        </Link>
      </div>

      <Footer />
    </div>
  );
}
