import type { Metadata } from "next";
import ToolLandingPage from "../_ToolLandingPage";

const CANONICAL = "https://www.bethelmindanalytics.com/tools/wb-esf-esia-checklist";
const TITLE = "World Bank ESF (ESS1-10) & IFC PS (PS1-8) ESIA Pre-Screener | Bethelmind Analytics";
const DESCRIPTION =
  "Pre-screen ESIA PDFs and drafts against World Bank ESF (ESS1-10), IFC PS (PS1-8), AfDB ISS, and EBRD PR with negation-aware gap detection and downloadable .docx/.xlsx outputs.";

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
        name: "World Bank ESF (ESS1-10) & IFC PS (PS1-8) ESIA Pre-Screener",
        url: CANONICAL,
        pillarLabel: "Open Full ESG Hub (/esg)",
        pillarHref: "/esg",
        accentHex: "#2DD4BF",
        h1: "World Bank ESF (ESS1-10) & IFC PS (PS1-8) ESIA Pre-Screener",
        directAnswer:
          "Bethelmind's ESIA Pre-Screener runs separate World Bank ESF (ESS1-10) and IFC PS (PS1-8) 4-state applicability checks on disclosed or redacted drafts in seconds. It catches negated plans ('No RAP', 'no LMP', 'no BMP'), flags stubs under 1,200 characters as HOLD_INSUFFICIENT_EVIDENCE, and exports editable ESMP/ESAP .docx and 4-sheet GRM .xlsx starters.",
        sandboxUrl: "https://huggingface.co/spaces/tosinoye/bethelmind-esg-safeguard-pro",
        endpointText: "https://esg.bethelmindanalytics.com/v1/esia/screen",
        specs: [
          { label: "Separate matrices", detail: "WB ESF (ESS1-10) and IFC PS (PS1-8) evaluated independently." },
          { label: "Negation-aware rules", detail: "'No RAP', 'no LMP', 'no BMP' flagged as gaps, never documented." },
          { label: "Stub-doc safety", detail: "Texts < 1,200 chars return HOLD_INSUFFICIENT_EVIDENCE (LOW confidence)." },
          { label: "National law deltas", detail: "Built-in crosswalk checks for Nigeria, Ghana, and Kenya." },
          { label: "Scope disclosure", detail: "Preliminary rule-based screening only — NOT World Bank or IFC certification." },
        ],
        faqs: [
          {
            question: "Is this World Bank or IFC certified approval?",
            answer:
              "No. All outputs are AI-assisted, rule-based preliminary screenings — NOT World Bank, IFC, AfDB, or EU institutional approval or certification. Qualified E&S specialist review and sign-off remain mandatory.",
          },
          {
            question: "What happens if an uploaded ESIA draft is too short or a scanned PDF?",
            answer:
              "Inputs under 1,200 extracted characters automatically return HOLD_INSUFFICIENT_EVIDENCE with LOW confidence rather than guessing compliance. Scanned image-only PDFs must be OCR-processed first.",
          },
          {
            question: "How does negation-aware gap detection avoid false positives?",
            answer:
              "Phrases such as 'No RAP prepared', 'no LMP', or 'no BMP' are explicitly parsed as negated/missing controls so they are flagged as gaps rather than counted as documented plans.",
          },
        ],
        siblings: [
          {
            href: "/tools/eudr-geojson-validator",
            title: "EU EUDR GeoJSON Validator",
            description: "Validate and auto-repair polygons for EU TRACES NT ring closure and 6-decimal precision.",
          },
          {
            href: "/tools/eu-cbam-xml-generator",
            title: "EU CBAM XML Starter Generator",
            description: "Generate starter_cbam_snippet XML with normalized 8-digit CN codes and 4-decimal rounding.",
          },
        ],
      }}
    />
  );
}
