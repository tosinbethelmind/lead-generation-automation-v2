export type CommercialDivision =
  | 'digital_business_solutions'
  | 'business_automation'
  | 'business_intelligence'
  | 'digital_asset';

export type ServiceCategoryKey =
  | 'website'
  | 'whatsapp'
  | 'gbp'
  | 'lead_gen'
  | 'bi_analytics'
  | 'strategy';

export type PricingMode = 'fixed' | 'starting_from' | 'custom_quote';

export interface ProductAddOn {
  id: string;
  name: string;
  priceNgn: number;
  recurringMonthlyNgn?: number;
  description?: string;
}

export type FulfilmentType =
  | 'website_project'
  | 'automation_project'
  | 'research_project'
  | 'digital_product'
  | 'business_audit';

export interface CommercialProduct {
  id: string;
  slug: string;
  name: string;
  division: CommercialDivision;
  serviceKey?: ServiceCategoryKey;
  pricingMode?: PricingMode;
  priceNgn: number;
  priceMaxNgn?: number;
  promoPriceNgn?: number;
  promoLabel?: string;
  monthlyMaintenanceNgn: number;
  recurringCostNotes?: string;
  depositPercent: number;
  milestonesDescription?: string;
  description: string;
  deliverables: string[];
  exclusions?: string[];
  addOns?: ProductAddOn[];
  leadVolume?: number;
  targetIndustry?: string;
  geoCoverage?: string;
  dataSources?: string;
  limitations?: string;
  turnaroundTime: string;
  fulfilmentType: FulfilmentType;
  active: boolean;
  sortOrder: number;
}

export function inferServiceKey(
  product: Pick<CommercialProduct, 'id' | 'division' | 'serviceKey'>
): ServiceCategoryKey {
  if (product.serviceKey) return product.serviceKey;
  if (product.id.startsWith('gbp-')) return 'gbp';
  if (product.id.startsWith('lead-')) return 'lead_gen';
  if (product.id.startsWith('strat-')) return 'strategy';
  if (product.division === 'business_automation' || product.id.startsWith('ba-')) return 'whatsapp';
  if (product.division === 'business_intelligence' || product.id.startsWith('bi-')) return 'bi_analytics';
  return 'website';
}

export const BRAND_IDENTITY = {
  companyName: 'Bethelmind Digital Solutions',
  shortName: 'Bethelmind',
  cacReg: 'CAC Reg: 9912717',
  whatsappNumber: '2348022791227',
  whatsappDisplay: '0802 279 1227',
  email: 'bethelmindrecruit@gmail.com',
  settlementBank: 'Moniepoint Microfinance Bank',
  settlementAccountNumber: '6805375225',
  settlementAccountName: 'Bethelmind Digital Solutions',
} as const;

export const DEFAULT_COMMERCIAL_CATALOG: CommercialProduct[] = [
  {
    id: 'dbs-business-launch',
    slug: 'business-launch',
    name: 'Google Visibility + 24/7 WhatsApp AI Closer',
    division: 'digital_business_solutions',
    priceNgn: 80000,
    monthlyMaintenanceNgn: 0,
    depositPercent: 50,
    description:
      'Pre-built Official Mobile Website + Google Business Profile (Maps) setup + 24/7 WhatsApp AI Closer (< 3s reply). ₦0 monthly fees forever.',
    deliverables: [
      'Mobile-first official business website (1 year domain & hosting)',
      'Google Business Profile (Maps) visibility setup',
      '24/7 WhatsApp Speed-to-Lead & Catalog Closer (< 3s reply)',
      'OPay & Moniepoint verified transfer shield',
      '50% milestone deposit (₦40,000), 50% balance (₦40,000) on live approval within 48h',
    ],
    turnaroundTime: '48 hours',
    fulfilmentType: 'website_project',
    active: true,
    sortOrder: 1,
  },
  {
    id: 'dbs-professional-website',
    slug: 'professional-website',
    name: '24/7 Booking + Automated Deposit Lock',
    division: 'digital_business_solutions',
    priceNgn: 80000,
    priceMaxNgn: 150000,
    monthlyMaintenanceNgn: 0,
    depositPercent: 50,
    description:
      'Mobile booking calendar for salons, spas, clinics & shortlets that locks slots ONLY after Paystack/Moniepoint verifies the deposit in real time.',
    deliverables: [
      '24/7 mobile booking & appointment calendar',
      'Fake-alert proof Paystack & Moniepoint deposit lock',
      'Automated WhatsApp & SMS appointment reminders',
      'Optional .com custom domain & 3 staff emails (Full Suite ₦150k)',
      '50% milestone deposit (₦40,000 Starter / ₦75,000 Suite) • ₦0 monthly fees',
    ],
    turnaroundTime: '48 hours',
    fulfilmentType: 'website_project',
    active: true,
    sortOrder: 2,
  },
  {
    id: 'dbs-advanced-website',
    slug: 'advanced-business-website',
    name: 'Solar Load Sizing + WhatsApp BOQ Engine',
    division: 'digital_business_solutions',
    priceNgn: 95000,
    priceMaxNgn: 150000,
    monthlyMaintenanceNgn: 0,
    depositPercent: 50,
    description:
      '30-second Nigerian-calibrated appliance load & 51.2V LiFePO4 battery sizer outputting branded PDF & WhatsApp BOQ quotes with 50% deposit requests.',
    deliverables: [
      'Interactive Nigerian appliance load & 51.2V LiFePO4 sizer',
      'DisCo Band A & ₦1,200/L diesel payback comparison',
      'Instant branded PDF & WhatsApp BOQ quote generator',
      '50% milestone deposit (₦45,000) • balance on live approval within 48h',
    ],
    turnaroundTime: '48 hours',
    fulfilmentType: 'website_project',
    active: true,
    sortOrder: 3,
  },
  {
    id: 'ba-basic-setup',
    slug: 'automation-basic-setup',
    name: 'Basic WhatsApp Automation Setup',
    division: 'business_automation',
    priceNgn: 100000,
    monthlyMaintenanceNgn: 0,
    depositPercent: 50,
    description:
      'Compliant WhatsApp Business enquiry management, automated FAQs, and instant staff notifications with opt-in/opt-out audit logs. Pay once — ₦0 monthly fees.',
    deliverables: [
      'Compliant WhatsApp Business API / authorised routing setup',
      'Automated FAQ & business hours responder',
      'Customer opt-in, opt-out & message audit logging',
      'Instant staff notification alerts on new enquiries',
      '₦0 monthly subscription • Optional pay-as-you-go updates anytime',
    ],
    turnaroundTime: '3–5 business days',
    fulfilmentType: 'automation_project',
    active: true,
    sortOrder: 4,
  },
  {
    id: 'ba-business-automation',
    slug: 'business-automation-suite',
    name: 'Business Automation Suite',
    division: 'business_automation',
    priceNgn: 180000,
    monthlyMaintenanceNgn: 0,
    depositPercent: 50,
    description:
      'End-to-end WhatsApp product/service catalogue, customer booking workflows, order capture, and Paystack payment link integration. One-time setup — ₦0 monthly fees.',
    deliverables: [
      'Interactive product & service catalogue on WhatsApp',
      'Customer booking & appointment confirmation workflow',
      'Structured order capture & Paystack payment link generation',
      'Automated customer follow-up & basic sales reporting',
      '₦0 monthly subscription • Optional pay-as-you-go updates anytime',
    ],
    turnaroundTime: '5–10 business days',
    fulfilmentType: 'automation_project',
    active: true,
    sortOrder: 5,
  },
  {
    id: 'ba-advanced-integration',
    slug: 'automation-advanced-integration',
    name: 'Advanced Business Integration',
    division: 'business_automation',
    priceNgn: 300000,
    priceMaxNgn: 500000,
    monthlyMaintenanceNgn: 0,
    depositPercent: 50,
    description:
      'Custom CRM-connected WhatsApp automation, multi-staff routing, automated invoicing, and order management. One-time build — ₦0 monthly retainer.',
    deliverables: [
      'Custom CRM & order ledger integration',
      'Multi-department enquiry routing & human-approval gates',
      'Automated invoice & receipt dispatch',
      'Weekly sales & response-time analytics',
      '₦0 monthly subscription • Optional pay-as-you-go SLA support',
    ],
    turnaroundTime: '10–14 business days',
    fulfilmentType: 'automation_project',
    active: true,
    sortOrder: 6,
  },
  {
    id: 'bi-market-snapshot',
    slug: 'market-snapshot',
    name: 'Market Snapshot Report',
    division: 'business_intelligence',
    priceNgn: 25000,
    monthlyMaintenanceNgn: 0,
    depositPercent: 100,
    description:
      'Focused sector and location overview combining verified public directory data, demand signals, and Excel/PDF summary.',
    deliverables: [
      'Concise PDF Market Snapshot Report',
      'Structured Excel dataset of verified local businesses',
      'Methodology, collection dates & explicit data limitations',
    ],
    dataSources: 'Public business directories, Google Maps public listings, Nigerian corporate registries, and direct price checks.',
    limitations: 'Reflects publicly available data at the collection date; private revenue figures are excluded unless self-reported.',
    turnaroundTime: '48 hours',
    fulfilmentType: 'research_project',
    active: true,
    sortOrder: 7,
  },
  {
    id: 'bi-opportunity-report',
    slug: 'business-opportunity-report',
    name: 'Business Opportunity Report',
    division: 'business_intelligence',
    priceNgn: 40000,
    priceMaxNgn: 60000,
    monthlyMaintenanceNgn: 0,
    depositPercent: 60,
    description:
      'Location intelligence, target customer density analysis, and verified B2B prospect shortlist for market entry or expansion.',
    deliverables: [
      'Comprehensive PDF Opportunity & Location Intelligence Report',
      'Cleaned Excel workbook with statistical breakdown & verified prospects',
      '30-minute walkthrough consultation (optional)',
    ],
    dataSources: 'Public commercial directories, geospatial corridor mapping, and verified B2B contact checks.',
    limitations: 'Market sizing is derived from observable business density and public pricing benchmarks; not a statutory audit.',
    turnaroundTime: '3–5 business days',
    fulfilmentType: 'research_project',
    active: true,
    sortOrder: 8,
  },
  {
    id: 'bi-competitor-intelligence',
    slug: 'competitor-intelligence',
    name: 'Competitor Intelligence Dossier',
    division: 'business_intelligence',
    priceNgn: 75000,
    priceMaxNgn: 150000,
    monthlyMaintenanceNgn: 0,
    depositPercent: 60,
    description:
      'Deep competitor benchmarking covering pricing, digital presence, positioning gaps, and actionable recommendations.',
    deliverables: [
      'Executive PDF Competitor Intelligence Dossier',
      'Competitor price & feature comparison Excel matrix',
      'Digital presence & customer-review gap analysis',
      'Strategy consultation to review findings',
    ],
    dataSources: 'Public competitor websites, published rate cards, public customer reviews, and verified directory profiles.',
    limitations: 'Covers observable public offerings and published prices as of the research date.',
    turnaroundTime: '5–7 business days',
    fulfilmentType: 'research_project',
    active: true,
    sortOrder: 9,
  },
  {
    id: 'bs-revenue-management',
    slug: 'revenue-management',
    name: 'Product A: SME Revenue, Invoice & Payment Management',
    division: 'digital_business_solutions',
    priceNgn: 185000,
    priceMaxNgn: 285000,
    monthlyMaintenanceNgn: 0,
    depositPercent: 50,
    description:
      'Stop fake transfer alerts and forgotten customer debts. Connect quotes, invoices, part-payments, Paystack alerts, verified Moniepoint transfers, and daily cash collected in one live ledger. One-time setup — ₦0 monthly subscriptions.',
    deliverables: [
      'Isolated customer ledger & transaction history portal',
      'Quotation builder with 1-click conversion to invoice/order',
      'Paystack checkout + verified transfer & receipt upload workflow',
      'Outstanding balance tracker & 1-tap WhatsApp payment reminders',
      'Daily & monthly sales reconciliation reports',
      'Staff onboarding, Year 1 cloud hosting & 50/50 milestone deployment (optional self-hosted license available)',
    ],
    limitations:
      'Uses authorised Paystack webhooks and verified transfer records; does not claim automatic direct polling of arbitrary third-party bank accounts.',
    turnaroundTime: '3–5 business days',
    fulfilmentType: 'automation_project',
    active: true,
    sortOrder: 10,
  },
  {
    id: 'bs-operations-inventory',
    slug: 'operations-inventory',
    name: 'Product B: Inventory, Stock Theft & Profit Control',
    division: 'business_automation',
    priceNgn: 265000,
    priceMaxNgn: 420000,
    monthlyMaintenanceNgn: 0,
    depositPercent: 50,
    description:
      'Stop missing goods and staff stock theft. Track warehouse stock, supplier purchases, branch transfers, low-stock alerts, and real daily gross profit from your phone — built for Nigerian distributors & shops. Pay once, ₦0 monthly subscriptions.',
    deliverables: [
      'Configurable SKU catalogue (cartons, bags, litres, packs, units)',
      'Multi-branch stock balance & movement ledger (purchase, sale, adjustment, transfer)',
      'Supplier directory & purchase order cost tracking',
      'Automated low-stock alerts & daily gross-profit report',
      'Role-based permissions (owner margin view vs. clerk stock entry)',
      'Hands-on staff training & Year 1 cloud hosting included (optional self-hosted license available)',
    ],
    limitations:
      'Requires initial opening stock count from client; excludes physical barcode hardware unless added separately.',
    turnaroundTime: '5–7 business days',
    fulfilmentType: 'automation_project',
    active: true,
    sortOrder: 11,
  },
  {
    id: 'bs-sales-recovery',
    slug: 'sales-recovery',
    name: 'Product C: Sales Recovery CRM & Follow-Up Pipeline',
    division: 'business_automation',
    priceNgn: 175000,
    priceMaxNgn: 275000,
    monthlyMaintenanceNgn: 0,
    depositPercent: 50,
    description:
      'Stop losing paid ad leads and WhatsApp DMs because nobody followed up. Capture web & WhatsApp enquiries, assign sales agents, schedule follow-up dates, and track won/lost deals. One-time setup, ₦0 monthly subscriptions.',
    deliverables: [
      'Website form & authorised WhatsApp enquiry capture with opt-in/opt-out logs',
      'Lead qualification stages & sales-agent assignment',
      'Scheduled follow-up dates, 1-click WhatsApp follow-up & CSV export',
      'Quotation handoff & Google/Meta ad attribution tracking',
      'Lost-lead reason reporting & recovery dashboard (optional self-hosted license available)',
    ],
    limitations:
      'Uses authorised WhatsApp Business Platform workflows with explicit consent; unsolicited bulk messaging is not supported.',
    turnaroundTime: '5–7 business days',
    fulfilmentType: 'automation_project',
    active: true,
    sortOrder: 12,
  },
  {
    id: 'bs-whatsapp-kit-5k',
    slug: 'whatsapp-starter-kit',
    name: 'Tier 1: 24/7 WhatsApp Auto-Closer & Fake-Alert Proof Setup Kit',
    division: 'business_automation',
    priceNgn: 5000,
    priceMaxNgn: 5000,
    monthlyMaintenanceNgn: 0,
    depositPercent: 100,
    description:
      'Instant digital setup kit for Nigerian SMEs: ready-to-copy WhatsApp Business auto-reply & price-menu scripts, Paystack/Moniepoint payment-link guide to stop fake transfer alerts, plus a free live mobile preview of your business. ₦5,000 is 100% credited if you upgrade to a Done-For-You build.',
    deliverables: [
      'Ready-to-copy 24/7 WhatsApp Business auto-reply, price menu & closing scripts',
      'Step-by-step Paystack & Moniepoint verified payment-link setup guide (stop fake alerts)',
      '30-day WhatsApp Status & Meta Click-to-WhatsApp ad hook templates',
      'Free custom Mobile Website + WhatsApp Bot live preview for your business (₦5,000 credited on upgrade)',
    ],
    limitations:
      'Self-serve digital starter kit delivered immediately after payment confirmation; full Done-For-You custom integration is available in Tier 2 & Tier 3.',
    turnaroundTime: 'Instant digital delivery',
    fulfilmentType: 'digital_product',
    active: true,
    sortOrder: 13,
  },
  {
    id: 'bs-whatsapp-starter-80k',
    slug: 'whatsapp-starter-build',
    name: 'Tier 2: Official Mobile Website + 24/7 WhatsApp Auto-Closer',
    division: 'business_automation',
    priceNgn: 80000,
    priceMaxNgn: 80000,
    monthlyMaintenanceNgn: 0,
    depositPercent: 50,
    description:
      'Done-For-You Official Mobile Business Website + 24/7 WhatsApp Auto-Closer & Verified Payment Link setup. Pay ₦40,000 deposit to start and ₦40,000 balance only after testing live on your phone. Year 1 hosting & ₦0 monthly fees forever.',
    deliverables: [
      'Official Mobile Business Website + Google Maps visibility (Year 1 hosting included)',
      '24/7 WhatsApp Business auto-reply menu, FAQ & instant order capture',
      'Paystack & verified Moniepoint corporate transfer link integration',
      '48-hour delivery with ₦0 monthly retainers forever',
    ],
    limitations:
      'Includes 1 year cloud hosting on standard subdomain; dedicated .com domain + 3 corporate emails available as ₦150k Full Suite upgrade.',
    turnaroundTime: '48 hours',
    fulfilmentType: 'automation_project',
    active: true,
    sortOrder: 14,
  },
];
