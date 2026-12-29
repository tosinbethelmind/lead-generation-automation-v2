import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Bethelmind ESG & World Bank ESF / IFC PS Safeguards Screening";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #030712 0%, #042f2e 65%, #0f172a 100%)",
          padding: 64,
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#2dd4bf" }}>BETHELMIND SAFEGUARDS</div>
          <div style={{ fontSize: 22, color: "#4ade80", border: "2px solid #166534", padding: "8px 18px", borderRadius: 999 }}>
            20 OpenAPI Paths &bull; TLS A+
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.08 }}>
            WB ESF, IFC PS, EUDR &amp; CBAM Pre-Screening
          </div>
          <div style={{ fontSize: 28, color: "#cbd5e1" }}>
            ESS1-10 &amp; PS1-8 Matrices &bull; ESMP/ESAP .docx &bull; 4-Sheet GRM .xlsx &bull; 6-Dec GeoJSON
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#2dd4bf" }}>
          <span>bethelmindanalytics.com/esg</span>
          <span style={{ color: "#F59E0B", fontWeight: 700 }}>Preliminary Screening &bull; Free Samples</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
