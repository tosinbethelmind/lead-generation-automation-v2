import type { Metadata } from "next";
import EsgClient from "./EsgClient";

export const metadata: Metadata = {
  title: "Bethelmind ESG & World Bank ESF / IFC PS Safeguards Screening API",
  description:
    "AI-assisted, rule-based pre-screening for World Bank ESF (ESS1-10), IFC PS (PS1-8), AfDB ISS, EBRD PR, EU EUDR TRACES NT GeoJSON, EU CBAM XML, and Scope 3 Carbon. TLS A+ verified.",
  alternates: { canonical: "https://www.bethelmindanalytics.com/esg" },
  openGraph: {
    title: "Bethelmind ESG & World Bank ESF / IFC PS Safeguards Screening",
    description:
      "Fast first-pass gap-hunting, page-cited quotes, ESMP/ESAP .docx & 4-sheet GRM .xlsx exports, plus EU EUDR & CBAM validation.",
    url: "https://www.bethelmindanalytics.com/esg",
    siteName: "Bethelmind Analytics",
    type: "website",
  },
};

export default function EsgPage() {
  return (
    <main className="min-h-screen bg-[#030712] text-slate-50">
      <div className="max-w-6xl mx-auto px-5 py-12 sm:py-16 space-y-12">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center font-bold text-xs text-teal-300">
              ESG
            </span>
            <div>
              <div className="font-bold text-sm">Bethelmind Safeguards Intelligence</div>
              <div className="text-xs text-slate-400 font-mono">Qualys SSL Labs A+ &bull; 20 OpenAPI Endpoints</div>
            </div>
          </div>
          <nav className="flex items-center gap-4 text-xs font-semibold text-slate-300">
            <a href="https://esg.bethelmindanalytics.com/docs" target="_blank" rel="noopener noreferrer" className="hover:text-teal-300">
              ESG API Docs
            </a>
            <a href="/suite" className="hover:text-teal-300">
              B2B &amp; AI-Agent Suite &rarr;
            </a>
          </nav>
        </header>

        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-400/30 text-teal-300 text-xs font-mono">
            For E&amp;S Safeguards Consultants, Boutique Firms, PMUs &amp; EU Exporters
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight max-w-4xl">
            Pre-Screen ESIA Reports, EUDR GeoJSON &amp; CBAM XML{" "}
            <span className="text-teal-300">in Seconds — Not Days.</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Built to handle the tedious first 60–70% of safeguard gap-hunting and template formatting so your specialists focus on field judgment and sign-off.
          </p>

          <EsgClient />

          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-4 text-xs text-amber-200 max-w-3xl leading-relaxed">
            <strong>Important Scope Disclosure (ISEP / IAIA 2025–2026):</strong> All ESIA, EUDR, and CBAM outputs are{" "}
            <strong>AI-assisted / rule-based preliminary screenings</strong> — NOT World Bank, IFC, AfDB, or EU institutional approval or certification. Qualified human specialist review and sign-off remain mandatory.
          </div>

          <div className="rounded-xl border border-teal-400/30 bg-teal-950/20 p-4 text-xs text-teal-100 max-w-3xl leading-relaxed space-y-1">
            <div>
              <strong>EU EUDR Deadlines — Regulation (EU) 2025/2650:</strong> Large &amp; Medium Operators:{" "}
              <strong>December 30, 2026</strong> &bull; Micro &amp; Small Enterprises (SMEs):{" "}
              <strong>June 30, 2027</strong>.
            </div>
            <div className="text-teal-200/90">
              Geometry rule: plots <code>&gt; 4 ha</code> require Polygon; <code>&lt;= 4 ha</code> allow Point;{" "}
              <code>cattle = Point</code>. Geometry/schema check only (<code>deforestation_screening_performed: false</code>).
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-white/10 bg-[#0A0F1D] p-6 space-y-3">
            <h2 className="text-lg font-bold text-teal-300">WB ESF / IFC PS / AfDB / EBRD ESIA Screener</h2>
            <ul className="space-y-2 text-sm text-slate-300 list-disc pl-5">
              <li>Separate 4-state matrices: <strong>WB ESF (ESS1–10)</strong> &amp; <strong>IFC PS (PS1–8)</strong> + AfDB ISS / EBRD PR crosswalk.</li>
              <li>Negation-aware controls (<code>&quot;No RAP&quot;</code>, <code>&quot;no LMP&quot;</code>, <code>&quot;no BMP&quot;</code> are flagged as gaps, not documented).</li>
              <li>National-law delta checks (Nigeria, Ghana, Kenya), contradiction detection, GBV/SEA/SH pathway &amp; ESS5 audits.</li>
              <li>Stub-document guard: inputs under <code>1,200</code> chars return <code>HOLD_INSUFFICIENT_EVIDENCE</code> (LOW confidence).</li>
              <li>Exports editable <strong>ESMP/ESAP <code>.docx</code></strong> (indicative USD costs + EPC clauses) &amp; <strong>4-sheet GRM <code>.xlsx</code></strong>.</li>
            </ul>
            <div className="pt-2 flex flex-wrap gap-2 text-xs">
              <a
                href="https://tosinoye-bethelmind-ai-b2b-suite.static.hf.space/samples/Bethelmind_WB_ESF_4Sheet_GRM_Template_2026.xlsx"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-teal-500/15 border border-teal-400/30 text-teal-200 hover:bg-teal-500/25 font-medium"
              >
                Download 4-Sheet GRM Workbook (.xlsx) &rarr;
              </a>
              <a
                href="https://tosinoye-bethelmind-ai-b2b-suite.static.hf.space/samples/Bethelmind_Sample_ESMP_ESAP_Matrix.docx"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-teal-500/15 border border-teal-400/30 text-teal-200 hover:bg-teal-500/25 font-medium"
              >
                Download Sample ESMP/ESAP Matrix (.docx) &rarr;
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0A0F1D] p-6 space-y-3">
            <h2 className="text-lg font-bold text-[#F59E0B]">EU EUDR TRACES NT, CBAM XML &amp; Scope 3</h2>
            <ul className="space-y-2 text-sm text-slate-300 list-disc pl-5">
              <li><strong>EUDR GeoJSON Validator (Reg. (EU) 2025/2650):</strong> Ring closure, self-intersection auto-repair, 6-decimal check, <code>&gt; 4 ha</code> Polygon / <code>&lt;= 4 ha</code> Point / <code>cattle = Point</code>, 25 MB guard. Clearly returns <code>deforestation_screening_performed: false</code>.</li>
              <li><strong>EU CBAM XML Starter (2026+ Definitive Phase):</strong> Validates emitter ID, &gt;=0 emissions (4-decimal rounding), normalized 8-digit CN codes (<code>starter_cbam_snippet</code>), plus optional <code>reporting_period</code>, <code>declarant_eori</code>, <code>goods_mass_tonnes</code> (auto-computes <code>SpecificEmbeddedEmissions</code> in <code>tCO2e/t</code>), <code>carbon_price_paid_origin_eur</code>, and <code>eu_ets_price_eur_per_tco2e</code> (default benchmark <code>€70.00</code>). Verify official weekly EU ETS prices before filing.</li>
              <li><strong>Scope 3 Carbon:</strong> 7 category base factors &times; 7 regional multipliers; rejects negative spend &amp; unknown categories.</li>
              <li><strong>Audited Live:</strong> Muse Automations Round 1 &amp; Round 2 both re-verified live (0 key leaks).</li>
            </ul>
            <div className="pt-2 flex flex-wrap gap-2 text-xs">
              <a
                href="https://tosinoye-bethelmind-ai-b2b-suite.static.hf.space/samples/eudr_plain_english_summary.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-[#F59E0B]/15 border border-[#F59E0B]/30 text-amber-200 hover:bg-[#F59E0B]/25 font-medium"
              >
                Download Plain-English EUDR Summary (.txt) &rarr;
              </a>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#0A0F1D] p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-white/10 p-4 bg-[#030712]">
            <div className="text-xs font-mono text-teal-300">Self-Serve Evaluation</div>
            <div className="text-2xl font-bold mt-1">$0</div>
            <p className="text-xs text-slate-400 mt-1">Downloadable sample inputs/outputs + 15 free MCP calls/day per IP.</p>
          </div>
          <div className="rounded-xl border border-[#F59E0B]/40 p-4 bg-[#F59E0B]/5">
            <div className="text-xs font-mono text-[#F59E0B]">Pro API Key (bm_)</div>
            <div className="text-2xl font-bold mt-1">$29/mo</div>
            <p className="text-xs text-slate-300 mt-1">25,000 credits/mo at 60 RPM via Selar checkout.</p>
          </div>
          <div className="rounded-xl border border-white/10 p-4 bg-[#030712]">
            <div className="text-xs font-mono text-sky-400">Batch Screening Turnaround</div>
            <div className="text-2xl font-bold mt-1">$250&ndash;$500</div>
            <p className="text-xs text-slate-400 mt-1">24-hour pre-submission gap report on public/redacted ESIAs or plot batches.</p>
          </div>
        </section>

        {/* Dedicated ESG Tool Pages (Hub-and-Spoke Silo) */}
        <section className="rounded-2xl border border-white/10 bg-[#0A0F1D] p-6 space-y-4">
          <h2 className="text-lg font-bold">Dedicated ESG &amp; Safeguards Tool Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href="/tools/eudr-geojson-validator"
              className="rounded-xl border border-white/10 bg-[#030712] p-4 hover:border-teal-400/50 transition space-y-1"
            >
              <div className="text-sm font-bold text-teal-300">
                EU EUDR TRACES NT GeoJSON Validator &rarr;
              </div>
              <p className="text-xs text-slate-400">
                Auto-repair ring closure, self-intersections, and 6-decimal precision (deforestation_screening_performed: false).
              </p>
            </a>
            <a
              href="/tools/eu-cbam-xml-generator"
              className="rounded-xl border border-white/10 bg-[#030712] p-4 hover:border-[#F59E0B]/50 transition space-y-1"
            >
              <div className="text-sm font-bold text-[#F59E0B]">
                EU CBAM XML Starter Generator &rarr;
              </div>
              <p className="text-xs text-slate-400">
                Generate starter_cbam_snippet XML with normalized 8-digit CN codes and 4-decimal emission rounding.
              </p>
            </a>
            <a
              href="/tools/wb-esf-esia-checklist"
              className="rounded-xl border border-white/10 bg-[#030712] p-4 hover:border-sky-400/50 transition space-y-1"
            >
              <div className="text-sm font-bold text-sky-300">
                WB ESF &amp; IFC PS ESIA Pre-Screener &rarr;
              </div>
              <p className="text-xs text-slate-400">
                Negation-aware ESS1&ndash;10 &amp; PS1&ndash;8 gap checks with ESMP .docx and 4-sheet GRM .xlsx exports.
              </p>
            </a>
          </div>
        </section>

        <footer className="border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <span>&copy; 2026 Bethelmind Analytics</span>
          <span>
            Eval keys &amp; white-label:{" "}
            <a href="mailto:tosin@bethelmindanalytics.com" className="text-teal-300 hover:underline">
              tosin@bethelmindanalytics.com
            </a>
          </span>
        </footer>
      </div>
    </main>
  );
}
