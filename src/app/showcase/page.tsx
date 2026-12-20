import React from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/home/Footer';
import ProductApiMatrix from '@/components/home/ProductApiMatrix';
import MasterNarrativeFunnel from '@/components/home/MasterNarrativeFunnel';
import { syncSummary, STORE_LINKS } from '@/data/productsCatalog';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Platform Showcase — All APIs, Extensions, Tools & Storefronts | Bethelmind Digital Solutions',
  description:
    'Complete synchronized showcase: 10 Zyla APIs, 10 RapidAPIs, MCP Server, Apify Actor, 6 Chrome Extensions, 25 Web Tools, 48 Storefront Assets, Contra, Payhip, Eloquens, AppSumo, Lulu & B&N.',
};

export default function ShowcasePage() {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-50">
      <Navbar />
      <main className="pt-28 pb-12">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A0F1D] border border-white/10 text-xs font-mono uppercase tracking-[0.2em] text-[#00F2FE] mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Unified Platform Showcase</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight mb-5">
            Every Live Product, API &amp; Storefront{' '}
            <span className="text-[#F59E0B]">In One Place</span>
          </h1>
          <p className="text-slate-400 max-w-3xl mx-auto text-base sm:text-lg mb-8">
            {syncSummary.selar_products} Selar products • {syncSummary.gumroad_products} Gumroad assets • {syncSummary.zyla_apis} Zyla APIs • {syncSummary.rapidapi_apis} RapidAPIs • {syncSummary.chrome_extensions} Chrome Extensions • {syncSummary.web_tools} Web Tools • {syncSummary.contra_services} Contra Services • {syncSummary.appsumo_deals} AppSumo Deals • {syncSummary.lulu_books + syncSummary.bn_books} Published Books.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={STORE_LINKS.selarCleanTech}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F59E0B] text-slate-950 font-bold text-sm"
            >
              <span>Flagship CleanTech Vault (₦650,000)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={STORE_LINKS.gumroadEnterprise}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] border border-white/10 text-slate-100 font-semibold text-sm"
            >
              <span>Gumroad ($499 USD)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </section>

        <MasterNarrativeFunnel />
        <ProductApiMatrix maxItemsPerView={100} />
      </main>
      <Footer />
    </div>
  );
}
