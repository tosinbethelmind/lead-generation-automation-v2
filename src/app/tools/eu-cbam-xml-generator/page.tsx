import type { Metadata } from "next";
import ToolLandingPage from "../_ToolLandingPage";

const CANONICAL = "https://www.bethelmindanalytics.com/tools/eu-cbam-xml-generator";
const TITLE = "EU CBAM XML Starter Generator & CN-8 Validator | Bethelmind Analytics";
const DESCRIPTION =
  "Generate starter EU CBAM XML snippets with normalized 8-digit CN codes, negative-emission rejection, 4-decimal rounding, and XML escaping.";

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
        name: "EU CBAM XML Starter Generator & CN-8 Validator",
        url: CANONICAL,
        pillarLabel: "Open Full ESG Hub (/esg)",
        pillarHref: "/esg",
        accentHex: "#2DD4BF",
        h1: "EU CBAM XML Starter Generator & CN-8 Validator",
        directAnswer:
          "Bethelmind's EU CBAM XML Generator produces a clean starter XML snippet (starter_cbam_snippet) with normalized 8-digit CN codes, 4-decimal emissions, and 2026+ definitive-phase optional fields (reporting_period, declarant_eori, goods_mass_tonnes auto-computing SpecificEmbeddedEmissions in tCO2e/t, carbon_price_paid_origin_eur, and indicative €70.00 default eu_ets_price_eur_per_tco2e). Starter snippet & indicative estimate only — verify official weekly EU ETS prices before filing.",
        sandboxUrl: "https://huggingface.co/spaces/tosinoye/bethelmind-esg-safeguard-pro",
        endpointText: "https://mcp.bethelmindanalytics.com/mcp (generate_eu_cbam_xml)",
        specs: [
          { label: "CN-8 normalization", detail: "Converts '7208 51 00' and '7208.51.00' cleanly to '72085100'." },
          { label: "2026+ definitive fields", detail: "Optional reporting_period, declarant_eori, and goods_mass_tonnes (auto-computes SpecificEmbeddedEmissions in tCO2e/t)." },
          { label: "Carbon & ETS pricing", detail: "Supports carbon_price_paid_origin_eur and eu_ets_price_eur_per_tco2e (indicative reference benchmark default €70.00)." },
          { label: "Negative emission guard", detail: "Rejects embedded_emissions_tco2e < 0 with a clear validation error." },
          { label: "XML escaping & redaction", detail: "Escapes &, <, >, quotes in emitter_id and masks accidental bm_* tokens as [REDACTED_TOKEN]." },
        ],
        faqs: [
          {
            question: "Is the generated XML ready for direct EU CBAM Transitional Registry submission?",
            answer:
              "No. The endpoint returns a clearly labeled starter_cbam_snippet for developer and consultant workflows. You must merge reporting period, declarant EORI, installation metadata, and goods mass before final EU registry filing.",
          },
          {
            question: "How are 8-digit EU Combined Nomenclature (CN) codes validated?",
            answer:
              "Spaces and dots are stripped (for example '7208 51 00' or '7208.51.00' becomes '72085100'), and the normalized value must match an 8-digit numeric CN code.",
          },
          {
            question: "What happens if negative embedded emissions or an API key are passed by mistake?",
            answer:
              "Negative embedded_emissions_tco2e values are rejected with a 422 validation error, and any accidental bm_ or bm_contrib_ key inside cn_code input is redacted as [REDACTED_TOKEN].",
          },
        ],
        siblings: [
          {
            href: "/tools/eudr-geojson-validator",
            title: "EU EUDR GeoJSON Validator",
            description: "Validate and auto-repair polygons for EU TRACES NT ring closure and 6-decimal precision.",
          },
          {
            href: "/tools/wb-esf-esia-checklist",
            title: "WB ESF & IFC PS ESIA Pre-Screener",
            description: "Pre-screen ESIA drafts against World Bank ESF (ESS1-10) and IFC PS (PS1-8).",
          },
        ],
      }}
    />
  );
}
