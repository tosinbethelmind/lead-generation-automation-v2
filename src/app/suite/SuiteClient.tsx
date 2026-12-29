"use client";

import { useState } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

function trackEvent(eventName: string, meta?: Record<string, string>) {
  try {
    window.gtag?.("event", eventName, meta || {});
    window.fbq?.("trackCustom", eventName, meta || {});
  } catch {
    // ignore tracking failures (adblockers / consent not granted)
  }
}

const MCP_SNIPPET = `{
  "mcpServers": {
    "bethelmind-ai-b2b-suite": {
      "transport": "streamable-http",
      "url": "https://mcp.bethelmindanalytics.com/mcp"
    }
  }
}`;

const SAMPLES: Record<string, { label: string; body: string }> = {
  email: {
    label: "B2B Email Verification (Corporate / No-MX / Disposable)",
    body: JSON.stringify(
      [
        {
          email: "dave@siemens.com",
          has_mx: true,
          is_corporate: true,
          spf_policy: "-all",
          dmarc_policy: "p=reject",
          score: 100,
          verdict: "valid_corporate",
          verdict_reason: null,
        },
        {
          email: "team@daybranch.com",
          has_mx: false,
          is_corporate: false,
          spf_policy: "-all",
          dmarc_policy: "p=reject",
          score: 40,
          verdict: "invalid",
          verdict_reason: "no MX record found",
        },
        {
          email: "temp@mailinator.com",
          is_disposable: true,
          is_corporate: false,
          score: 45,
          verdict: "invalid",
          verdict_reason: "disposable email domain",
        },
      ],
      null,
      2
    ),
  },
  seo: {
    label: "SEO / SSL / GEO Readiness Audit",
    body: JSON.stringify(
      {
        url: "https://example-company.com",
        ssl: { valid: true, tls_grade_hint: "TLS 1.3", days_until_expiry: 184 },
        seo_meta: { title_present: true, meta_description_present: true, open_graph_present: true, h1_count: 1 },
        crawl_discovery: { robots_txt_found: true, sitemap_xml_found: true, llms_txt_found: true },
        ssrf_protection: "passed_public_host_check",
        score: 92,
      },
      null,
      2
    ),
  },
  md: {
    label: "Web-to-Markdown Output (Clean RAG Chunk)",
    body: `# Simple, Transparent API Pricing\n\nVerify B2B leads, audit domains, and extract clean Markdown for AI agents.\n\n- **Free Tier:** 15 MCP calls/day per IP\n- **Pro Plan ($29/mo):** 25,000 credits/mo at 60 RPM\n\n/* Scripts, styles, nav & cookie banner stripped for cleaner RAG context */`,
  },
};

export default function SuiteClient({ mode }: { mode: "hero" | "samples" }) {
  const [copied, setCopied] = useState(false);
  const [active, setActive] = useState<string>("email");

  if (mode === "hero") {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap gap-3">
          <a
            href="https://selar.com/98i8q790p0"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("click_pro_checkout", { page: "suite" })}
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-sm transition"
          >
            Start Pro &mdash; $29/mo (25,000 credits) &rarr;
          </a>
          <a
            href="https://huggingface.co/spaces/tosinoye/bethelmind-ai-b2b-suite"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("click_hf_sandbox", { page: "suite" })}
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-100 font-semibold text-sm transition"
          >
            Try Live Sandbox Free
          </a>
          <a
            href="mailto:tosin@bethelmindanalytics.com?subject=7-Day%20Eval%20Key%20Request%20(bm_contrib_)"
            onClick={() => trackEvent("click_eval_key_request", { page: "suite" })}
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-[#00F2FE]/30 text-[#00F2FE] hover:bg-[#00F2FE]/10 font-semibold text-sm transition"
          >
            Request 7-Day Eval Key (200 calls)
          </a>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0A0F1D] p-4 max-w-2xl">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-mono text-slate-400">1-Line Remote MCP Config (Claude / Cursor / Windsurf)</span>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard?.writeText(MCP_SNIPPET);
                setCopied(true);
                trackEvent("copy_mcp_config", { page: "suite" });
                setTimeout(() => setCopied(false), 1800);
              }}
              className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#1e293b] hover:bg-[#334155] text-slate-100"
            >
              {copied ? "Copied!" : "Copy JSON"}
            </button>
          </div>
          <pre className="text-xs text-[#00F2FE] overflow-x-auto leading-relaxed">{MCP_SNIPPET}</pre>
        </div>
      </div>
    );
  }

  const current = SAMPLES[active];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {Object.entries(SAMPLES).map(([key, item]) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setActive(key);
              trackEvent("preview_sample", { page: "suite", sample: key });
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
              active === key
                ? "bg-[#00F2FE]/15 border-[#00F2FE] text-[#00F2FE]"
                : "bg-[#1e293b]/70 border-white/10 text-slate-300 hover:bg-[#1e293b]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <pre className="rounded-xl bg-[#020617] border border-white/10 p-4 text-xs text-slate-200 overflow-x-auto max-h-80 leading-relaxed">
        {current.body}
      </pre>
    </div>
  );
}
