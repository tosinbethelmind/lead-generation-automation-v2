import type { Metadata } from "next";
import ToolLandingPage from "../_ToolLandingPage";

const CANONICAL = "https://www.bethelmindanalytics.com/tools/web-to-markdown-for-rag";
const TITLE = "Web-to-Markdown Converter for RAG & AI Agents | Bethelmind Analytics";
const DESCRIPTION =
  "Convert noisy HTML webpages into clean, RAG-ready Markdown by stripping scripts, styles, navigation, cookie banners, and footers.";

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
        name: "Web-to-Markdown Converter for RAG & AI Agents",
        url: CANONICAL,
        pillarLabel: "Open B2B Suite (/suite)",
        pillarHref: "/suite",
        accentHex: "#F59E0B",
        h1: "Web-to-Markdown Converter for RAG & AI Agents",
        directAnswer:
          "Bethelmind's Web-to-Markdown tool transforms cluttered web pages into clean, structured Markdown optimized for RAG pipelines and LLM context windows. It strips scripts, stylesheets, navigation bars, cookie banners, and footers automatically so AI agents receive focused semantic content with .md download support.",
        sandboxUrl: "https://huggingface.co/spaces/tosinoye/bethelmind-ai-b2b-suite",
        endpointText: "https://api.bethelmindanalytics.com/docs",
        specs: [
          { label: "Noise stripping", detail: "Removes scripts, inline CSS, nav bars, cookie banners, and footers." },
          { label: "Clean Markdown", detail: "Preserves headings, lists, links, and code blocks for RAG chunking." },
          { label: "SSRF-safe fetching", detail: "Blocks private/localhost IPs and unsafe redirects." },
          { label: "Free preview", detail: "Downloadable raw HTML vs. Markdown sample files (0 credits)." },
        ],
        faqs: [
          {
            question: "Does the Web-to-Markdown fetcher protect against SSRF attacks?",
            answer:
              "Yes. Target URLs are validated to block localhost, loopback, link-local metadata endpoints, and private RFC-1918 IP ranges before fetching.",
          },
          {
            question: "What HTML elements are stripped before Markdown conversion?",
            answer:
              "Scripts, inline styles, navigation menus, cookie consent banners, and repetitive footer blocks are removed while preserving headings, lists, tables, links, and code blocks.",
          },
          {
            question: "How can AI agents call Web-to-Markdown automatically?",
            answer:
              "Connect any MCP-compatible client to https://mcp.bethelmindanalytics.com/mcp or call the REST API documented at https://api.bethelmindanalytics.com/docs with a bm_ key.",
          },
        ],
        siblings: [
          {
            href: "/tools/b2b-email-mx-spf-dmarc-checker",
            title: "5-Layer B2B Email Verifier",
            description: "Check RFC-5322 syntax, disposable domains, live DNS MX, SPF/DMARC, and no-MX status.",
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
