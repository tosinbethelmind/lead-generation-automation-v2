import Link from "next/link";
import HomeCodeTabs from "./HomeCodeTabs";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#030712] text-slate-50">
      <div className="max-w-6xl mx-auto px-5 py-10 sm:py-14 space-y-12">
        {/* Top Navigation */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <Link href="/" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/40 flex items-center justify-center font-bold text-xs text-[#F59E0B] font-mono">
              BM
            </span>
            <div>
              <div className="font-bold text-sm tracking-tight text-slate-50">Bethelmind Analytics</div>
              <div className="text-xs text-slate-400 font-mono">REST APIs &bull; Remote MCP &bull; ESG Screening</div>
            </div>
          </Link>

          <nav className="flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-300">
            <Link href="/suite" className="hover:text-[#F59E0B] transition">
              API &amp; MCP Suite
            </Link>
            <Link href="/esg" className="hover:text-[#2DD4BF] transition">
              EU ESG &amp; ESIA
            </Link>
            <Link href="/integrations" className="hover:text-white transition">
              Integrations
            </Link>
            <a
              href="https://api.bethelmindanalytics.com/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              API Docs
            </a>
            <Link href="/blog" className="hover:text-white transition">
              Blog
            </Link>
          </nav>
        </header>

        {/* Two-Door Persona Split Hero */}
        <section className="space-y-8">
          <div className="space-y-4 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-mono">
              Two Focused Developer &amp; Compliance Suites &bull; One Unified bm_ Key
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-slate-50">
              Production APIs for{" "}
              <span className="text-[#F59E0B]">B2B Growth &amp; AI Agents</span> and{" "}
              <span className="text-[#2DD4BF]">EU ESG / Safeguards Screening.</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
              Choose your track below. Run 15 free Remote MCP calls/day per IP, test in zero-signup sandboxes, or unlock 25,000 credits/mo behind a single{" "}
              <code className="font-mono text-slate-100">bm_</code> key.
            </p>
          </div>

          {/* Two Persona Doors */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Door 1: B2B Growth & AI-Agent APIs */}
            <div className="rounded-2xl border border-[#F59E0B]/35 bg-[#0A0F1D] p-6 sm:p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#F59E0B]/15 text-[#F59E0B] text-xs font-mono font-semibold">
                  TRACK 1 &bull; /suite
                </div>
                <h2 className="text-2xl font-bold text-slate-50">
                  B2B Growth, SEO/GEO &amp; AI-Agent APIs
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Deterministic 5-layer email verification (DNS MX, SPF/DMARC policy, no-MX detection), SSRF-safe SEO/GEO readiness audits, RAG-ready Web-to-Markdown, and an 11-tool Remote MCP server.
                </p>
                <ul className="text-xs text-slate-400 space-y-1.5 font-mono pt-1">
                  <li>&bull; Endpoint: mcp.bethelmindanalytics.com/mcp</li>
                  <li>&bull; Key prefix: bm_ / bm_contrib_ (25,000 credits/mo)</li>
                </ul>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/suite"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#fbbf24] text-[#030712] font-bold text-sm transition"
                >
                  Open B2B &amp; MCP Suite &rarr;
                </Link>
                <a
                  href="https://api.bethelmindanalytics.com/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-white/15 hover:border-[#F59E0B]/50 text-slate-200 text-sm font-medium transition"
                >
                  OpenAPI Docs
                </a>
              </div>
            </div>

            {/* Door 2: EU ESG & WB ESF / ESIA Screening */}
            <div className="rounded-2xl border border-[#2DD4BF]/35 bg-[#0A0F1D] p-6 sm:p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#2DD4BF]/15 text-[#2DD4BF] text-xs font-mono font-semibold">
                  TRACK 2 &bull; /esg
                </div>
                <h2 className="text-2xl font-bold text-slate-50">
                  EU ESG, EUDR/CBAM &amp; WB ESF / ESIA Screening
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  AI-assisted, rule-based pre-screening for World Bank ESF (ESS1&ndash;10), IFC PS (PS1&ndash;8), AfDB ISS, EU EUDR TRACES NT GeoJSON repair, EU CBAM XML starter, and Scope 3 Carbon.
                </p>
                <ul className="text-xs text-slate-400 space-y-1.5 font-mono pt-1">
                  <li>&bull; 20 OpenAPI paths at esg.bethelmindanalytics.com/docs</li>
                  <li>&bull; Preliminary screening only &mdash; specialist sign-off required</li>
                </ul>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/esg"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#2DD4BF] hover:bg-[#5eead4] text-[#030712] font-bold text-sm transition"
                >
                  Open ESG &amp; ESIA Screener &rarr;
                </Link>
                <a
                  href="https://esg.bethelmindanalytics.com/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-white/15 hover:border-[#2DD4BF]/50 text-slate-200 text-sm font-medium transition"
                >
                  ESG OpenAPI Docs
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Verifiable Proof Bar */}
        <section
          aria-label="Verifiable Proof"
          className="rounded-2xl border border-white/10 bg-[#0A0F1D] px-5 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs"
        >
          <a
            href="https://www.ssllabs.com/ssltest/analyze.html?d=api.bethelmindanalytics.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col gap-1 p-2 rounded-lg hover:bg-white/5 transition"
          >
            <span className="font-mono font-bold text-emerald-400">Qualys SSL Labs A+</span>
            <span className="text-slate-400">TLS 1.3 verified on API &amp; MCP</span>
          </a>
          <div className="flex flex-col gap-1 p-2 rounded-lg">
            <span className="font-mono font-bold text-slate-100">Muse Automations Audited</span>
            <span className="text-slate-400">
              <a
                href="https://muse-automations.dev/club/#post-aadd6147-cc64-4a60-95f7-21ce43f61286"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#F59E0B]"
              >
                Round 1
              </a>{" "}
              &amp;{" "}
              <a
                href="https://muse-automations.dev/club/#post-b153a49b-216f-430e-8400-8ff615b3e804"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#F59E0B]"
              >
                Round 2
              </a>{" "}
              re-verified live
            </span>
          </div>
          <a
            href="https://www.npmjs.com/package/n8n-nodes-b2b-verifier"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col gap-1 p-2 rounded-lg hover:bg-white/5 transition"
          >
            <span className="font-mono font-bold text-[#F59E0B]">1,400+/wk npm downloads</span>
            <span className="text-slate-400">n8n-nodes-b2b-verifier package</span>
          </a>
          <a
            href="https://api.bethelmindanalytics.com/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col gap-1 p-2 rounded-lg hover:bg-white/5 transition"
          >
            <span className="font-mono font-bold text-[#2DD4BF]">OpenAPI 3.1 Live Docs</span>
            <span className="text-slate-400">Interactive Swagger + MCP schemas</span>
          </a>
        </section>

        {/* Code-First Hero Card */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-slate-50">Quickstart: REST API &amp; Remote MCP</h2>
            <Link href="/integrations" className="text-xs font-mono text-slate-400 hover:text-[#F59E0B]">
              Browse all integrations (npm, Glama, Chrome, Apify, Zyla) &rarr;
            </Link>
          </div>
          <HomeCodeTabs />
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            Bethelmind Analytics &bull; Contact:{" "}
            <a href="mailto:tosin@bethelmindanalytics.com" className="text-slate-200 hover:text-[#F59E0B]">
              tosin@bethelmindanalytics.com
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/suite" className="hover:text-slate-200">
              Suite
            </Link>
            <Link href="/esg" className="hover:text-slate-200">
              ESG
            </Link>
            <Link href="/integrations" className="hover:text-slate-200">
              Integrations
            </Link>
            <Link href="/llms.txt" className="hover:text-slate-200">
              llms.txt
            </Link>
            <Link href="/legal/privacy" className="hover:text-slate-200">
              Privacy
            </Link>
            <Link href="/legal/terms" className="hover:text-slate-200">
              Terms
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
