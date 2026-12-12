import React from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/home/Footer';
import { storefrontCatalogItems, STORE_LINKS, syncSummary } from '@/data/productsCatalog';
import { ArrowUpRight, Package, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Instant Digital Storefront (Selar & Gumroad) | Bethelmind Digital Solutions',
  description:
    'Browse all 48 cross-linked Selar & Gumroad products including the flagship 2026 Commercial CleanTech Decision Makers Vault (₦650,000 NGN / $499 USD).',
};

export default function TelegramStorePage() {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-50">
      <Navbar />
      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/25 text-xs font-mono uppercase tracking-widest text-[#F59E0B] mb-5">
            <Package className="w-3.5 h-3.5" />
            <span>{syncSummary.selar_products} Selar • {syncSummary.gumroad_products} Gumroad • {syncSummary.cross_linked_total} Cross-Linked</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight mb-4">
            Official Digital Storefront
          </h1>
          <p className="text-slate-400 text-base sm:text-lg mb-6">
            Direct instant-delivery checkouts via Selar (NGN) and Gumroad (USD), including our flagship CleanTech M&amp;A Vault (₦650,000 NGN / $499 USD).
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={STORE_LINKS.selarCreator}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F59E0B] text-slate-950 font-bold text-sm"
            >
              <span>Selar Creator Store</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={STORE_LINKS.gumroadEnterprise}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-slate-100 font-semibold text-sm"
            >
              <span>Gumroad ($499 Flagship)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {storefrontCatalogItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl p-6 bg-[#0D1426]/80 border border-white/[0.08] hover:border-[#F59E0B]/40 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#00F2FE]">
                    {item.categoryLabel}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#F59E0B]">
                    {item.priceLabel}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-slate-50 mb-2">{item.name}</h2>
                <p className="text-xs text-slate-400 mb-4">{item.description}</p>
                <ul className="space-y-1 mb-5">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs text-slate-300 font-mono">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.07]">
                <a
                  href={item.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-xs"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                {item.secondaryCtaLabel && item.secondaryCtaUrl && (
                  <a
                    href={item.secondaryCtaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-slate-100 font-semibold text-xs"
                  >
                    <span>{item.secondaryCtaLabel}</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
