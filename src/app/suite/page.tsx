import type { Metadata } from "next";
import SuiteClient from "./SuiteClient";

export const metadata: Metadata = {
  title: "Bethelmind B2B Growth, SEO/GEO & AI-Agent API Suite | Remote MCP",
  description:
    "5-layer B2B email verification (MX, SPF/DMARC policies, no-MX detection), SEO/GEO readiness audits, RAG-ready Web-to-Markdown, and an 11-tool Remote MCP server. TLS A+ verified.",
  alternates: { canonical: "https://www.bethelmindanalytics.com/suite" },
  openGraph: {
    title: "Bethelmind B2B Growth, SEO/GEO & AI-Agent API Suite",
    description:
      "Production APIs & 11-tool Remote MCP for developers, growth teams, and AI agents. Try free (15 calls/day per IP) or upgrade to 25,000 credits/mo ($29/mo).",
    url: "https://www.bethelmindanalytics.com/suite",
    siteName: "Bethelmind Analytics",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Bethelmind B2B Growth, SEO/GEO & AI-Agent API Suite",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Any (HTTP REST & Streamable HTTP MCP)",
  url: "https://www.bethelmindanalytics.com/suite",
  offers: [
    { "@type": "Offer", name: "MCP Free Tier (15 calls/day per IP)", price: "0", priceCurrency: "USD" },
    { "@type": "Offer", name: "Pro API & MCP (25,000 credits/mo, 60 RPM)", price: "29", priceCurrency: "USD" },
  ],
  provider: {
    "@type": "Organization",
    name: "Bethelmind Analytics",
    url: "https://www.bethelmindanalytics.com",
    email: "tosin@bethelmindanalytics.com",
  },
};

export default function SuitePage() {
  return (
    <main className="min-h-screen bg-[#030712] text-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-6xl mx-auto px-5 py-12 sm:py-16 space-y-12">
        {/* Top bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-[#F59E0B]/20 border border-[#F59E0B]/40 flex items-center justify-center font-bold text-xs text-[#F59E0B]">
              BM
            </span>
            <div>
              <div className="font-bold text-sm">Bethelmind API &amp; MCP Suite</div>
              <div className="text-xs text-slate-400 font-mono">
                Qualys SSL Labs A+ &bull; 11 tools &middot; 5,905 bytes &middot; ~1,476 tokens total (~134 tokens/tool)
              </div>
            </div>
          </div>
          <nav className="flex items-center gap-4 text-xs font-semibold text-slate-300">
            <a href="https://api.bethelmindanalytics.com/docs" target="_blank" rel="noopener noreferrer" className="hover:text-[#00F2FE]">
              API Docs
            </a>
            <a href="/esg" className="hover:text-[#00F2FE]">
              EU ESG &amp; ESIA &rarr;
            </a>
          </nav>
        </header>

        {/* Above-the-fold Hero */}
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00F2FE]/10 border border-[#00F2FE]/30 text-[#00F2FE] text-xs font-mono">
            Built for B2B Growth, SEO/GEO &amp; AI-Agent Developers
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight max-w-4xl">
            Verify B2B Leads, Audit SEO/GEO &amp; Extract Clean Markdown via{" "}
            <span className="text-[#F59E0B]">One API &amp; MCP Server.</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Deterministic 5-layer email verification (DNS MX, SPF/DMARC policy, no-MX detection),
            SSRF-safe SEO/GEO audits, and RAG-ready Web-to-Markdown behind one{" "}
            <code className="text-[#00F2FE]">bm_</code> API key — or call{" "}
            <code className="text-[#00F2FE]">mcp.bethelmindanalytics.com/mcp</code> directly from Claude, Cursor, or n8n.
          </p>

          <SuiteClient mode="hero" />
        </section>

        {/* Compact Pricing & Rate Limits */}
        <section id="pricing" className="rounded-2xl border border-white/10 bg-[#0A0F1D] p-6 space-y-4">
          <h2 className="text-xl font-bold">Simple Pricing &amp; Rate Limits</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 text-xs uppercase">
                  <th className="py-2.5 pr-4">Plan</th>
                  <th className="py-2.5 pr-4">Key Prefix</th>
                  <th className="py-2.5 pr-4">Quota / Rate Limit</th>
                  <th className="py-2.5 pr-4">Price</th>
                  <th className="py-2.5">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-200">
                <tr>
                  <td className="py-3 pr-4 font-semibold">Static Samples</td>
                  <td className="py-3 pr-4 font-mono text-xs text-slate-400">None</td>
                  <td className="py-3 pr-4">Unlimited previews (0 credits)</td>
                  <td className="py-3 pr-4 font-bold">$0</td>
                  <td className="py-3">
                    <a href="#samples" className="text-[#00F2FE] hover:underline text-xs font-semibold">Preview &darr;</a>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold">MCP Free Tier</td>
                  <td className="py-3 pr-4 font-mono text-xs text-slate-400">None</td>
                  <td className="py-3 pr-4 font-mono text-xs">15 calls/day per IP (200/day global)</td>
                  <td className="py-3 pr-4 font-bold">$0</td>
                  <td className="py-3">
                    <a href="https://huggingface.co/spaces/tosinoye/bethelmind-ai-b2b-suite" target="_blank" rel="noopener noreferrer" className="text-[#00F2FE] hover:underline text-xs font-semibold">
                      Open Sandbox &rarr;
                    </a>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold">7-Day Evaluation Key</td>
                  <td className="py-3 pr-4 font-mono text-xs text-[#00F2FE]">bm_contrib_</td>
                  <td className="py-3 pr-4 font-mono text-xs">200 calls / 7 days (30 RPM)</td>
                  <td className="py-3 pr-4 font-bold">$0</td>
                  <td className="py-3">
                    <a href="mailto:tosin@bethelmindanalytics.com?subject=7-Day%20Eval%20Key%20Request%20(bm_contrib_)" className="text-[#00F2FE] hover:underline text-xs font-semibold">
                      Request Key &rarr;
                    </a>
                  </td>
                </tr>
                <tr className="bg-[#F59E0B]/5">
                  <td className="py-3 pr-4 font-bold text-[#F59E0B]">Pro API &amp; MCP</td>
                  <td className="py-3 pr-4 font-mono text-xs text-[#F59E0B]">bm_</td>
                  <td className="py-3 pr-4 font-mono text-xs">25,000 credits/mo &bull; 60 RPM</td>
                  <td className="py-3 pr-4 font-bold text-[#F59E0B]">$29/mo</td>
                  <td className="py-3">
                    <a href="https://selar.com/98i8q790p0" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline text-xs font-bold">
                      Checkout &rarr;
                    </a>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold">Enterprise Bundle</td>
                  <td className="py-3 pr-4 font-mono text-xs text-[#00F2FE]">bm_</td>
                  <td className="py-3 pr-4">Custom agency quota + priority SLA</td>
                  <td className="py-3 pr-4 font-bold">&#8358;650,000 / $499</td>
                  <td className="py-3">
                    <a href="mailto:tosin@bethelmindanalytics.com?subject=Enterprise%20Bundle%20Inquiry" className="text-[#00F2FE] hover:underline text-xs font-semibold">
                      Contact &rarr;
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400">
            Have an AppSumo or DealMirror code?{" "}
            <a href="https://api.bethelmindanalytics.com/redeem" target="_blank" rel="noopener noreferrer" className="text-[#00F2FE] hover:underline">
              Redeem it here &rarr;
            </a>
          </p>
        </section>

        {/* Interactive Sample Outputs */}
        <section id="samples" className="rounded-2xl border border-white/10 bg-[#0A0F1D] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold">Sample Outputs (0 Credits Used)</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Inspect representative JSON &amp; Markdown responses before calling the API.
              </p>
            </div>
            <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              STATIC PREVIEW
            </span>
          </div>
          <SuiteClient mode="samples" />
          <div className="pt-2 flex flex-wrap gap-3 text-xs border-t border-white/10">
            <a
              href="https://tosinoye-bethelmind-ai-b2b-suite.static.hf.space/samples/b2b_email_output_sample.csv"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-lg bg-[#F59E0B]/15 border border-[#F59E0B]/30 text-amber-200 hover:bg-[#F59E0B]/25 font-medium"
            >
              Download Excel B2B Email Output (.csv) &rarr;
            </a>
            <a
              href="https://tosinoye-bethelmind-ai-b2b-suite.static.hf.space/samples/seo_audit_summary_sample.md"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-lg bg-[#00F2FE]/15 border border-[#00F2FE]/30 text-sky-200 hover:bg-[#00F2FE]/25 font-medium"
            >
              Download Readable SEO Audit Summary (.md) &rarr;
            </a>
          </div>
        </section>

        {/* External Audits & Privacy/SLA */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-white/10 bg-[#0A0F1D] p-6 space-y-3">
            <h2 className="text-lg font-bold">Independent External Audits</h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <strong className="text-emerald-400">Qualys SSL Labs A+:</strong> Verified on both{" "}
                <code className="text-xs">esg.bethelmindanalytics.com</code> and{" "}
                <code className="text-xs">mcp.bethelmindanalytics.com</code>.
              </li>
              <li>
                <a
                  href="https://muse-automations.dev/club/#post-aadd6147-cc64-4a60-95f7-21ce43f61286"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00F2FE] hover:underline font-medium"
                >
                  Muse Automations Round 1 (EUDR GeoJSON — 5/5 fixes re-verified live) &rarr;
                </a>
              </li>
              <li>
                <a
                  href="https://muse-automations.dev/club/#post-b153a49b-216f-430e-8400-8ff615b3e804"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00F2FE] hover:underline font-medium"
                >
                  Muse Automations Round 2 (CBAM, Scope 3, B2B &amp; Security — 0 key leaks) &rarr;
                </a>
              </li>
              <li>
                <a
                  href="https://www.npmjs.com/package/n8n-nodes-b2b-verifier"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F59E0B] hover:underline font-medium"
                >
                  npm: n8n-nodes-b2b-verifier@1.0.3 (1,400+/wk downloads) &rarr;
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/ademolaaa/bethelmind-ai-b2b-esg-suite/tree/main/templates"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-300 hover:underline font-medium"
                >
                  Free 13-Template ESG &amp; Climate Library (361 verified formulas) &rarr;
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0A0F1D] p-6 space-y-3">
            <h2 className="text-lg font-bold">Data Privacy, Security &amp; SLA</h2>
            <ul className="space-y-2 text-sm text-slate-300 list-disc pl-5">
              <li><strong>Zero permanent payload retention:</strong> Uploaded email lists, HTML, and GeoJSON are processed in memory and not stored permanently.</li>
              <li><strong>SSRF protection:</strong> Public-host blocklists and safe redirect guards on crawler endpoints.</li>
              <li><strong>Key protection:</strong> <code>bm_</code> and <code>bm_contrib_</code> tokens are never echoed in validation errors (<code>[REDACTED_TOKEN]</code> guard).</li>
              <li><strong>Rate-limit transparency:</strong> Every MCP HTTP response emits <code>X-RateLimit-Limit</code>, <code>X-RateLimit-Window</code>, and <code>X-Quota-Scope</code>.</li>
            </ul>
          </div>
        </section>

        {/* Dedicated Tool Pages (Hub-and-Spoke Silo) */}
        <section className="rounded-2xl border border-white/10 bg-[#0A0F1D] p-6 space-y-4">
          <h2 className="text-lg font-bold">Dedicated Tool Specifications &amp; Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href="/tools/b2b-email-mx-spf-dmarc-checker"
              className="rounded-xl border border-white/10 bg-[#030712] p-4 hover:border-[#F59E0B]/50 transition space-y-1"
            >
              <div className="text-sm font-bold text-[#F59E0B]">
                5-Layer B2B Email Verifier (MX, SPF, DMARC &amp; No-MX Detection) &rarr;
              </div>
              <p className="text-xs text-slate-400">
                Inspect RFC-5322 syntax, disposable filtering, live DNS MX, SPF/DMARC policy parsing, and no-MX rejection rules.
              </p>
            </a>
            <a
              href="/tools/web-to-markdown-for-rag"
              className="rounded-xl border border-white/10 bg-[#030712] p-4 hover:border-[#00F2FE]/50 transition space-y-1"
            >
              <div className="text-sm font-bold text-[#00F2FE]">
                Web-to-Markdown Converter for RAG &amp; AI Agents &rarr;
              </div>
              <p className="text-xs text-slate-400">
                Strip scripts, stylesheets, navigation bars, and cookie banners into clean Markdown with SSRF protection.
              </p>
            </a>
          </div>
        </section>

        {/* Cross-link to ESG */}
        <section className="rounded-2xl border border-sky-500/30 bg-sky-950/20 p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-wider text-sky-400">Separate Compliance Workspace</div>
            <h2 className="text-lg font-bold mt-1">Need EU EUDR, CBAM XML, Scope 3, or World Bank ESF / IFC PS ESIA Screening?</h2>
            <p className="text-sm text-slate-300 mt-1">
              Keep your compliance team focused inside our dedicated ESG &amp; Safeguards workspace.
            </p>
          </div>
          <a
            href="/esg"
            className="px-5 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-sm"
          >
            Go to /esg &rarr;
          </a>
        </section>

        <footer className="border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <span>&copy; 2026 Bethelmind Analytics</span>
          <span>
            Support &amp; eval keys:{" "}
            <a href="mailto:tosin@bethelmindanalytics.com" className="text-[#00F2FE] hover:underline">
              tosin@bethelmindanalytics.com
            </a>
          </span>
        </footer>
      </div>
    </main>
  );
}
