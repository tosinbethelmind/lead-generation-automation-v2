import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "../styles/tokens.css";
import "../styles/glass.css";
import "./globals.css";
import DbHealthCheck from "@/components/DbHealthCheck";
import MicrosoftClarity from "@/components/MicrosoftClarity";
import GoogleTrackingProvider from "@/components/commerce/GoogleTrackingProvider";
import { ThemeProvider } from "./ThemeContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#030712",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Bethelmind Analytics | B2B Growth APIs, Remote MCP & EU ESG / ESIA Screening",
  description:
    "Production REST APIs and an 11-tool Remote MCP server for 5-layer B2B email verification, SEO/GEO audits, RAG-ready Web-to-Markdown, EU EUDR/CBAM validation, and World Bank ESF / IFC PS ESIA screening.",
  metadataBase: new URL("https://www.bethelmindanalytics.com"),
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Bethelmind Analytics",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/icons/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
  alternates: {
    canonical: "https://www.bethelmindanalytics.com",
  },
  keywords: [
    "B2B email verification API",
    "Remote MCP server",
    "SEO GEO readiness audit API",
    "Web to Markdown RAG API",
    "EU EUDR GeoJSON validator",
    "EU CBAM XML generator",
    "World Bank ESF ESIA screening",
    "IFC Performance Standards pre-screening",
    "n8n-nodes-b2b-verifier",
    "Bethelmind Analytics",
  ],
  authors: [{ name: "Bethelmind Analytics", url: "https://www.bethelmindanalytics.com" }],
  creator: "Bethelmind Analytics",
  publisher: "Bethelmind Analytics",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Bethelmind Analytics — B2B Growth APIs, Remote MCP & EU ESG / ESIA Screening",
    description:
      "Deterministic 5-layer B2B email verification, SEO/GEO audits, RAG Web-to-Markdown, and AI-assisted EU EUDR, CBAM & World Bank ESF / IFC PS safeguard screening.",
    url: "https://www.bethelmindanalytics.com",
    siteName: "Bethelmind Analytics",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.bethelmindanalytics.com/suite/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Bethelmind Analytics — B2B Growth APIs, Remote MCP & EU ESG Screening",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bethelmind Analytics — B2B Growth APIs, Remote MCP & EU ESG Screening",
    description:
      "Production REST APIs & 11-tool Remote MCP for B2B verification, SEO/GEO audits, and EU EUDR/CBAM & WB ESF / ESIA pre-screening.",
    images: ["https://www.bethelmindanalytics.com/suite/opengraph-image"],
  },
};

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.bethelmindanalytics.com/#organization",
      name: "Bethelmind Analytics",
      url: "https://www.bethelmindanalytics.com",
      logo: "https://www.bethelmindanalytics.com/icons/icon-512.png",
      email: "tosin@bethelmindanalytics.com",
      description:
        "B2B Growth, SEO/GEO & AI-Agent APIs, 11-tool Remote MCP server, and AI-assisted EU EUDR, CBAM & World Bank ESF / IFC PS safeguard pre-screening.",
      sameAs: [
        "https://github.com/ademolaaa/bethelmind-ai-b2b-esg-suite",
        "https://www.npmjs.com/package/n8n-nodes-b2b-verifier",
        "https://glama.ai/mcp/connectors/com.bethelmindanalytics.mcp/bethelmind-ai-b2b-and-esg-suite",
        "https://huggingface.co/spaces/tosinoye/bethelmind-ai-b2b-suite",
        "https://huggingface.co/spaces/tosinoye/bethelmind-esg-safeguard-pro",
        "https://chromewebstore.google.com/search/B2B%20Lead%20Domain%20Verifier",
        "https://t.me/BethelmindGrowth",
        "https://contra.com/oyelakin_tosin_etgh3zta",
        "https://muse-automations.dev/club/#post-aadd6147-cc64-4a60-95f7-21ce43f61286",
        "https://muse-automations.dev/club/#post-b153a49b-216f-430e-8400-8ff615b3e804",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "technical support & enterprise sales",
        email: "tosin@bethelmindanalytics.com",
        availableLanguage: ["en"],
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.bethelmindanalytics.com/#software",
      name: "Bethelmind AI B2B & ESG Suite",
      operatingSystem: "Any (HTTP REST & Streamable HTTP MCP)",
      applicationCategory: "DeveloperApplication",
      url: "https://www.bethelmindanalytics.com/suite",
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
        "@id": "https://www.bethelmindanalytics.com/#organization",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.bethelmindanalytics.com/#website",
      url: "https://www.bethelmindanalytics.com",
      name: "Bethelmind Analytics",
      publisher: {
        "@id": "https://www.bethelmindanalytics.com/#organization",
      },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Google Consent Mode v2 + Google Ads / GA4 / GTM */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', wait_for_update: 500 });`,
          }}
        />
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-18553825002"}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-18553825002"}');${process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID ? ` gtag('config', '${process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID}');` : ""}`,
          }}
        />
        {process.env.NEXT_PUBLIC_GTM_ID ? (
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${process.env.NEXT_PUBLIC_GTM_ID}');`,
            }}
          />
        ) : null}
        {/* Meta Pixel — ID sourced from env or hardcoded fallback */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('consent','revoke');fbq('init','${process.env.NEXT_PUBLIC_META_PIXEL_ID || "29328527350137995"}');`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;var p=window.location.pathname;if(s&&!p.startsWith('/admin')&&!p.startsWith('/api')&&!p.startsWith('/preview')&&!p.startsWith('/calc')){window.location.replace('/admin/mobile');}}catch(e){}})();if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){});});}`,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-[#030712] text-slate-50" suppressHydrationWarning>
        <MicrosoftClarity />
        <ThemeProvider>
          <DbHealthCheck />
          <GoogleTrackingProvider />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
