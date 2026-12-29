import type { MetadataRoute } from "next";

const BASE = "https://www.bethelmindanalytics.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE}/suite`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${BASE}/esg`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${BASE}/integrations`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/blog`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    // Uncomment each programmatic tool page as you publish it:
    // { url: `${BASE}/tools/eudr-geojson-validator`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    // { url: `${BASE}/tools/eu-cbam-xml-generator`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    // { url: `${BASE}/tools/wb-esf-esia-checklist`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    // { url: `${BASE}/tools/b2b-email-mx-spf-dmarc-checker`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    // { url: `${BASE}/tools/web-to-markdown-for-rag`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
  ];
}
