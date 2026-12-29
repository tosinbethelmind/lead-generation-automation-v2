import Link from "next/link";

export interface ToolSpecRow {
  label: string;
  detail: string;
}

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolSiblingLink {
  href: string;
  title: string;
  description: string;
}

export interface ToolPageConfig {
  name: string;
  url: string;
  pillarLabel: string;
  pillarHref: "/suite" | "/esg";
  accentHex: string;
  h1: string;
  directAnswer: string;
  sandboxUrl: string;
  endpointText: string;
  specs: ToolSpecRow[];
  faqs: ToolFaq[];
  siblings: ToolSiblingLink[];
}

export default function ToolLandingPage({ config }: { config: ToolPageConfig }) {
  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: config.name,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any (HTTP REST & Streamable HTTP MCP)",
    url: config.url,
    offers: [
      {
        "@type": "Offer",
        name: "MCP Free Tier (15 calls/day per IP)",
        price: "0",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        name: "Pro API & MCP (25,000 credits/mo, 60 RPM)",
        price: "29",
        priceCurrency: "USD",
      },
    ],
    provider: {
      "@type": "Organization",
      name: "Bethelmind Analytics",
      url: "https://www.bethelmindanalytics.com",
      email: "tosin@bethelmindanalytics.com",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-[#030712] text-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="max-w-4xl mx-auto px-5 py-12 sm:py-16 space-y-10">
        <nav className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 text-xs font-semibold">
          <Link href={config.pillarHref} style={{ color: config.accentHex }} className="hover:underline">
            &larr; {config.pillarLabel}
          </Link>
          <div className="flex items-center gap-4 text-slate-400">
            <Link href="/" className="hover:text-slate-200">
              Home
            </Link>
            <Link href="/integrations" className="hover:text-slate-200">
              All Integrations
            </Link>
          </div>
        </nav>

        <section className="space-y-5">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-slate-50">
            {config.h1}
          </h1>
          <div className="rounded-xl border border-white/15 bg-[#0A0F1D] p-5 text-sm sm:text-base text-slate-200 leading-relaxed">
            {config.directAnswer}
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={config.sandboxUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-[#00F2FE] hover:bg-sky-300 text-slate-950 font-bold text-sm transition"
            >
              Try Live Sandbox Free &rarr;
            </a>
            <a
              href="https://selar.com/98i8q790p0"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-sm transition"
            >
              Get Pro API ($29/mo) &rarr;
            </a>
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#0A0F1D] p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-50">Key Checks &amp; Specifications</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-xs uppercase text-slate-400">
                  <th className="py-2 pr-4">Capability</th>
                  <th className="py-2">Behavior &amp; Guardrails</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {config.specs.map((row) => (
                  <tr key={row.label}>
                    <td className="py-2.5 pr-4 font-semibold text-slate-100 whitespace-nowrap">{row.label}</td>
                    <td className="py-2.5 text-slate-300">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 font-mono pt-1">
            Endpoint: {config.endpointText} &bull; Free tier: 15 MCP calls/day per IP &bull; Contact: tosin@bethelmindanalytics.com
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-50">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {config.faqs.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-white/10 bg-[#0A0F1D] p-5 space-y-1.5">
                <h3 className="text-sm sm:text-base font-semibold text-slate-100">{faq.question}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3 pt-2 border-t border-white/10">
          <h2 className="text-sm font-mono uppercase tracking-wider text-slate-400">Related Tools in This Suite</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {config.siblings.map((sib) => (
              <Link
                key={sib.href}
                href={sib.href}
                className="rounded-xl border border-white/10 bg-[#0A0F1D] p-4 hover:border-white/30 transition space-y-1"
              >
                <div className="text-sm font-bold text-slate-100">{sib.title} &rarr;</div>
                <div className="text-xs text-slate-400 leading-relaxed">{sib.description}</div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
