"use client";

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
    // ignore tracking failures
  }
}

export default function EsgClient() {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href="https://huggingface.co/spaces/tosinoye/bethelmind-esg-safeguard-pro"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("click_esg_sandbox", { page: "esg" })}
        className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold text-sm transition"
      >
        Open ESG Safeguard Pro Space &rarr;
      </a>
      <a
        href="https://selar.com/98i8q790p0"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("click_pro_checkout", { page: "esg" })}
        className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-sm transition"
      >
        Get Pro API ($29/mo) &rarr;
      </a>
      <a
        href="mailto:tosin@bethelmindanalytics.com?subject=ESG%20Batch%20Screening%20or%20Eval%20Key"
        onClick={() => trackEvent("click_esg_batch_inquiry", { page: "esg" })}
        className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-teal-400/30 text-teal-300 hover:bg-teal-500/10 font-semibold text-sm transition"
      >
        Batch Screening / Eval Key
      </a>
    </div>
  );
}
