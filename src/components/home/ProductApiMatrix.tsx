'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  Cpu,
  Globe,
  Layers,
  Package,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  apiPlaygroundSamples,
  ProductCategory,
  syncSummary,
  unifiedProducts,
} from '@/data/productsCatalog';

export type MatrixFilter = 'all' | ProductCategory;

interface ProductApiMatrixProps {
  activeTab?: MatrixFilter;
  onTabChange?: (tab: MatrixFilter) => void;
  maxItemsPerView?: number;
}

const tabs: { id: MatrixFilter; label: string; icon: typeof Layers }[] = [
  { id: 'all', label: `All (${unifiedProducts.length})`, icon: Layers },
  { id: 'apis', label: `Zyla APIs (${syncSummary.zyla_apis})`, icon: Cpu },
  {
    id: 'rapidapi_mcp',
    label: `RapidAPI & MCP (${syncSummary.rapidapi_apis + syncSummary.mcp_servers + syncSummary.apify_actors})`,
    icon: Server,
  },
  { id: 'extensions', label: `Extensions (${syncSummary.chrome_extensions})`, icon: Globe },
  { id: 'tools', label: `Web Tools (${syncSummary.web_tools})`, icon: Wrench },
  { id: 'vaults', label: `Storefront (${syncSummary.cross_linked_total + 1})`, icon: Package },
  { id: 'platforms', label: 'Contra, Payhip & Books', icon: Briefcase },
  { id: 'consulting', label: 'Upwork & Turnkey', icon: ShieldCheck },
];

export default function ProductApiMatrix({
  activeTab: controlledTab,
  onTabChange,
  maxItemsPerView = 12,
}: ProductApiMatrixProps) {
  const [internalTab, setInternalTab] = useState<MatrixFilter>('all');
  const [showAll, setShowAll] = useState(false);
  const activeTab = controlledTab ?? internalTab;
  const setActiveTab = (tab: MatrixFilter) => {
    setShowAll(false);
    if (onTabChange) onTabChange(tab);
    else setInternalTab(tab);
  };

  const [selectedSampleId, setSelectedSampleId] = useState<string>(
    apiPlaygroundSamples[0].id
  );
  const [copied, setCopied] = useState(false);

  const filteredProducts =
    activeTab === 'all'
      ? unifiedProducts
      : unifiedProducts.filter((item) => item.category === activeTab);

  const visibleProducts = showAll
    ? filteredProducts
    : filteredProducts.slice(0, maxItemsPerView);

  const currentSample =
    apiPlaygroundSamples.find((s) => s.id === selectedSampleId) ??
    apiPlaygroundSamples[0];

  const handleCopyCurl = async () => {
    try {
      await navigator.clipboard.writeText(currentSample.curlSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <section
      id="products-matrix"
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#030712] border-t border-white/[0.06]"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-[#00F2FE]/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-[#F59E0B]/5 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col gap-6 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00F2FE]/10 border border-[#00F2FE]/25 text-[#00F2FE] text-xs font-mono uppercase tracking-widest mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Unified Multi-Platform Catalog ({unifiedProducts.length} Live Assets)</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-slate-50 tracking-tight">
                Deploy Production Tools in{' '}
                <span className="text-[#F59E0B]">Seconds</span>
              </h2>
              <p className="mt-3 text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed">
                Synchronized directly from our verified single-source-of-truth manifest: {syncSummary.selar_products} Selar products, {syncSummary.gumroad_products} Gumroad assets, {syncSummary.zyla_apis} Zyla APIs, {syncSummary.rapidapi_apis} RapidAPIs, MCP + Apify, {syncSummary.chrome_extensions} Chrome extensions, and {syncSummary.web_tools} interactive web tools.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/showcase"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-semibold text-slate-100"
              >
                <span>Full Showcase</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/telegram/store"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F59E0B]/15 hover:bg-[#F59E0B]/25 border border-[#F59E0B]/30 text-xs font-semibold text-[#F59E0B]"
              >
                <span>48-Item Storefront</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter products and APIs"
            className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-[#0A0F1D]/90 border border-white/[0.08] backdrop-blur-xl"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#F59E0B] text-slate-950 shadow-[0_0_24px_rgba(245,158,11,0.35)]'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProducts.map((item) => {
            const isApi = item.category === 'apis' || item.category === 'rapidapi_mcp';
            const isLive = item.status === 'live';

            return (
              <article
                key={item.id}
                className="group relative flex flex-col justify-between rounded-2xl p-6 bg-[#0D1426]/75 backdrop-blur-xl border border-white/[0.08] hover:border-[#F59E0B]/40 transition-all duration-300 shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold uppercase tracking-wider border ${
                        isApi
                          ? 'bg-[#00F2FE]/10 text-[#00F2FE] border-[#00F2FE]/25'
                          : 'bg-white/[0.05] text-slate-300 border-white/10'
                      }`}
                    >
                      {item.categoryLabel}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium ${
                        isLive
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25'
                          : 'bg-amber-500/10 text-amber-300 border border-amber-500/25'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isLive ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                        }`}
                      />
                      {item.statusLabel}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-50 group-hover:text-[#F59E0B] transition-colors mb-2">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <ul className="space-y-1.5 mb-5">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-xs text-slate-300 font-mono break-all"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-[#00F2FE] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/[0.07]">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                      Pricing
                    </span>
                    <span className="text-xs sm:text-sm font-mono font-bold text-slate-100">
                      {item.priceLabel}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    {item.isExternal ? (
                      <a
                        href={item.ctaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-xs transition-all"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <Link
                        href={item.ctaUrl}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-xs transition-all"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}

                    {item.secondaryCtaLabel && item.secondaryCtaUrl && (
                      <a
                        href={item.secondaryCtaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-200 font-semibold text-xs transition-all"
                      >
                        <span>{item.secondaryCtaLabel}</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filteredProducts.length > maxItemsPerView && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.06] hover:bg-[#F59E0B] hover:text-slate-950 border border-white/10 text-sm font-bold text-slate-100 transition-all"
            >
              <span>
                {showAll
                  ? 'Show Fewer Items'
                  : `View All ${filteredProducts.length} Items in This Category`}
              </span>
            </button>
          </div>
        )}

        {/* Live Developer cURL & JSON Snippet Preview */}
        <div className="mt-16 rounded-3xl bg-[#0A0F1D]/90 border border-white/[0.08] backdrop-blur-xl overflow-hidden shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-6 py-5 border-b border-white/[0.08] bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#00F2FE]/10 border border-[#00F2FE]/25 text-[#00F2FE]">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-50">
                  Live Developer API Quickstart
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Production cURL + JSON telemetry • 7-Day Free Trial on Zyla API Hub
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {apiPlaygroundSamples.map((sample) => {
                const active = sample.id === currentSample.id;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => setSelectedSampleId(sample.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all border ${
                      active
                        ? 'bg-[#00F2FE]/15 text-[#00F2FE] border-[#00F2FE]/40'
                        : 'bg-white/[0.03] text-slate-400 border-white/10 hover:text-white'
                    }`}
                  >
                    {sample.apiId} • {sample.badge}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <Code2 className="w-4 h-4 text-[#F59E0B]" />
                  <span>{currentSample.method} REQUEST (cURL)</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCurl}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-xs font-mono text-slate-200 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy cURL</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-[#030712] border border-white/[0.06] text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
                <code>{currentSample.curlSnippet}</code>
              </pre>
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>200 OK • JSON RESPONSE</span>
                </div>
                <a
                  href={currentSample.zylaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#F59E0B] hover:underline"
                >
                  <span>Test Live on Zyla</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <pre className="p-4 rounded-xl bg-[#030712] border border-white/[0.06] text-xs font-mono text-cyan-200 overflow-x-auto leading-relaxed">
                <code>{currentSample.jsonResponse}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
