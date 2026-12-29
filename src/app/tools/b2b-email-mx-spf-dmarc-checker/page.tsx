import type { Metadata } from "next";
import ToolLandingPage from "../_ToolLandingPage";

const CANONICAL = "https://www.bethelmindanalytics.com/tools/b2b-email-mx-spf-dmarc-checker";
const TITLE = "5-Layer B2B Email Verifier (MX, SPF, DMARC & No-MX Detection) | Bethelmind Analytics";
const DESCRIPTION =
  "Verify B2B emails with RFC-5322 syntax, disposable domain filtering, live DNS MX, SPF/DMARC policy parsing, and accurate no-MX rejection via REST API & MCP.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    siteName: "Bethelmind Analytics",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function ToolPage() {
  return (
    <ToolLandingPage
      config={{
        name: "5-Layer B2B Email Verifier (MX, SPF, DMARC & No-MX Detection)",
        url: CANONICAL,
        pillarLabel: "Open B2B Suite (/suite)",
        pillarHref: "/suite",
        accentHex: "#F59E0B",
        h1: "5-Layer B2B Email Verifier (MX, SPF, DMARC & No-MX Detection)",
        directAnswer:
          "Bethelmind's 5-layer B2B Email Verifier checks RFC-5322 syntax, disposable inbox domains, live DNS MX records, SPF/DMARC policies (-all, ~all, p=reject), and optional SMTP probes. Domains with zero MX records return is_corporate: false, verdict: 'invalid', verdict_reason: 'no MX record found', and cap the deliverability score at 40 or below.",
        sandboxUrl: "https://huggingface.co/spaces/tosinoye/bethelmind-ai-b2b-suite",
        endpointText: "https://mcp.bethelmindanalytics.com/mcp (verify_b2b_email)",
        specs: [
          { label: "No-MX protection", detail: "Sets is_corporate: false and verdict_reason: 'no MX record found'." },
          { label: "SPF & DMARC policies", detail: "Returns exact spf_policy (-all / ~all) and dmarc_policy (p=reject / p=none)." },
          { label: "Disposable filter", detail: "Flags temporary inboxes like mailinator.com immediately." },
          { label: "Batch billing safety", detail: "Empty or invalid batch requests return ok: false and units_billed: 0." },
        ],
        faqs: [
          {
            question: "What happens if a domain has a valid SPF record but no MX record?",
            answer:
              "When DNS MX lookup returns zero MX records, the verifier sets is_corporate: false, verdict: 'invalid', verdict_reason: 'no MX record found', and caps the deliverability score at 40 or below so unroutable domains are never marked safe.",
          },
          {
            question: "Are empty or malformed batch verification requests billed?",
            answer:
              "No. Empty or invalid batch payloads return ok: false with units_billed: 0 so failed client calls never consume your bm_ credit balance.",
          },
          {
            question: "Can I use this inside n8n, Claude, or Cursor?",
            answer:
              "Yes. Install n8n-nodes-b2b-verifier from npm (1,400+/wk downloads) or connect Claude/Cursor directly to https://mcp.bethelmindanalytics.com/mcp using the verify_b2b_email tool.",
          },
        ],
        siblings: [
          {
            href: "/tools/web-to-markdown-for-rag",
            title: "Web-to-Markdown Converter for RAG",
            description: "Strip scripts, styles, nav bars, and footers into clean Markdown for LLM ingestion.",
          },
          {
            href: "/suite",
            title: "Full B2B & AI-Agent Suite",
            description: "Explore all 11 Remote MCP tools, SEO/GEO audits, and OpenAPI 3.1 endpoints.",
          },
        ],
      }}
    />
  );
}
