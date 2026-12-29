import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Integrations, Marketplaces & Extensions | Bethelmind Analytics",
  description:
    "Connect Bethelmind APIs across Chrome Extensions, Remote MCP (Glama), npm / n8n, Apify, Zyla API Hub, RapidAPI, Hugging Face Spaces, Telegram bots, and Contra.",
  alternates: { canonical: "https://www.bethelmindanalytics.com/integrations" },
};

const GROUPS = [
  {
    title: "AI Agents, MCP & Developer Packages",
    accent: "text-[#00F2FE]",
    items: [
      {
        name: "Remote MCP Server (11 Tools)",
        desc: "Streamable HTTP MCP endpoint for Claude, Cursor, Windsurf & OpenClaw (Qualys SSL Labs A+).",
        href: "https://mcp.bethelmindanalytics.com/mcp",
        cta: "Endpoint",
      },
      {
        name: "Glama MCP Connector",
        desc: "Indexed connector profile for discovering & wiring Bethelmind MCP tools.",
        href: "https://glama.ai/mcp/connectors/com.bethelmindanalytics.mcp/bethelmind-ai-b2b-and-esg-suite",
        cta: "Open Glama",
      },
      {
        name: "npm: n8n-nodes-b2b-verifier",
        desc: "Community n8n node for automated B2B email & domain verification workflows.",
        href: "https://www.npmjs.com/package/n8n-nodes-b2b-verifier",
        cta: "View on npm",
      },
      {
        name: "GitHub Repository",
        desc: "Documentation, SECURITY.md, TensorBlock MCP badge, and issue tracker.",
        href: "https://github.com/ademolaaa/bethelmind-ai-b2b-esg-suite",
        cta: "Open GitHub",
      },
    ],
  },
  {
    title: "Interactive Sandboxes & Browser Extensions",
    accent: "text-[#F59E0B]",
    items: [
      {
        name: "Hugging Face: B2B & AI-Agent Sandbox",
        desc: "Zero-signup live sandbox with downloadable sample inputs & outputs (0 credits).",
        href: "https://huggingface.co/spaces/tosinoye/bethelmind-ai-b2b-suite",
        cta: "Try Sandbox",
      },
      {
        name: "Hugging Face: ESG Safeguard Pro",
        desc: "Dedicated compliance sandbox for EUDR, CBAM, Scope 3 & WB ESF / IFC PS ESIA screening.",
        href: "https://huggingface.co/spaces/tosinoye/bethelmind-esg-safeguard-pro",
        cta: "Open ESG Space",
      },
      {
        name: "Chrome Extensions (B2B · Markdown · SEO/SSL)",
        desc: "1-click browser tools for lead verification, clean RAG clipping & SSL/SEO audits.",
        href: "https://chromewebstore.google.com/search/B2B%20Lead%20Domain%20Verifier",
        cta: "Chrome Web Store",
      },
      {
        name: "Telegram Bots (@BethelmindGrowth)",
        desc: "5 daily utility bots (Email Verify, SEO Audit, Web-to-MD, Suite, ESG/EUDR) supporting /link bm_.",
        href: "https://t.me/BethelmindGrowth",
        cta: "Open Telegram",
      },
    ],
  },
  {
    title: "API Marketplaces, Audits & Services",
    accent: "text-teal-300",
    items: [
      {
        name: "B2B REST API Docs (OpenAPI)",
        desc: "Direct REST endpoints for B2B email health, SEO/GEO audits & Web-to-Markdown.",
        href: "https://api.bethelmindanalytics.com/docs",
        cta: "Open Docs",
      },
      {
        name: "ESG & ESIA OpenAPI Docs (20 Paths)",
        desc: "Direct REST endpoints for EUDR GeoJSON, CBAM XML, Scope 3 & ESIA screening.",
        href: "https://esg.bethelmindanalytics.com/docs",
        cta: "Open Docs",
      },
      {
        name: "Apify · Zyla API Hub · RapidAPI",
        desc: "Additional marketplace listings synchronized with the unified bm_ entitlement engine.",
        href: "https://api.bethelmindanalytics.com/redeem",
        cta: "Redeem / Link Key",
      },
      {
        name: "Contra 0%-Fee Escrow Services",
        desc: "Fixed-scope audits including $175 48-hour EUDR / model checks & custom pipelines.",
        href: "https://contra.com/oyelakin_tosin_etgh3zta",
        cta: "View Services",
      },
    ],
  },
];

export default function IntegrationsPage() {
  return (
    <main className="min-h-screen bg-[#030712] text-slate-50">
      <div className="max-w-6xl mx-auto px-5 py-12 sm:py-16 space-y-12">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div className="font-bold text-sm">Bethelmind Analytics — Ecosystem Directory</div>
            <div className="text-xs text-slate-400 font-mono">Every marketplace, extension &amp; AI connector in one clean index</div>
          </div>
          <nav className="flex items-center gap-4 text-xs font-semibold text-slate-300">
            <a href="/suite" className="hover:text-[#F59E0B]">/suite</a>
            <a href="/esg" className="hover:text-teal-300">/esg</a>
            <a href="https://selar.com/98i8q790p0" target="_blank" rel="noopener noreferrer" className="text-[#F59E0B] hover:underline">
              Pro Key ($29/mo) &rarr;
            </a>
          </nav>
        </header>

        <section className="space-y-3 max-w-3xl">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">Integrations, Extensions &amp; Marketplaces</h1>
          <p className="text-slate-300 text-base leading-relaxed">
            Use one unified <code className="text-[#00F2FE]">bm_</code> API key across our REST APIs, Remote MCP server, n8n nodes, Chrome extensions, and Telegram bots — or browse our dedicated product hubs at{" "}
            <a href="/suite" className="text-[#F59E0B] font-semibold hover:underline">/suite</a> and{" "}
            <a href="/esg" className="text-teal-300 font-semibold hover:underline">/esg</a>.
          </p>
        </section>

        <div className="space-y-10">
          {GROUPS.map((group) => (
            <section key={group.title} className="space-y-4">
              <h2 className={`text-xl font-bold ${group.accent}`}>{group.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.items.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl border border-white/10 bg-[#0A0F1D] hover:border-white/25 p-5 flex flex-col justify-between gap-3 transition"
                  >
                    <div>
                      <h3 className="font-bold text-base text-slate-50">{item.name}</h3>
                      <p className="text-sm text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                    <span className="text-xs font-semibold text-[#00F2FE]">{item.cta} &rarr;</span>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="rounded-2xl border border-emerald-500/30 bg-emerald-950/15 p-6 space-y-2 text-sm text-slate-300">
          <h2 className="font-bold text-emerald-400">Independent External Audits</h2>
          <p>
            Qualys SSL Labs <strong>A+</strong> on <code>esg.bethelmindanalytics.com</code> and <code>mcp.bethelmindanalytics.com</code> &bull;{" "}
            <a href="https://muse-automations.dev/club/#post-aadd6147-cc64-4a60-95f7-21ce43f61286" target="_blank" rel="noopener noreferrer" className="text-[#00F2FE] hover:underline">
              Muse Round 1 (EUDR)
            </a>{" "}
            &bull;{" "}
            <a href="https://muse-automations.dev/club/#post-b153a49b-216f-430e-8400-8ff615b3e804" target="_blank" rel="noopener noreferrer" className="text-[#00F2FE] hover:underline">
              Muse Round 2 (CBAM / Scope 3 / B2B / Security)
            </a>
          </p>
        </section>

        <footer className="border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <span>&copy; 2026 Bethelmind Analytics</span>
          <a href="mailto:tosin@bethelmindanalytics.com" className="text-[#00F2FE] hover:underline">
            tosin@bethelmindanalytics.com
          </a>
        </footer>
      </div>
    </main>
  );
}
