import React from 'react';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Cpu,
  FileCode2,
  Globe2,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';

const SAAS_CONTRAST = [
  { tool: 'ZeroBounce (Email Verification)', cost: '$99/mo' },
  { tool: 'Firecrawl (Web-to-Markdown)', cost: '$99/mo' },
  { tool: 'EUDR GIS Compliance Tools', cost: '€90+/profile' },
  { tool: 'Semrush / Ahrefs (SEO Audit)', cost: '$129+/mo' },
];

const DIFFERENTIATORS = [
  {
    title: 'EU EUDR (2023/1115) TRACES-NT Compliance Studio',
    detail:
      '1-click GeoJSON auto-fix, Leaflet before/after map, and CLI: uvx bethelmind-eudr-validator.',
    badge: 'EUDR GIS',
    docsUrl: 'https://esg.bethelmindanalytics.com/docs',
  },
  {
    title: 'B2B Email Verifier & Cold-Email Sender Audit',
    detail:
      'SAFE_TO_SEND / CATCH_ALL_DRIP / BOUNCE_INVALID, SPF/DMARC/DKIM, and CLI: npx b2b-email-verify.',
    badge: 'Deliverability',
    docsUrl: 'https://api.bethelmindanalytics.com/docs',
  },
  {
    title: 'AI-Search (GEO) & Technical SEO Auditor',
    detail:
      '/llms.txt, GPTBot/OAI-SearchBot/ClaudeBot/PerplexityBot/Google-Extended, PDF report, and npx seo-ssl-audit.',
    badge: 'GEO + SEO',
    docsUrl: 'https://api.bethelmindanalytics.com/docs',
  },
  {
    title: 'RAG-Ready Web-to-Markdown (~92% Token Reduction)',
    detail:
      'GPT-4o/Claude/Gemini Flash cost table, auto-refund on 403, and CLI: npx web-to-md.',
    badge: 'AI / RAG',
    docsUrl: 'https://api.bethelmindanalytics.com/docs',
  },
];

const TELEGRAM_BOTS = [
  '@BethelmindEmailVerifyBot',
  '@BethelmindSeoAuditBot',
  '@BethelmindWebToMdBot',
  '@BethelmindSuiteBot',
  '@BethelmindEsgEudrBot',
];

export default function MasterNarrativeFunnel() {
  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 bg-[#050914] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="rounded-3xl p-7 sm:p-10 bg-gradient-to-br from-[#0A0F1D] via-[#0D1426] to-[#030712] border border-white/[0.09] shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B] text-xs font-mono uppercase tracking-widest mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Replace $400+/mo in Fragmented SaaS</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-slate-50 tracking-tight mb-4">
                Start 100% Free. Scale Cross-Platform from{' '}
                <span className="text-[#F59E0B]">$29/mo</span> or Lifetime Tiers.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Stop paying $400+/mo across disconnected subscriptions. The{' '}
                <strong className="text-white">Bethelmind AI &amp; B2B Productivity Suite</strong>{' '}
                unifies B2B email verification, RAG Web-to-Markdown, GEO/SEO auditing, and EU EUDR
                compliance behind one shared <code className="text-[#00F2FE]">BETHELMIND_API_KEY</code>{' '}
                (<code className="text-[#00F2FE]">bm_...</code>).
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:w-[420px] shrink-0">
              {SAAS_CONTRAST.map((item) => (
                <div
                  key={item.tool}
                  className="p-3.5 rounded-xl bg-[#030712]/80 border border-white/[0.07]"
                >
                  <div className="text-[11px] text-slate-400 leading-snug mb-1">{item.tool}</div>
                  <div className="text-sm font-mono font-bold text-rose-400 line-through">
                    {item.cost}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8 pt-8 border-t border-white/[0.08]">
            <div className="rounded-2xl p-5 bg-[#030712]/80 border border-[#00F2FE]/25 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#00F2FE] mb-2">
                  Step 1 • Zero Install
                </div>
                <h3 className="text-lg font-bold text-slate-50 mb-2">Try Free in 10 Seconds</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  Run 2 free live tries instantly on Hugging Face Spaces with zero API key or credit card.
                </p>
              </div>
              <a
                href="https://huggingface.co/spaces/tosinoye/bethelmind-ai-b2b-suite"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#00F2FE]/15 hover:bg-[#00F2FE]/25 border border-[#00F2FE]/30 text-[#00F2FE] font-bold text-xs transition-all"
              >
                <Cpu className="w-4 h-4" />
                <span>Open Hugging Face Space</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="rounded-2xl p-5 bg-[#030712]/80 border border-emerald-500/25 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
                  Step 2 • 5 Free Telegram Bots (24/7)
                </div>
                <h3 className="text-lg font-bold text-slate-50 mb-2">Instant Bot Access</h3>
                <p className="text-[11px] font-mono text-slate-300 leading-relaxed mb-4">
                  {TELEGRAM_BOTS.join(' • ')}
                </p>
              </div>
              <a
                href="https://t.me/BethelmindGrowth"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 font-bold text-xs transition-all"
              >
                <Bot className="w-4 h-4" />
                <span>Join @BethelmindGrowth</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="rounded-2xl p-5 bg-[#030712]/80 border border-[#F59E0B]/40 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#F59E0B] mb-2">
                  Step 3 • Unified Entitlements
                </div>
                <h3 className="text-lg font-bold text-slate-50 mb-2">Selar Pro ($29/mo) &amp; Lifetime Tiers</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  Selar Pro adds <strong className="text-slate-200">+25,000 API credits/mo</strong>, or stack up to 3 AppSumo/DealMirror codes (5,000 / 20,000 / 60,000 credits/mo) under one <code className="text-slate-200">bm_...</code> key.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <a
                  href="https://selar.com/98i8q790p0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-xs transition-all"
                >
                  <Zap className="w-4 h-4" />
                  <span>Get Selar Pro ($29/mo)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://api.bethelmindanalytics.com/redeem"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-100 font-semibold text-xs transition-all"
                >
                  <span>Redeem AppSumo / DealMirror Code</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {DIFFERENTIATORS.map((d) => (
            <div
              key={d.title}
              className="p-6 rounded-2xl bg-[#0A0F1D]/85 border border-white/[0.08] flex flex-col justify-between"
            >
              <div>
                <span className="inline-block px-2.5 py-1 rounded-md bg-[#00F2FE]/10 border border-[#00F2FE]/25 text-[#00F2FE] text-[11px] font-mono uppercase tracking-wider mb-3">
                  {d.badge}
                </span>
                <h3 className="text-lg font-bold text-slate-50 mb-2">{d.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">{d.detail}</p>
              </div>
              <a
                href={d.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#F59E0B] hover:underline"
              >
                <FileCode2 className="w-3.5 h-3.5" />
                <span>View REST API Docs</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>

        {/* Unified Cross-Platform Entitlement Tiers */}
        <div className="rounded-2xl p-6 bg-[#0A0F1D]/85 border border-white/[0.08] space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-50">
                Unified Cross-Platform Entitlement Tiers (AppSumo • DealMirror • Selar • Gumroad)
              </h3>
              <p className="text-xs text-slate-400">
                Max 3 stacked codes per email on AppSumo • 60-day redemption window • Cross-platform credits combine automatically with Selar Pro (+25,000/mo), DealMirror, or Gumroad under one <code className="text-[#00F2FE]">BETHELMIND_API_KEY</code> (<code className="text-[#00F2FE]">bm_...</code>).
              </p>
            </div>
            <a
              href="https://api.bethelmindanalytics.com/redeem"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-xs shrink-0"
            >
              <span>Redeem Code</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
            <div className="p-4 rounded-xl bg-[#030712]/80 border border-white/[0.07]">
              <div className="text-[#00F2FE] font-bold mb-1">Tier 1 — Starter (1 Code)</div>
              <div className="text-slate-200">5,000 API credits/month • 1 API Key • 30 RPM</div>
            </div>
            <div className="p-4 rounded-xl bg-[#030712]/80 border border-white/[0.07]">
              <div className="text-[#F59E0B] font-bold mb-1">Tier 2 — Agency (2 Codes)</div>
              <div className="text-slate-200">20,000 API credits/month • 3 API Keys • 60 RPM</div>
            </div>
            <div className="p-4 rounded-xl bg-[#030712]/80 border border-white/[0.07]">
              <div className="text-emerald-400 font-bold mb-1">Tier 3 — Scale (3 Codes)</div>
              <div className="text-slate-200">60,000 API credits/month • 10 API Keys • 120 RPM</div>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
            <span>Refunds revoke only the refunded code via our unified entitlement engine.</span>
            <span>Support: <a href="mailto:bethelmindrecruit@gmail.com" className="text-[#00F2FE] hover:underline">bethelmindrecruit@gmail.com</a></span>
          </div>
        </div>

        <div className="rounded-2xl p-5 bg-[#0A0F1D]/90 border border-white/[0.08] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-300">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-[#00F2FE]">
              <Terminal className="w-4 h-4" />
              MCP (11+ Tools): https://mcp.bethelmindanalytics.com/mcp
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              n8n: n8n-nodes-b2b-verifier
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://api.bethelmindanalytics.com/redeem"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F59E0B]/15 hover:bg-[#F59E0B]/25 border border-[#F59E0B]/30 text-[#F59E0B]"
            >
              <span>Redemption Portal</span>
            </a>
            <a
              href="https://glama.ai/mcp/connectors/com.bethelmindanalytics.mcp/bethelmind-ai-b2b-and-esg-suite"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-100"
            >
              <Globe2 className="w-3.5 h-3.5 text-[#00F2FE]" />
              <span>Glama Connector</span>
            </a>
            <a
              href="https://api.bethelmindanalytics.com/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-100"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>B2B API Docs</span>
            </a>
            <a
              href="https://esg.bethelmindanalytics.com/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-100"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>ESG API Docs</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
