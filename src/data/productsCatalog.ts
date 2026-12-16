import registry from './consolidated_products_registry.json';
import manifest from './vps_sync/unified_platform_sync_manifest.json';
import syncedCatalog from './vps_sync/synced_catalog.json';

export type ProductCategory =
  | 'extensions'
  | 'apis'
  | 'rapidapi_mcp'
  | 'tools'
  | 'vaults'
  | 'platforms'
  | 'consulting';

export interface UnifiedProductItem {
  id: string;
  category: ProductCategory;
  categoryLabel: string;
  name: string;
  badge?: string;
  status: 'live' | 'coming_soon';
  statusLabel: string;
  description: string;
  priceLabel: string;
  ctaLabel: string;
  ctaUrl: string;
  secondaryCtaLabel?: string;
  secondaryCtaUrl?: string;
  isExternal: boolean;
  highlights: string[];
}

export interface ApiPlaygroundSample {
  id: string;
  apiId: string;
  name: string;
  badge: string;
  zylaUrl: string;
  method: 'POST';
  endpoint: string;
  curlSnippet: string;
  jsonResponse: string;
}

const b2bExt = registry.b2b_lead_verifier;
const llmApi = registry.llm_markdown_api;

export const STORE_LINKS = {
  selarCreator: syncedCatalog.canonical_links?.selar_storefront || 'https://selar.com/m/oyelakintosin',
  selarCleanTech: syncedCatalog.canonical_links?.selar_flagship_cleantech || 'https://selar.com/7f767345z8',
  selarClinical: 'https://selar.com/wce1n77927',
  selarProCheckout: 'https://selar.com/r7e7yi9928',
  gumroadEnterprise: syncedCatalog.canonical_links?.gumroad_storefront || 'https://bethelmind.gumroad.com/l/szhrhy',
  payhipDirectories: 'https://payhip.com/b/Txm3q',
  contraProfile: 'https://contra.com/oyelakin_tosin_etgh3zta',
  upworkProfile: 'https://www.upwork.com/freelancers/~01e3b6a95f87b8d601',
  linkedinProfile: 'https://www.linkedin.com/in/tosin-oyelakin/',
  blogPortal: '/blog',
} as const;

export const syncSummary = manifest.summary;

function sanitizeUrl(url: string | undefined | null, fallback: string): string {
  if (!url) return fallback;
  const trimmed = url.trim();
  if (
    !trimmed ||
    trimmed.includes('products/new') ||
    trimmed.includes('chrome-error://') ||
    trimmed.includes('edit-draft') ||
    trimmed.includes('/product/edit/')
  ) {
    return fallback;
  }
  return trimmed;
}

export const zylaApiItems: UnifiedProductItem[] = (manifest.zyla_apis || []).map((api) => ({
  id: `zyla-${api.id}`,
  category: 'apis',
  categoryLabel: `Zyla API #${api.id}`,
  name: api.name,
  badge:
    api.id === '16030'
      ? 'Flagship AI / RAG'
      : api.id === '16027'
      ? '<1% Bounce'
      : Number(api.id) >= 16342
      ? 'ESG Safeguard API'
      : 'Live API',
  status: 'live',
  statusLabel: 'LIVE • 7-Day Trial',
  description: api.short_description || 'Production REST microservice on Zyla API Hub.',
  priceLabel: 'Free Tier • $24.99+/mo',
  ctaLabel: 'Try API on Zyla',
  ctaUrl: sanitizeUrl(api.zyla_url, STORE_LINKS.selarProCheckout),
  secondaryCtaLabel: 'Selar Pro Access',
  secondaryCtaUrl: sanitizeUrl(api.selar_pro_url, STORE_LINKS.selarProCheckout),
  isExternal: true,
  highlights: [
    `Zyla ID #${api.id}`,
    api.endpoints?.[0]?.base_url ? `VPS: ${api.endpoints[0].base_url}` : 'Sub-300ms JSON',
    '100 Free Req/Mo',
  ],
}));

export const rapidApiAndMcpItems: UnifiedProductItem[] = [
  ...(manifest.rapidapi_apis || []).map((api) => ({
    id: `rapidapi-${api.slug}`,
    category: 'rapidapi_mcp' as const,
    categoryLabel: 'RapidAPI Microservice',
    name: api.name,
    badge: 'RapidAPI + VPS',
    status: 'live' as const,
    statusLabel: 'LIVE',
    description: `High-speed microservice endpoint at ${api.vps_base}`,
    priceLabel: 'Pro Access on Selar',
    ctaLabel: 'Get Pro Key (Selar)',
    ctaUrl: sanitizeUrl(api.selar_pro_url, STORE_LINKS.selarProCheckout),
    isExternal: true,
    highlights: [`Endpoint: /${api.slug}`, 'VPS-Hosted High Speed', 'JSON REST API'],
  })),
  ...(manifest.mcp_servers || []).map((mcp) => ({
    id: `mcp-${mcp.name}`,
    category: 'rapidapi_mcp' as const,
    categoryLabel: 'MCP Server',
    name: `B2B Lead & Domain Verifier MCP (${mcp.name})`,
    badge: 'Streamable HTTP • Glama',
    status: 'live' as const,
    statusLabel: 'LIVE MCP',
    description: `Model Context Protocol server (${mcp.transport}) at ${mcp.url}`,
    priceLabel: 'Selar Pro License',
    ctaLabel: 'Get MCP Access (Selar)',
    ctaUrl: sanitizeUrl(mcp.selar_pro_url, STORE_LINKS.selarProCheckout),
    secondaryCtaLabel: 'Glama Connector',
    secondaryCtaUrl: sanitizeUrl(
      mcp.glama_url,
      'https://glama.ai/mcp/connectors/com.bethelmindanalytics.mcp/bethelmind-ai-b2b-and-esg-suite'
    ),
    isExternal: true,
    highlights: [mcp.url, `Transport: ${mcp.transport}`, 'Glama Public Connector'],
  })),
  ...(manifest.apify_actors || []).map((actor) => ({
    id: `apify-${actor.folder}`,
    category: 'rapidapi_mcp' as const,
    categoryLabel: 'Apify Actor',
    name: actor.name,
    badge: 'Cloud Scraper',
    status: 'live' as const,
    statusLabel: 'LIVE ACTOR',
    description: 'Automated B2B lead & domain verification Apify Actor for bulk cloud pipelines.',
    priceLabel: 'Selar Pro License',
    ctaLabel: 'Get Actor Access (Selar)',
    ctaUrl: sanitizeUrl(actor.selar_pro_url, STORE_LINKS.selarProCheckout),
    isExternal: true,
    highlights: ['Bulk Cloud Extraction', '5-Layer SMTP Check', 'Zero-Bounce Output'],
  })),
];

export const extensionItems: UnifiedProductItem[] = (manifest.extensions || []).map((ext, idx) => ({
  id: `ext-${ext.folder || idx}`,
  category: 'extensions',
  categoryLabel: 'Chrome Extension',
  name: ext.name,
  badge: `v${ext.version || '1.0.0'}`,
  status: 'live',
  statusLabel: 'LIVE',
  description: `Chrome MV3 extension (${ext.folder}) synchronized with Bethelmind storefront & APIs.`,
  priceLabel: 'Free / Pro on Selar',
  ctaLabel: ext.checkout_url ? 'Get Extension / Pro' : 'Open Selar Pro',
  ctaUrl: sanitizeUrl(ext.checkout_url, STORE_LINKS.selarProCheckout),
  secondaryCtaLabel: 'Chrome Web Store',
  secondaryCtaUrl: b2bExt.chrome_web_store_url,
  isExternal: true,
  highlights: ['Chrome Manifest V3', 'Synced Dock Parity', 'Direct API Integration'],
}));

export const webToolItems: UnifiedProductItem[] = (manifest.tools || []).map((tool) => ({
  id: `tool-${tool.slug}`,
  category: 'tools',
  categoryLabel: 'Interactive Web Tool',
  name: tool.title.replace(' | Bethelmind', ''),
  badge: 'Web Tool',
  status: 'live',
  statusLabel: 'LIVE TOOL',
  description: `Interactive calculator & workflow tool (${tool.local_path}).`,
  priceLabel: 'Free Interactive Tool',
  ctaLabel: 'Open Tool',
  ctaUrl: tool.local_path || `/tools/${tool.slug}.html`,
  isExternal: false,
  highlights: ['Zero Sign-Up Required', 'Mobile Responsive', 'Instant Output'],
}));

export const storefrontCatalogItems: UnifiedProductItem[] = [
  {
    id: 'flagship-cleantech-ma-vault',
    category: 'vaults',
    categoryLabel: 'Flagship Vault • Selar & Gumroad',
    name: '2026 Commercial CleanTech & Energy Decision Makers Vault (M&A Edition)',
    badge: 'Flagship Asset',
    status: 'live',
    statusLabel: 'LIVE • Instant Access',
    description:
      '500+ commercial solar, CleanTech & energy EPC decision-makers with verified executive phones, SMTP-validated emails, and M&A LBO models.',
    priceLabel: '₦650,000 NGN / $499 USD',
    ctaLabel: 'Buy on Selar (₦650k)',
    ctaUrl: STORE_LINKS.selarCleanTech,
    secondaryCtaLabel: 'Buy on Gumroad ($499)',
    secondaryCtaUrl: STORE_LINKS.gumroadEnterprise,
    isExternal: true,
    highlights: ['500+ Verified Decision Makers', 'Zero Bounce Guarantee', 'LBO + Dossier Included'],
  },
  ...(manifest.cross_linked_catalog || []).map((item) => {
    const primaryUrl = sanitizeUrl(
      item.selar_url || item.gumroad_url,
      STORE_LINKS.selarCreator
    );
    const secondaryUrl =
      item.selar_url && item.gumroad_url
        ? sanitizeUrl(item.gumroad_url, '')
        : undefined;
    const priceParts = [item.price_ngn, item.price_usd].filter(Boolean).join(' / ');
    return {
      id: `store-${item.id}`,
      category: 'vaults' as const,
      categoryLabel: item.platforms?.join(' + ').toUpperCase() || 'STOREFRONT',
      name: item.title,
      badge: item.platforms?.includes('gumroad') ? 'Selar + Gumroad' : 'Selar Verified',
      status: 'live' as const,
      statusLabel: 'LIVE',
      description: `Verified commercial digital asset synchronized across ${item.platforms?.join(', ') || 'Selar'}.`,
      priceLabel: priceParts || 'View Price',
      ctaLabel: item.selar_url ? 'Buy on Selar' : 'Buy on Gumroad',
      ctaUrl: primaryUrl,
      secondaryCtaLabel: secondaryUrl ? 'Gumroad ($ USD)' : undefined,
      secondaryCtaUrl: secondaryUrl || undefined,
      isExternal: true,
      highlights: ['Instant Digital Delivery', 'Verified Live Endpoint', 'Commercial License'],
    };
  }),
];

export const otherPlatformItems: UnifiedProductItem[] = [
  ...(manifest.contra || []).map((c, idx) => ({
    id: `contra-${idx}`,
    category: 'platforms' as const,
    categoryLabel: 'Contra Service',
    name: c.title,
    badge: '0% Fee Escrow',
    status: 'live' as const,
    statusLabel: 'LIVE',
    description: 'Fixed-scope engineering & financial modeling delivery via Contra 0% commission escrow.',
    priceLabel: `$${c.price_usd} USD`,
    ctaLabel: 'Book on Contra',
    ctaUrl: sanitizeUrl(c.url, STORE_LINKS.contraProfile),
    isExternal: true,
    highlights: ['0% Commission Escrow', 'Verified Contra Service', 'Fast Turnaround'],
  })),
  ...(manifest.appsumo || []).map((a) => ({
    id: `appsumo-${a.deal_id}`,
    category: 'platforms' as const,
    categoryLabel: 'AppSumo Deal',
    name: a.name,
    badge: `Deal #${a.deal_id}`,
    status: a.is_live ? ('live' as const) : ('coming_soon' as const),
    statusLabel: a.is_live ? 'LIVE DEAL' : 'Pending',
    description: 'Production boilerplate & automation deal verified live on AppSumo Marketplace.',
    priceLabel: 'AppSumo Lifetime',
    ctaLabel: 'View on AppSumo',
    ctaUrl: sanitizeUrl(a.live_url, 'https://appsumo.com'),
    isExternal: true,
    highlights: ['AppSumo Verified', 'Lifetime Access', 'Production Code'],
  })),
  ...(manifest.payhip || []).map((p) => ({
    id: `payhip-${p.code}`,
    category: 'platforms' as const,
    categoryLabel: 'Payhip Digital',
    name: p.title,
    badge: `Code ${p.code}`,
    status: 'live' as const,
    statusLabel: 'Payhip Catalog',
    description: 'Specialized automation toolkit & research resource on Payhip.',
    priceLabel: 'Payhip Checkout',
    ctaLabel: 'Open on Payhip',
    ctaUrl: sanitizeUrl(p.public_url, STORE_LINKS.payhipDirectories),
    isExternal: true,
    highlights: [`Payhip ID: ${p.code}`, 'Instant Download', 'Global Card/PayPal'],
  })),
  ...(manifest.eloquens || []).map((e) => ({
    id: `eloquens-${e.id}`,
    category: 'platforms' as const,
    categoryLabel: 'Eloquens Model',
    name: e.title,
    badge: 'Financial Model',
    status: 'live' as const,
    statusLabel: 'Eloquens Suite',
    description: 'Institutional financial & SaaS metrics Excel/LBO model.',
    priceLabel: `$${e.business_price_usd} – $${e.consulting_price_usd} USD`,
    ctaLabel: 'Access via Selar / Eloquens',
    ctaUrl: STORE_LINKS.selarCreator,
    isExternal: true,
    highlights: ['Business & Consulting Tiers', 'Audit-Ready Formulas', 'Instant Download'],
  })),
  ...(manifest.lulu || []).map((b) => ({
    id: `lulu-${b.project_id}`,
    category: 'platforms' as const,
    categoryLabel: 'Lulu Print & Book',
    name: b.title,
    badge: 'Published Book',
    status: 'live' as const,
    statusLabel: 'PUBLISHED',
    description: `Published workbook & reference edition (${b.interior}).`,
    priceLabel: `$${b.price_usd} USD`,
    ctaLabel: 'Browse Storefront',
    ctaUrl: STORE_LINKS.selarCreator,
    isExternal: true,
    highlights: ['Lulu Published', 'Print & Digital Ready', `Project: ${b.project_id}`],
  })),
  ...(manifest.bn || []).map((b) => ({
    id: `bn-${b.id}`,
    category: 'platforms' as const,
    categoryLabel: 'Barnes & Noble',
    name: b.title,
    badge: 'B&N Edition',
    status: 'live' as const,
    statusLabel: 'PUBLISHED',
    description: `Published Barnes & Noble edition (${b.interior}).`,
    priceLabel: `$${b.price_usd} USD`,
    ctaLabel: 'Browse Storefront',
    ctaUrl: STORE_LINKS.selarCreator,
    isExternal: true,
    highlights: ['Barnes & Noble Published', 'Print Edition', 'Global Distribution'],
  })),
];

export const consultingItems: UnifiedProductItem[] = [
  {
    id: 'upwork-engineering-desk',
    category: 'consulting',
    categoryLabel: 'Upwork Elite Desk',
    name: 'Custom B2B Scraping, Python Automation & Data Pipelines',
    badge: 'Direct Contracts',
    status: 'live',
    statusLabel: 'Available Now',
    description:
      'Hire Bethelmind Digital Solutions on Upwork ($65/hr + Direct Contracts) for custom scraping, AI/RAG pipelines, and enterprise automation.',
    priceLabel: '$65.00/hr • Direct Contracts',
    ctaLabel: 'Hire on Upwork',
    ctaUrl: STORE_LINKS.upworkProfile,
    isExternal: true,
    highlights: ['Upwork Direct Contracts', 'CDP Stealth & Playwright', 'Enterprise SLAs'],
  },
  {
    id: 'contra-engineering-retainer',
    category: 'consulting',
    categoryLabel: 'Contra Escrow',
    name: 'Custom AI/RAG, APIs & Browser Automation',
    badge: '0% Fee Escrow',
    status: 'live',
    statusLabel: 'Available Now',
    description:
      'Hire directly on Contra with 0% commission escrow across 6 fixed-price services ($175–$499+) or custom retainers.',
    priceLabel: '$65/hr • Fixed Escrow',
    ctaLabel: 'Book on Contra',
    ctaUrl: STORE_LINKS.contraProfile,
    isExternal: true,
    highlights: ['0% Commission Escrow', '6 Live Contra Services', '48h Prototype Sprints'],
  },
  {
    id: 'turnkey-sme-automation',
    category: 'consulting',
    categoryLabel: 'Nigerian SME Turnkey',
    name: 'Official SME Website + 24/7 WhatsApp Closer',
    badge: '₦0 Monthly Fees',
    status: 'live',
    statusLabel: '48-Hour Delivery',
    description:
      'Complete mobile website, 24/7 WhatsApp AI sales assistant, and fake-alert proof bank transfer verification.',
    priceLabel: '₦80,000 One-Time',
    ctaLabel: 'Launch Business Online',
    ctaUrl: '/business-solutions',
    isExternal: false,
    highlights: ['₦40,000 50% Deposit', '1-Year Hosting & Domain', 'Moniepoint / Paystack Ready'],
  },
];

export const unifiedProducts: UnifiedProductItem[] = [
  ...zylaApiItems,
  ...rapidApiAndMcpItems,
  ...extensionItems,
  ...storefrontCatalogItems,
  ...webToolItems,
  ...otherPlatformItems,
  ...consultingItems,
];

export const apiPlaygroundSamples: ApiPlaygroundSample[] = [
  {
    id: 'llm-markdown',
    apiId: '#16030',
    name: 'HTML & URL to LLM Markdown API',
    badge: 'AI / RAG Flagship',
    zylaUrl: llmApi.zyla_api_url,
    method: 'POST',
    endpoint: 'https://zylalabs.com/api/5925/html+and+url+to+llm+markdown+api/16030/convert',
    curlSnippet: `curl -X POST "https://zylalabs.com/api/5925/html+and+url+to+llm+markdown+api/16030/convert" \\
  -H "Authorization: Bearer YOUR_ZYLA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "https://www.bethelmindanalytics.com/blog",
    "strip_navigation": true,
    "preserve_tables": true
  }'`,
    jsonResponse: `{
  "status": "success",
  "title": "Bethelmind Digital Solutions — Engineering Playbooks",
  "token_reduction": "78.4%",
  "markdown": "# Bethelmind Digital Solutions\\n\\nVerified B2B Lead Intelligence & RAG Tooling...",
  "links_extracted": 14,
  "latency_ms": 214
}`,
  },
  {
    id: 'b2b-verifier',
    apiId: '#16027',
    name: 'B2B Lead and Domain Verifier API',
    badge: '5-Layer SMTP',
    zylaUrl: b2bExt.zyla_api_url,
    method: 'POST',
    endpoint: 'https://zylalabs.com/api/5922/b2b+lead+and+domain+verifier+api/16027/verify',
    curlSnippet: `curl -X POST "https://zylalabs.com/api/5922/b2b+lead+and+domain+verifier+api/16027/verify" \\
  -H "Authorization: Bearer YOUR_ZYLA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "cto@enterprise-client.com",
    "check_ssl": true
  }'`,
    jsonResponse: `{
  "email": "cto@enterprise-client.com",
  "deliverable": true,
  "bounce_risk": "low (<1%)",
  "layers": {
    "rfc5322_syntax": true,
    "disposable": false,
    "mx_records": ["aspmx.l.google.com"],
    "spf_valid": true,
    "dmarc_enforced": true
  },
  "ssl_grade": "A+",
  "latency_ms": 182
}`,
  },
];

export const crossSectorPillars = [
  {
    id: 'b2b-sales',
    sector: 'B2B Sales & Outreach',
    title: 'Lead & Domain Verifier + 5-Layer SMTP',
    description:
      'Eliminate bounce rates under 1% before sending a single cold email. Verify RFC-5322 syntax, disposable traps, MX, SPF, and DMARC in 1 click.',
    tools: ['6 Chrome Extensions', 'Zyla API #16027', 'MCP Server (Port 8089) + Apify Actor'],
    ctaLabel: 'Try Lead Verifier',
    ctaUrl: b2bExt.chrome_web_store_url,
    isExternal: true,
  },
  {
    id: 'ai-rag',
    sector: 'AI & RAG Engineering',
    title: '10 Live Zyla APIs + 10 RapidAPIs',
    description:
      'Feed clean, token-optimized Markdown into your LLM context windows and deploy resilient browser automation workflows at scale.',
    tools: ['10 Zyla APIs (#16027–16067)', '10 RapidAPI Microservices', '360+ Authority Guides'],
    ctaLabel: 'Try Markdown API',
    ctaUrl: llmApi.zyla_api_url,
    isExternal: true,
  },
  {
    id: 'security-seo',
    sector: 'Web Security & SEO',
    title: 'SSL/DNS Audit + Redirect & RDAP Intel',
    description:
      'Monitor TLS certificate expiry, trace multi-hop 301/302 redirect chains, extract JSON-LD schema, and detect cloud/VPN IPs via RDAP.',
    tools: ['SSL & DNS Audit (#16028)', 'SEO Redirect & Schema (#16029)', 'IP & RDAP Intel (#16031)'],
    ctaLabel: 'Explore Security APIs',
    ctaUrl: 'https://zylalabs.com/api-marketplace/other/website+security+ssl+and+dns+audit+api/16028',
    isExternal: true,
  },
  {
    id: 'cleantech-esg',
    sector: 'CleanTech, ESG & Storefronts',
    title: '48 Cross-Linked Assets + CleanTech M&A Vault',
    description:
      '43 Selar products, 13 Gumroad vaults, 15 Payhip packs, 9 Eloquens models, 5 AppSumo deals, 12 published books, and ISO 9001:2015 ESG telemetry.',
    tools: ['CleanTech Vault (₦650k / $499)', '43 Selar + 13 Gumroad', '8 Lulu + 4 B&N Books'],
    ctaLabel: 'Open Full Storefront',
    ctaUrl: '/telegram/store',
    isExternal: false,
  },
  {
    id: 'nigerian-sme',
    sector: 'Nigerian SME & Global Consulting',
    title: 'Upwork ($65/hr), Contra (0% Escrow) & SME Portals',
    description:
      '48-hour SME websites + 24/7 WhatsApp auto-closers (₦0 monthly fees), confidential MSc/MBA/PhD data analysis, and 25 interactive web tools.',
    tools: ['Business Solutions (₦80k)', 'Upwork & 6 Contra Services', '25 Interactive Web Tools'],
    ctaLabel: 'Open Showcase Hub',
    ctaUrl: '/showcase',
    isExternal: false,
  },
];
