import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/_archive/", "/admin/", "/api/private/"],
      },
      {
        userAgent: [
          "OAI-SearchBot",
          "GPTBot",
          "ClaudeBot",
          "PerplexityBot",
          "Google-Extended",
          "Applebot-Extended",
        ],
        allow: ["/", "/suite", "/esg", "/blog", "/llms.txt", "/tools/"],
        disallow: ["/_archive/", "/admin/"],
      },
    ],
    sitemap: "https://www.bethelmindanalytics.com/sitemap.xml",
    host: "https://www.bethelmindanalytics.com",
  };
}
