"use client";

import React, { useState } from "react";

type TabKey = "curl" | "mcp" | "output";

const SNIPPETS: Record<TabKey, string> = {
  curl: `curl -X POST "https://api.bethelmindanalytics.com/v1/verify-email" \\
  -H "Authorization: Bearer bm_your_api_key" \\
  -H "Content-Type: application/json" \\
  -d '{"email": "ops@company.com"}'`,
  mcp: `{
  "mcpServers": {
    "bethelmind": {
      "type": "streamable-http",
      "url": "https://mcp.bethelmindanalytics.com/mcp"
    }
  }
}`,
  output: `{
  "email": "ops@company.com",
  "status": "SAFE_TO_SEND",
  "mx_valid": true,
  "spf_present": true,
  "dmarc_policy": "reject",
  "disposable": false,
  "role_account": true
}`,
};

export default function HomeCodeTabs() {
  const [tab, setTab] = useState<TabKey>("curl");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SNIPPETS[tab]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0A0F1D] overflow-hidden shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/10 bg-[#060A14]">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="API and MCP code examples">
          {(
            [
              { id: "curl", label: "cURL" },
              { id: "mcp", label: "MCP JSON" },
              { id: "output", label: "Sample Output" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition ${
                tab === item.id
                  ? "bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/40"
                  : "text-slate-400 hover:text-slate-200 border border-transparent"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 transition"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="p-4 sm:p-5 text-xs sm:text-sm font-mono text-slate-200 overflow-x-auto leading-relaxed">
        <code>{SNIPPETS[tab]}</code>
      </pre>
    </div>
  );
}
