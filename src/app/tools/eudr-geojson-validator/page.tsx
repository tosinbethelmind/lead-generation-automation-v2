import type { Metadata } from "next";
import ToolLandingPage from "../_ToolLandingPage";

const CANONICAL = "https://www.bethelmindanalytics.com/tools/eudr-geojson-validator";
const TITLE = "EU EUDR TRACES NT GeoJSON Validator & Auto-Repair | Bethelmind Analytics";
const DESCRIPTION =
  "Validate and auto-repair QGIS, KML, and GeoJSON polygons for EU EUDR TRACES NT: ring closure, self-intersections, 6-decimal precision, and cattle Point rules.";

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
        name: "EU EUDR TRACES NT GeoJSON Validator & Auto-Repair",
        url: CANONICAL,
        pillarLabel: "Open Full ESG Hub (/esg)",
        pillarHref: "/esg",
        accentHex: "#2DD4BF",
        h1: "EU EUDR TRACES NT GeoJSON Validator & Auto-Repair",
        directAnswer:
          "Bethelmind's EUDR GeoJSON Validator checks uploaded polygons against EU TRACES NT and Regulation (EU) 2025/2650 geometry rules in seconds — fixing unclosed rings, self-intersecting bow-ties, and 6-decimal precision ahead of the December 30, 2026 (Large & Medium Operators) and June 30, 2027 (SMEs) deadlines. Geometry/schema check only (deforestation_screening_performed: false).",
        sandboxUrl: "https://huggingface.co/spaces/tosinoye/bethelmind-esg-safeguard-pro",
        endpointText: "https://esg.bethelmindanalytics.com/v1/eudr/validate-polygon",
        specs: [
          { label: "Regulation (EU) 2025/2650", detail: "Large & Medium Operators: December 30, 2026 | Micro & Small Enterprises (SMEs): June 30, 2027." },
          { label: "Ring closure", detail: "Flags open rings when auto_repair=false; closes cleanly when auto_repair=true." },
          { label: "Self-intersections", detail: "Detects bow-ties and returns split MultiPolygon parts with before/after area." },
          { label: "Decimal precision", detail: "Checks >= 6 decimals for EU TRACES NT and warns on low coordinate significance." },
          { label: "Commodity & area rules", detail: "Plots > 4 ha require Polygon; <= 4 ha allow Point; cattle = Point; rejects LineString / GeometryCollection." },
          { label: "Payload guard", detail: "25 MB single-payload limit with explicit deforestation_screening_performed: false." },
        ],
        faqs: [
          {
            question: "Does this perform satellite deforestation screening?",
            answer:
              "No. The validator explicitly returns deforestation_screening_performed: false. It validates and auto-repairs GeoJSON geometry and schema for EU TRACES NT ingestion; satellite forest-cover or cutoff-date screening must be run separately.",
          },
          {
            question: "What happens when a polygon has a self-intersecting bow-tie or open ring?",
            answer:
              "With auto_repair=true, open polygon rings are closed and self-intersecting geometries are split into valid MultiPolygon parts with before/after area metrics. With auto_repair=false, issues are flagged without modifying coordinates.",
          },
          {
            question: "How are cattle plots handled under EU EUDR rules?",
            answer:
              "For cattle commodities, the validator enforces Point geometry, whereas crops such as cocoa, coffee, palm oil, rubber, soy, and wood require closed Polygon or MultiPolygon plots with >= 6 decimal places.",
          },
        ],
        siblings: [
          {
            href: "/tools/eu-cbam-xml-generator",
            title: "EU CBAM XML Starter Generator",
            description: "Generate starter_cbam_snippet XML with normalized 8-digit CN codes and 4-decimal emission rounding.",
          },
          {
            href: "/tools/wb-esf-esia-checklist",
            title: "WB ESF & IFC PS ESIA Pre-Screener",
            description: "Run rule-based ESS1-10 and PS1-8 pre-screening with negation-aware gap detection.",
          },
        ],
      }}
    />
  );
}
