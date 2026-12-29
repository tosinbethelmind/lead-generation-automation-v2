import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Bethelmind B2B Growth, SEO/GEO & AI-Agent API Suite";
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
          background: "linear-gradient(135deg, #030712 0%, #0f172a 65%, #1e293b 100%)",
          padding: 64,
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#F59E0B" }}>BETHELMIND ANALYTICS</div>
          <div style={{ fontSize: 22, color: "#4ade80", border: "2px solid #166534", padding: "8px 18px", borderRadius: 999 }}>
            Qualys SSL Labs A+
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 62, fontWeight: 800, lineHeight: 1.08 }}>
            B2B Growth, SEO/GEO &amp; AI-Agent API Suite
          </div>
          <div style={{ fontSize: 28, color: "#cbd5e1" }}>
            5-Layer Email Verifier &bull; SEO/GEO Audit &bull; Web-to-Markdown &bull; 11 Remote MCP Tools
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#38bdf8" }}>
          <span>bethelmindanalytics.com/suite</span>
          <span style={{ color: "#F59E0B", fontWeight: 700 }}>Free 15/day MCP &bull; Pro $29/mo</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
