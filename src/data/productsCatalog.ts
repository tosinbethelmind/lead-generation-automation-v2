import registry from './consolidated_products_registry.json';

export type ProductCategory = 'extensions' | 'apis' | 'vaults' | 'consulting';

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
const academicExt = registry.academic_citation_assistant;

export const STORE_LINKS = {
  selarCreator: 'https://selar.com/m/oyelakintosin',
  selarCleanTech: 'https://selar.com/7f767345z8',
  selarClinical: 'https://selar.com/wce1n77927',
  gumroadEnterprise: 'https://bethelmind.gumroad.com/l/szhrhy',
  payhipDirectories: 'https://payhip.com/b/Txm3q',
  contraProfile: 'https://contra.com/oyelakin_tosin_etgh3zta',
  linkedinProfile: 'https://www.linkedin.com/in/tosin-oyelakin/',
  blogPortal: registry.blog_portal_url || '/blog',
} as const;

export const unifiedProducts: UnifiedProductItem[] = [
  {
    id: 'b2b-lead-domain-verifier-ext',
    category: 'extensions',
    categoryLabel: 'Chrome Extension',
    name: b2bExt.name,
    badge: 'Flagship Extension',
    status: b2bExt.status === 'live' ? 'live' : 'coming_soon',
    statusLabel: b2bExt.status === 'live' ? 'LIVE' : 'Coming Soon',
    description:
      '1-click email deliverability (RFC-5322, disposable check, DNS MX, SPF, DMARC) & domain SSL/trust check inside Chrome.',
    priceLabel: 'Free Tier • Pro on Selar',
    ctaLabel: 'Install Chrome Extension',
    ctaUrl: b2bExt.chrome_web_store_url,
    secondaryCtaLabel: 'Upgrade Pro (Selar)',
    secondaryCtaUrl: b2bExt.selar_pro_url,
    isExternal: true,
    highlights: ['5-Layer SMTP & MX Check', 'SPF / DMARC / SSL Trust', 'Zyla API #16027 Backed'],
  },
  {
    id: 'academic-citation-assistant-ext',
    category: 'extensions',
    categoryLabel: 'Chrome Extension',
    name: academicExt.name,
    badge: 'Research & Grad',
    status: academicExt.chrome_approved ? 'live' : 'coming_soon',
    statusLabel: academicExt.chrome_approved ? 'LIVE' : 'Coming Soon / Waitlist',
    description:
      'Instant APA/MLA/Chicago citation formatting & academic readability auditing in Chrome for college & grad researchers.',
    priceLabel: 'Free Waitlist',
    ctaLabel: academicExt.chrome_approved ? 'Install Extension' : 'Join Waitlist',
    ctaUrl: academicExt.chrome_approved
      ? academicExt.chrome_web_store_url
      : STORE_LINKS.contraProfile,
    isExternal: true,
    highlights: ['Instant Citation Formatting', 'Readability Score Audit', 'Zero-Distraction Sidebar'],
  },
  {
    id: 'zyla-html-to-llm-markdown',
    category: 'apis',
    categoryLabel: 'Zyla API #16030',
    name: llmApi.name,
    badge: 'Flagship AI / RAG',
    status: llmApi.status === 'live' ? 'live' : 'coming_soon',
    statusLabel: 'LIVE • 7-Day Trial',
    description:
      'Convert any live URL or raw HTML into ultra-clean, token-efficient LLM Markdown for RAG pipelines and AI agents.',
    priceLabel: 'Free Tier • $24.99+/mo',
    ctaLabel: 'Try API on Zyla',
    ctaUrl: llmApi.zyla_api_url,
    isExternal: true,
    highlights: ['Strips Boilerplate & Ads', 'Preserves Tables & Code', 'RAG-Ready Output'],
  },
  {
    id: 'zyla-b2b-lead-verifier',
    category: 'apis',
    categoryLabel: 'Zyla API #16027',
    name: 'B2B Lead and Domain Verifier API',
    badge: '<1% Bounce',
    status: 'live',
    statusLabel: 'LIVE • 7-Day Trial',
    description:
      '5-layer B2B email & domain intelligence API: syntax, disposable filter, MX records, SPF/DMARC auth, and SSL validity.',
    priceLabel: 'Free Tier • $24.99+/mo',
    ctaLabel: 'Try API on Zyla',
    ctaUrl: b2bExt.zyla_api_url,
    isExternal: true,
    highlights: ['RFC-5322 + MX + DMARC', 'Disposable Domain Block', 'Sub-300ms Response'],
  },
  {
    id: 'zyla-ssl-dns-audit',
    category: 'apis',
    categoryLabel: 'Zyla API #16028',
    name: 'Website Security SSL and DNS Audit API',
    badge: 'Security & SecOps',
    status: 'live',
    statusLabel: 'LIVE • 7-Day Trial',
    description:
      'Automated TLS/SSL certificate chain, expiry countdown, DNS A/AAAA/MX/TXT, and security header diagnostics.',
    priceLabel: 'Free Tier • $24.99+/mo',
    ctaLabel: 'Try API on Zyla',
    ctaUrl:
      'https://zylalabs.com/api-marketplace/other/website+security+ssl+and+dns+audit+api/16028',
    isExternal: true,
    highlights: ['TLS/SSL Expiry Alerts', 'Full DNS Record Matrix', 'Security Header Audit'],
  },
  {
    id: 'zyla-seo-redirect-schema',
    category: 'apis',
    categoryLabel: 'Zyla API #16029',
    name: 'SEO Redirect Tracer and Schema API',
    badge: 'Technical SEO',
    status: 'live',
    statusLabel: 'LIVE • 7-Day Trial',
    description:
      'Trace multi-hop HTTP 301/302 redirect chains, detect canonical mismatches, and extract structured JSON-LD schema.',
    priceLabel: 'Free Tier • $24.99+/mo',
    ctaLabel: 'Try API on Zyla',
    ctaUrl:
      'https://zylalabs.com/api-marketplace/other/seo+redirect+tracer+and+schema+api/16029',
    isExternal: true,
    highlights: ['Full Hop-by-Hop Trace', 'JSON-LD Schema Parser', 'Canonical Conflict Check'],
  },
  {
    id: 'zyla-ip-rdap-intel',
    category: 'apis',
    categoryLabel: 'Zyla API #16031',
    name: 'IP Reverse DNS and RDAP Intel API',
    badge: 'Fraud & Threat Intel',
    status: 'live',
    statusLabel: 'LIVE • 7-Day Trial',
    description:
      'Resolve IPv4/IPv6 reverse DNS PTR records, RDAP network owner, country, and cloud/datacenter provider detection.',
    priceLabel: 'Free Tier • $24.99+/mo',
    ctaLabel: 'Try API on Zyla',
    ctaUrl:
      'https://zylalabs.com/api-marketplace/other/ip+reverse+dns+and+rdap+intel+api/16031',
    isExternal: true,
    highlights: ['PTR & RDAP Ownership', 'Cloud/VPN/ASN Detection', '100 Free Req/Mo'],
  },
  {
    id: 'gumroad-enterprise-suite',
    category: 'vaults',
    categoryLabel: 'Gumroad Enterprise',
    name: 'Enterprise Automation & Lead Intel Suite',
    badge: 'Global License',
    status: 'live',
    statusLabel: 'Instant Download',
    description:
      'Complete production B2B automation blueprints, AI/RAG workflows, and commercial deployment assets for agencies.',
    priceLabel: '$499 USD',
    ctaLabel: 'Buy on Gumroad',
    ctaUrl: STORE_LINKS.gumroadEnterprise,
    isExternal: true,
    highlights: ['Full Commercial Rights', 'Production Templates', 'Instant Global Checkout'],
  },
  {
    id: 'selar-cleantech-vault',
    category: 'vaults',
    categoryLabel: 'Selar ESG Vault',
    name: 'CleanTech & Energy Engineering Vault',
    badge: 'ISO & World Bank ESF',
    status: 'live',
    statusLabel: 'Instant Access',
    description:
      'Enterprise CleanTech, renewable energy feasibility, ESG compliance frameworks, and project delivery playbooks.',
    priceLabel: '₦650,000 NGN',
    ctaLabel: 'Buy on Selar',
    ctaUrl: STORE_LINKS.selarCleanTech,
    isExternal: true,
    highlights: ['ISO 9001:2015 & PMBOK', 'World Bank ESF Ready', 'Lagos & Global Projects'],
  },
  {
    id: 'selar-clinical-somatic',
    category: 'vaults',
    categoryLabel: 'Selar Digital Suite',
    name: 'Clinical Somatic 10-Book Suite',
    badge: '10-Volume Bundle',
    status: 'live',
    statusLabel: 'Instant Access',
    description:
      'Comprehensive 10-book clinical somatic reference & practitioner guide bundle for wellness and health specialists.',
    priceLabel: '₦35,000 NGN',
    ctaLabel: 'Buy on Selar',
    ctaUrl: STORE_LINKS.selarClinical,
    isExternal: true,
    highlights: ['10 Complete Volumes', 'Practitioner Protocols', 'Direct Naira Checkout'],
  },
  {
    id: 'payhip-startup-directories',
    category: 'vaults',
    categoryLabel: 'Payhip Launch Pack',
    name: 'Startup Launch & SaaS Directories Pack',
    badge: 'High-DR Backlinks',
    status: 'live',
    statusLabel: 'Instant Download',
    description:
      'Curated high-authority startup, AI tool, and SaaS submission directories to accelerate launch traffic and SEO.',
    priceLabel: '$14 USD',
    ctaLabel: 'Buy on Payhip',
    ctaUrl: STORE_LINKS.payhipDirectories,
    isExternal: true,
    highlights: ['Vetted Submission Links', 'AI & SaaS Categories', 'Fast SEO Authority'],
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
      'Hire Bethelmind Digital Solutions directly on Contra for custom Chrome extensions, RAG pipelines, and scraping systems.',
    priceLabel: '$65/hr • Fixed Escrow',
    ctaLabel: 'Book on Contra',
    ctaUrl: STORE_LINKS.contraProfile,
    isExternal: true,
    highlights: ['0% Commission Escrow', '48h Prototype Sprints', 'Production TypeScript/Python'],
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
    tools: ['B2B Lead & Domain Verifier (Chrome)', 'Zyla API #16027', '5-Layer SMTP Engine'],
    ctaLabel: 'Try Lead Verifier',
    ctaUrl: b2bExt.chrome_web_store_url,
    isExternal: true,
  },
  {
    id: 'ai-rag',
    sector: 'AI & RAG Engineering',
    title: 'URL-to-Markdown API + Autonomous Agents',
    description:
      'Feed clean, token-optimized Markdown into your LLM context windows and deploy resilient browser automation workflows at scale.',
    tools: ['HTML to LLM Markdown API (#16030)', 'Autonomous Browser Agents', '360+ GEO Playbooks'],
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
    sector: 'CleanTech, ESG & Project Delivery',
    title: 'Lagos Desk Advisory (ISO 9001:2015 / PMBOK)',
    description:
      'Enterprise project governance, World Bank ESF compliance, CleanTech engineering vaults, and institutional ESG data telemetry.',
    tools: ['ISO 9001:2015 Governance', 'World Bank ESF', 'CleanTech Engineering Vault'],
    ctaLabel: 'Access CleanTech Vault',
    ctaUrl: STORE_LINKS.selarCleanTech,
    isExternal: true,
  },
  {
    id: 'nigerian-sme',
    sector: 'Nigerian SME Automation',
    title: 'Turnkey SME Websites, Foods & Research',
    description:
      '48-hour SME websites + 24/7 WhatsApp auto-closers (₦0 monthly fees), fresh 3L+ Nigerian soups, and confidential MSc/MBA/PhD data analysis.',
    tools: ['Business Solutions (₦80k One-Time)', 'Bethelmind Foods (/foods)', 'Academic Research (/academic-research)'],
    ctaLabel: 'Launch Business Online',
    ctaUrl: '/business-solutions',
    isExternal: false,
  },
];
