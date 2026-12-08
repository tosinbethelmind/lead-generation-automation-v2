import type { BusinessDivisionKey } from '@/lib/commerce/googleTracking';

export type AdChannel = 'google' | 'meta';
export type AdCategory = 'business' | 'academic';

export interface AdChannelCopy {
  eyebrow: string;
  headline: string;
  altHeadlineB: string; // Controlled A/B test variant (problem vs outcome framing)
  subheadline: string;
  problemLead: string;
  ctaLabel: string;
  whatsappCtaLabel: string;
}

export interface AdCampaignSpec {
  slug: string;
  campaignKey: string;
  category: AdCategory;
  division: BusinessDivisionKey;
  serviceName: string;
  canonicalPath: string;
  priceHeadline: string;
  setupPriceNgn: number;
  monthlyPriceNgn: number;
  pricingNotes: string;
  exclusions: string[];
  targetAudience: string;
  google: AdChannelCopy;
  meta: AdChannelCopy;
  problems: string[];
  solutions: string[];
  deliverables: string[];
  demoTitle: string;
  demoDisclaimer: string;
  demoRows: Array<{ label: string; metric: string; status: string }>;
  demoUrl: string;
  objections: Array<{ q: string; a: string }>;
  whatsappPrefill: string;
  formOptions: string[];
}

export const AD_CAMPAIGNS: Record<string, AdCampaignSpec> = {
  'revenue-management': {
    slug: 'revenue-management',
    campaignKey: 'campaign_1_revenue_management',
    category: 'business',
    division: 'business_solutions',
    serviceName: 'SME Revenue, Invoice & Payment Management',
    canonicalPath: '/business-solutions/revenue-management',
    priceHeadline: '₦185,000 One-Time • ₦0 Monthly Fees',
    setupPriceNgn: 185000,
    monthlyPriceNgn: 0,
    pricingNotes:
      '50% milestone deposit (₦92,500) to begin setup; 50% balance (₦92,500) after live walkthrough on your phone. Includes Year 1 cloud hosting & ₦0 monthly subscriptions forever.',
    exclusions: [
      'Uses authorised Paystack webhooks and verified Moniepoint/corporate transfer confirmation workflows.',
      'Dedicated self-hosted deployment on your own Vercel/VPS & Supabase server is available as a separate add-on license.',
    ],
    targetAudience: 'Nigerian SMEs, wholesalers, distributors, contractors, clinics & service businesses',
    google: {
      eyebrow: 'Invoice, Customer Debt & Payment Tracking Software • Nigeria',
      headline: 'Stop Fake Transfer Alerts & Forgotten Customer Debts — Know Every Naira That Entered Today.',
      altHeadlineB: 'Invoice, Part-Payment & Verified Transfer Ledger for Nigerian Businesses (Pay Once).',
      subheadline:
        'Replace scattered WhatsApp transfer screenshots and paper notebooks with one live system that tracks quotes, invoices, part-payments, Paystack alerts, and daily cash collected — with ₦0 monthly subscriptions.',
      problemLead: 'How Nigerian businesses quietly lose ₦100k+ every month to messy payment records:',
      ctaLabel: 'CLAIM MY ONE-TIME SETUP',
      whatsappCtaLabel: 'CHAT ON WHATSAPP FOR LIVE DEMO',
    },
    meta: {
      eyebrow: 'Tired of Chasing Transfer Screenshots & Unpaid Balances?',
      headline: 'Stop Losing Money to Fake Alerts, Unrecorded Transfers & Forgotten Customer Balances.',
      altHeadlineB: 'Know Who Paid, Who Still Owes You & Exactly What Your Business Collected Today.',
      subheadline:
        'When quotes sit on one phone, bank alerts sit in WhatsApp, and customer balances live in notebooks, money leaks every week. Own your complete invoice & payment ledger once — no monthly rent.',
      problemLead: 'If your business still confirms sales from WhatsApp screenshots, this is costing you daily:',
      ctaLabel: 'CLAIM MY ONE-TIME SETUP',
      whatsappCtaLabel: 'SEE LIVE DEMO ON WHATSAPP',
    },
    problems: [
      'Fake bank transfer alerts and unverified payment screenshots at busy sales counters',
      'Customers owing balances that staff forget to follow up because invoices are scattered',
      'No instant daily collection report showing deposit paid vs. remaining balance',
      'Slow manual quoting that makes ready buyers go to faster competitors',
    ],
    solutions: [
      'Central customer ledger linking every quote, invoice, part-payment, and balance due',
      '1-click quotation-to-order conversion with automatic milestone payment tracking',
      'Paystack checkout + verified Moniepoint corporate transfer confirmation queue',
      '1-tap WhatsApp balance reminders and clean daily collection summaries',
    ],
    deliverables: [
      'Live isolated Customer, Quotation & Payment Ledger workspace',
      'Paystack payment verification & manual transfer approval desk',
      'Automated invoice breakdown & WhatsApp reminder templates',
      'Live remote training for owner & accounts staff (₦0 monthly fees)',
    ],
    demoTitle: 'Sample Workflow Preview (Quotation → Order → Balance)',
    demoDisclaimer: 'Sample demonstration values shown for workflow illustration.',
    demoRows: [
      { label: 'Quotation Converted', metric: 'QT-884210 → BM-884210', status: '50% Deposit Active' },
      { label: 'Verified Deposit', metric: '₦150,000 of ₦250,000', status: 'Balance Due: ₦100,000' },
      { label: 'Daily Collection Summary', metric: '4 Reconciled Orders', status: 'Verified' },
    ],
    demoUrl: '/business-solutions/revenue-management',
    objections: [
      {
        q: 'Are there any monthly subscription fees?',
        a: 'No. You pay ₦185,000 once (50% deposit to start) with Year 1 cloud hosting included and ₦0 monthly subscriptions forever. Future custom changes are strictly pay-as-you-go.',
      },
      {
        q: 'What if we want to host the system on our own server?',
        a: 'You own your data with CSV export anytime on our managed cloud. If your company prefers dedicated self-hosting on your own Vercel/VPS and Supabase database, we offer a separate Self-Hosted Deployment License.',
      },
      {
        q: 'How fast can we go live?',
        a: 'Workspace provisioning is immediate; full custom configuration and staff training take 3–5 business days.',
      },
    ],
    whatsappPrefill:
      'Hello Bethelmind, I want the Revenue, Invoice & Payment Management system (₦185,000 One-Time, ₦0/mo). Please show me a live demo.',
    formOptions: [
      'SME Revenue & Payment System (₦185,000 One-Time • ₦0/mo)',
      'Invoice + Customer Debt & Balance Reminder Workflow',
      'Paystack + Verified Transfer Reconciliation',
    ],
  },

  'inventory-control': {
    slug: 'inventory-control',
    campaignKey: 'campaign_2_inventory_control',
    category: 'business',
    division: 'business_solutions',
    serviceName: 'Business Inventory, Stock Theft & Profit Control',
    canonicalPath: '/business-solutions/operations-inventory',
    priceHeadline: '₦265,000 One-Time • ₦0 Monthly Fees',
    setupPriceNgn: 265000,
    monthlyPriceNgn: 0,
    pricingNotes:
      '50% milestone deposit (₦132,500) to begin setup; 50% balance (₦132,500) on live handover. Includes Year 1 cloud hosting & ₦0 monthly subscriptions forever.',
    exclusions: [
      'Physical barcode scanner hardware is optional; works out of the box on any Android phone, tablet, or laptop.',
      'Dedicated self-hosted deployment on your own server/database is available as a separate add-on license.',
    ],
    targetAudience: 'Nigerian wholesalers, distributors, supermarkets, pharmacies, building material & multi-branch shops',
    google: {
      eyebrow: 'Inventory, Stock Theft Prevention & Daily Profit Software • Nigeria',
      headline: 'Stop Missing Goods & Staff Stock Theft — Track Every Carton, Branch & True Daily Profit.',
      altHeadlineB: 'Wholesale & Shop Inventory Control Software in Nigeria (Pay Once • ₦0/mo).',
      subheadline:
        'Know exact warehouse stock, supplier purchases, branch transfers, low-stock alerts, and real daily gross profit from your phone — without paying monthly software rent.',
      problemLead: 'Where Nigerian shop owners, wholesalers, and distributors lose margin every week:',
      ctaLabel: 'CLAIM MY INVENTORY SYSTEM',
      whatsappCtaLabel: 'BOOK LIVE DEMO ON WHATSAPP',
    },
    meta: {
      eyebrow: 'For Shop Owners, Wholesalers & Multi-Branch Distributors',
      headline: 'Stop Missing Goods in Your Shop or Warehouse — Track Every Sale, Transfer & True Profit.',
      altHeadlineB: 'Know Exactly What Left the Store, Who Moved It & How Much Profit You Actually Made.',
      subheadline:
        'Unrecorded sales, missing cartons, and late restocks silently eat your working capital. Control your stock, suppliers, and daily profit margin from your phone — pay once, own it for life.',
      problemLead: 'Do any of these daily warehouse & shop headaches sound familiar?',
      ctaLabel: 'CLAIM MY INVENTORY SYSTEM',
      whatsappCtaLabel: 'CHAT ON WHATSAPP FOR DEMO',
    },
    problems: [
      'Missing stock and unexplained gaps between physical count and paper records',
      'Sales staff selling items without logging or hiding true cost-vs-profit margins',
      'Running out of fast-moving products because nobody noticed low stock early',
      'Revenue looks big on paper while rising supplier prices quietly wipe out your profit',
    ],
    solutions: [
      'Every purchase, sale, adjustment, and branch transfer logged with staff & timestamp',
      'Negative-stock guard stops staff from recording sales above verified stock',
      'Automatic low-stock alerts when any SKU drops below your reorder level',
      'Real-time cost price vs. selling price tracking for instant daily gross profit',
    ],
    deliverables: [
      'Isolated SKU catalogue, Supplier directory & Multi-branch ledger',
      'Full stock movement history (Purchases, Sales, Adjustments, Transfers)',
      'Low-stock alert dashboard & daily gross-profit report',
      'Staff role separation & live remote training (₦0 monthly fees)',
    ],
    demoTitle: 'Sample Stock & Margin Control Preview',
    demoDisclaimer: 'Sample SKU figures shown for workflow demonstration.',
    demoRows: [
      { label: 'SKU Stock Ledger', metric: '50kg Rice • 42 Bags', status: 'Above Reorder (10)' },
      { label: 'Low-Stock Trigger', metric: '25L Veg Oil • 4 Kegs', status: 'Reorder Alert' },
      { label: 'Daily Gross Profit View', metric: 'Sales ₦480k − Cost ₦395k', status: 'Est. Margin ₦85k' },
    ],
    demoUrl: '/business-solutions/operations-inventory',
    objections: [
      {
        q: 'Are there monthly fees per branch or user?',
        a: 'No. You pay ₦265,000 once (50% deposit to start) with Year 1 cloud hosting included and ₦0 monthly subscriptions forever.',
      },
      {
        q: 'Can we hide cost prices from sales clerks?',
        a: 'Yes. Owner/manager margin views are separated from clerk stock entry.',
      },
      {
        q: 'What if we want to host it on our own company server?',
        a: 'You can export your full data anytime on our managed cloud, or request a separate Dedicated Self-Hosted Deployment License for your own VPS/Vercel and database.',
      },
    ],
    whatsappPrefill:
      'Hello Bethelmind, I want the Inventory & Stock Theft Control system (₦265,000 One-Time, ₦0/mo). Please book my live demo.',
    formOptions: [
      'Inventory & Stock Control System (₦265,000 One-Time • ₦0/mo)',
      'Multi-Branch Stock & Transfer Tracking',
      'Distributor Costing & Daily Gross Profit Control',
    ],
  },

  'sales-recovery': {
    slug: 'sales-recovery',
    campaignKey: 'campaign_3_sales_recovery',
    category: 'business',
    division: 'business_solutions',
    serviceName: 'Sales Recovery CRM & Follow-Up Pipeline',
    canonicalPath: '/business-solutions/sales-recovery',
    priceHeadline: '₦175,000 One-Time • ₦0 Monthly Fees',
    setupPriceNgn: 175000,
    monthlyPriceNgn: 0,
    pricingNotes:
      '50% milestone deposit (₦87,500) to begin setup; 50% balance (₦87,500) on handover. Includes Year 1 cloud hosting & ₦0 monthly subscriptions forever.',
    exclusions: [
      'Does not include paid Google/Meta ad spend budget or unsolicited bulk WhatsApp blasting.',
      'Dedicated self-hosted deployment on your own server/database is available as a separate add-on license.',
    ],
    targetAudience: 'Solar dealers, real estate firms, clinics, auto dealers, schools & Nigerian service businesses',
    google: {
      eyebrow: 'Sales Follow-Up CRM & Lead Recovery System • Nigeria',
      headline: 'Stop Losing Paying Customers Because Staff Forgot to Follow Up on Quotes & WhatsApp DMs.',
      altHeadlineB: 'Capture Every Lead, Assign Sales Staff & Recover Unpaid Quotes (Pay Once).',
      subheadline:
        'Connect your website enquiries and WhatsApp leads into one pipeline with staff assignment, follow-up dates, lost-deal tracking, and ad ROI reporting — with ₦0 monthly fees.',
      problemLead: 'Why your Google and Instagram ads burn cash when enquiries land in unmonitored chats:',
      ctaLabel: 'CLAIM MY SALES CRM',
      whatsappCtaLabel: 'DISCUSS SALES RECOVERY ON WHATSAPP',
    },
    meta: {
      eyebrow: 'Spending Money on Ads While Leads Die in WhatsApp?',
      headline: 'Stop Losing Paid Enquiries Because Nobody Followed Up After Day 1.',
      altHeadlineB: 'Turn Ignored WhatsApp DMs & Unpaid Quotes Into Tracked Cash.',
      subheadline:
        'You already pay for clicks and DMs. When staff delay replies, forget to log quotes, or stop following up, your ad budget feeds your competitors. Own your Sales CRM once — no monthly subscriptions.',
      problemLead: 'Every unanswered DM or forgotten quote is cash walking out the door:',
      ctaLabel: 'CLAIM MY SALES CRM',
      whatsappCtaLabel: 'CHAT WITH US ON WHATSAPP',
    },
    problems: [
      'Google & Instagram ad leads sitting ignored in personal staff WhatsApp phones',
      'Zero accountability on which sales rep handled a lead or why a buyer walked away',
      'Quotes sent to hot prospects with no scheduled follow-up reminder',
      'No idea which ad campaign actually produced paying customers vs. time-wasters',
    ],
    solutions: [
      'Central enquiry capture with automatic UTM & GCLID/fbclid ad attribution',
      'Clear pipeline stages, sales-agent assignment, and scheduled follow-up dates',
      '1-click WhatsApp follow-up launch & lost-lead reason analytics',
      'CSV export & real-time conversion tracking from enquiry to paid order',
    ],
    deliverables: [
      'Custom lead-capture forms & Sales Recovery CRM workspace',
      'Agent assignment, follow-up date & lost-reason tracking pipeline',
      'Campaign attribution & conversion reporting view',
      'Team onboarding & follow-up playbook setup (₦0 monthly fees)',
    ],
    demoTitle: 'Sample Sales Recovery Pipeline Preview',
    demoDisclaimer: 'Sample CRM pipeline stages shown for illustration.',
    demoRows: [
      { label: 'New Ad Enquiry', metric: 'Solar 5kVA Quote • Ikeja', status: 'Assigned to Agent' },
      { label: 'Follow-Up Scheduled', metric: 'Quotation Sent • ₦1.4M', status: 'Due Today' },
      { label: 'Campaign Attribution', metric: 'Google Search → Paid Order', status: 'Verified Sale' },
    ],
    demoUrl: '/business-solutions/sales-recovery',
    objections: [
      {
        q: 'Do we pay per sales agent every month?',
        a: 'No. You pay ₦175,000 once (50% deposit to start) with Year 1 cloud hosting included and ₦0 monthly per-seat fees forever.',
      },
      {
        q: 'Can we track whether Google or Instagram ads brought the sale?',
        a: 'Yes. UTM parameters and click IDs (GCLID/fbclid) are captured automatically from first visit.',
      },
      {
        q: 'What if we want to self-host on our own server?',
        a: 'You can export your leads to CSV anytime, or purchase a Dedicated Self-Hosted Deployment License to run it on your own VPS/Vercel and database.',
      },
    ],
    whatsappPrefill:
      'Hello Bethelmind, I want the Sales Recovery CRM (₦175,000 One-Time, ₦0/mo). Please show me how it works for my sales team.',
    formOptions: [
      'Sales Recovery CRM (₦175,000 One-Time • ₦0/mo)',
      'WhatsApp Lead Routing + Follow-Up Pipeline',
      'Ad Attribution & Lost-Lead Reporting',
    ],
  },

  'whatsapp-automation': {
    slug: 'whatsapp-automation',
    campaignKey: 'campaign_4_whatsapp_automation',
    category: 'business',
    division: 'business_solutions',
    serviceName: '24/7 WhatsApp Business Auto-Closer & Payment Kit',
    canonicalPath: '/ads/business/whatsapp-automation',
    priceHeadline: 'Start at ₦5,000 Kit • ₦80k Starter Build • ₦135k+ Full Suite (₦0/mo)',
    setupPriceNgn: 5000,
    monthlyPriceNgn: 0,
    pricingNotes:
      'Tier 1: ₦5,000 Instant Setup Kit (100% credited on upgrade). Tier 2: ₦80,000 Mobile Website + WhatsApp Closer (₦40,000 deposit). Tier 3: ₦135,000 Basic / ₦225,000 Full Automation Suite. ₦0 monthly retainers to Bethelmind forever.',
    exclusions: [
      'Meta WhatsApp Cloud API conversation charges (if applicable) are billed directly by Meta on your own account.',
      'Dedicated self-hosted deployment on your own server is available as a separate add-on license.',
    ],
    targetAudience: 'Retailers, clinics, salons, logistics, real estate & busy WhatsApp-first Nigerian businesses',
    google: {
      eyebrow: 'WhatsApp Auto-Reply, Price Menu & Booking Bot • Nigeria',
      headline: 'Stop Answering Endless "How Much?" DMs — Automate Prices, Orders & Payments on WhatsApp 24/7.',
      altHeadlineB: '24/7 WhatsApp Price List, Booking Capture & Paystack Link Automation (Start from ₦5,000).',
      subheadline:
        'Stop losing impatient buyers to slow replies and fake transfer screenshots. Start immediately with our ₦5,000 Setup Kit, or let us build your full Mobile Website + 24/7 WhatsApp Closer in 48 hours with ₦0 monthly fees.',
      problemLead: 'What happens when 15 buyers message your WhatsApp at the same time:',
      ctaLabel: 'GET THE ₦5,000 KIT OR BOOK SETUP',
      whatsappCtaLabel: 'TEST LIVE WHATSAPP DEMO',
    },
    meta: {
      eyebrow: 'Tired of Answering "How Much?" & Sending Account Numbers Manually?',
      headline: 'Stop Losing WhatsApp Buyers to Slow Replies & Fake Transfer Alerts — Automate Orders 24/7.',
      altHeadlineB: 'Turn Your WhatsApp Into a 24/7 Sales & Verified Payment Machine (Start at ₦5,000).',
      subheadline:
        'Nigerian buyers message on WhatsApp expecting instant answers on price, location, and how to pay. Start today with our ₦5,000 Auto-Closer Kit, or upgrade to a Done-For-You Mobile Website + Bot with ₦0 monthly fees.',
      problemLead: 'If your team copies and pastes the same 10 price answers and bank details every day:',
      ctaLabel: 'START FOR ₦5,000 NOW',
      whatsappCtaLabel: 'SEE LIVE DEMO ON WHATSAPP',
    },
    problems: [
      'Customers message after hours or during rush hours and buy from competitors before you reply',
      'Staff waste hours copying and pasting the same prices, bank details, and office address',
      'Order and booking details get buried in messy unstructured chat threads',
      'No clean handover between automated FAQ replies and a real human salesperson',
    ],
    solutions: [
      'Instant keyword & menu replies for FAQs, product prices, and service packages',
      'Guided booking & order capture that collects name, need, and location cleanly',
      'Optional Paystack payment link trigger so ready buyers can pay immediately',
      '1-word ("AGENT") human handover to your sales or support desk anytime',
    ],
    deliverables: [
      'WhatsApp Automation Studio with editable FAQ/price menu & live simulator',
      'Booking/order capture & opt-in/opt-out compliance audit log',
      'Human handover rules & escalation phone routing',
      'Meta Cloud API webhook setup & team walkthrough (₦0 monthly fees)',
    ],
    demoTitle: 'Sample WhatsApp Automation Capabilities',
    demoDisclaimer: 'Interactive workflow simulator included inside your Client Workspace Portal.',
    demoRows: [
      { label: 'FAQ & Price Menu', metric: 'Instant Structured Reply', status: '24/7 Active' },
      { label: 'Booking Capture', metric: 'Name + Service + Preferred Date', status: 'Logged to CRM' },
      { label: 'Human Handover', metric: 'Custom / Bulk Order Request', status: 'Routed to Agent' },
    ],
    demoUrl: '/business-automation',
    objections: [
      {
        q: 'Are there any monthly fees to Bethelmind?',
        a: 'No. You pay a one-time setup fee (from ₦135,000 Basic or ₦225,000 Suite) with ₦0 monthly retainers to Bethelmind. Official Meta Cloud API conversation charges, if applicable, are paid directly to Meta.',
      },
      {
        q: 'Can my staff take over any chat whenever they want?',
        a: 'Yes. Customers can type "AGENT" or trigger custom handover keywords to route straight to your human desk.',
      },
      {
        q: 'What if we want to host the automation on our own server?',
        a: 'You can manage all flows directly in your portal on our cloud, or request a separate Dedicated Self-Hosted Deployment License for your own VPS/Vercel.',
      },
    ],
    whatsappPrefill:
      'Hello Bethelmind, I saw your WhatsApp Auto-Closer page. I want to start with the ₦5,000 Setup Kit / see a live demo for my business.',
    formOptions: [
      'Tier 1: ₦5,000 WhatsApp Auto-Closer & Fake-Alert Setup Kit (Instant)',
      'Tier 2: ₦80,000 Mobile Website + 24/7 WhatsApp Closer (₦40,000 Deposit)',
      'Tier 3: ₦135,000 Basic / ₦225,000 Full Business Automation Suite',
    ],
  },

  'statistical-analysis': {
    slug: 'statistical-analysis',
    campaignKey: 'campaign_5_statistical_analysis',
    category: 'academic',
    division: 'academic_research',
    serviceName: 'SPSS, STATA & NVivo Statistical Analysis Support',
    canonicalPath: '/academic-research/statistical-analysis',
    priceHeadline: 'Starting from ₦45,000',
    setupPriceNgn: 45000,
    monthlyPriceNgn: 0,
    pricingNotes:
      '60% initial milestone (₦27,000) to begin data cleaning and analysis; 40% balance (₦18,000) upon walkthrough of results tables and interpretation.',
    exclusions: [
      'Legitimate analytical consulting and statistical interpretation support only; student retains full authorship.',
      'Does not fabricate survey responses or manipulate statistical significance.',
    ],
    targetAudience: 'Nigerian undergraduate, MSc, MBA & PhD researchers with collected data',
    google: {
      eyebrow: 'SPSS, STATA, R & NVivo Statistical Analysis • Nigeria',
      headline: 'Need Help Analysing Your Research Data? Get Professional SPSS, STATA and NVivo Support.',
      altHeadlineB: 'Clean Data, Accurate Regression & APA Chapter 4 Interpretation.',
      subheadline:
        'From questionnaire coding and diagnostic checks to regression, ANOVA, SEM, and NVivo thematic coding — delivered with clear APA results tables.',
      problemLead: 'Why collected research data often stalls at Chapter 4:',
      ctaLabel: 'DISCUSS MY DATA ANALYSIS',
      whatsappCtaLabel: 'CHAT ON WHATSAPP ABOUT MY DATA',
    },
    meta: {
      eyebrow: 'Collected Your Research Data Already?',
      headline: 'Need Help Analysing Your Research Data? Get Professional SPSS, STATA and NVivo Support.',
      altHeadlineB: 'Turn Raw Questionnaires or Panel Data Into Supervisor-Ready Results Tables.',
      subheadline:
        'Stop guessing which statistical test fits your hypotheses. Work with a research analyst who cleans your data, runs the right diagnostics, and walks you through every table.',
      problemLead: 'Common Chapter 4 roadblocks we help researchers resolve:',
      ctaLabel: 'DISCUSS MY DATA ANALYSIS',
      whatsappCtaLabel: 'SEND DATA QUESTIONS ON WHATSAPP',
    },
    problems: [
      'Unsure whether your hypotheses call for regression, ANOVA, chi-square, or non-parametric tests',
      'Missing values, reverse-coded Likert items, or assumption violations (normality, multicollinearity)',
      'Raw software outputs that supervisors reject because they are not formatted in APA tables',
      'Difficulty explaining p-values, R², and qualitative themes clearly during defence',
    ],
    solutions: [
      'Systematic data cleaning, coding verification, and reliability testing (Cronbach’s alpha)',
      'Descriptive & inferential analysis in SPSS, STATA, R, or qualitative coding in NVivo',
      'Clean APA-formatted results tables with plain-English Chapter 4 interpretation',
      '1-on-1 walkthrough so you can defend every test and finding confidently',
    ],
    deliverables: [
      'Cleaned dataset & software output files (.spv / .dta / .nvp)',
      'Formatted descriptive & hypothesis-testing tables',
      'Plain-English interpretation aligned to your research objectives',
      'Walkthrough session for supervisor feedback & defence prep',
    ],
    demoTitle: 'Sample Anonymised Statistical Output Preview',
    demoDisclaimer: 'Anonymised sample output shown for demonstration of table clarity.',
    demoRows: [
      { label: 'Reliability Check', metric: 'Cronbach’s α = 0.84 (18 items)', status: 'Acceptable' },
      { label: 'Multiple Regression', metric: 'R² = 0.42, F(3, 214) = 51.6, p < .001', status: 'APA Table Ready' },
      { label: 'NVivo Thematic Matrix', metric: '4 Core Themes • 22 Coded Interviews', status: 'Verified' },
    ],
    demoUrl: '/academic-research/statistical-analysis',
    objections: [
      {
        q: 'Do you maintain student authorship and academic integrity?',
        a: 'Yes. We provide legitimate statistical analysis, methodological guidance, and interpretation walkthroughs. You remain the sole author of your work.',
      },
      {
        q: 'What software tools do you support?',
        a: 'SPSS, STATA, R, EViews, SmartPLS, and NVivo for qualitative thematic coding.',
      },
      {
        q: 'How is payment structured?',
        a: 'Starting from ₦45,000 (60% initial milestone, 40% upon completion and walkthrough). Final quote depends on dataset complexity.',
      },
    ],
    whatsappPrefill:
      'Hello Bethelmind, I saw your advertisement for SPSS/STATA/NVivo Statistical Analysis (from ₦45,000). I would like to discuss my dataset and research objectives.',
    formOptions: [
      'SPSS Quantitative Analysis',
      'STATA / Econometric Panel Analysis',
      'NVivo Qualitative Thematic Analysis',
      'R / Structural Equation Modelling',
    ],
  },

  'msc-mba': {
    slug: 'msc-mba',
    campaignKey: 'campaign_6_msc_mba',
    category: 'academic',
    division: 'academic_research',
    serviceName: 'MSc / MBA Dissertation Methodology Consultation',
    canonicalPath: '/academic-research/msc-mba-dissertation',
    priceHeadline: 'Starting from ₦75,000',
    setupPriceNgn: 75000,
    monthlyPriceNgn: 0,
    pricingNotes:
      '60% initial milestone (₦45,000) to begin; 40% balance (₦30,000) on completion of agreed consultation milestones.',
    exclusions: [
      'Ethical academic consultation and methodology coaching only; we do not sell pre-written dissertations.',
    ],
    targetAudience: 'MSc & MBA postgraduate students working on proposals, methodology & analysis',
    google: {
      eyebrow: 'MSc & MBA Dissertation Consultation • Nigeria',
      headline: 'Struggling With Your MSc or MBA Research? Get Expert Research Methodology Guidance.',
      altHeadlineB: 'Align Your Topic, Research Questions, Methodology & Data Analysis.',
      subheadline:
        'Structured 1-on-1 methodology consultation covering problem framing, conceptual frameworks, instrument design, and analytical alignment.',
      problemLead: 'Where MSc and MBA dissertations get delayed by supervisor revisions:',
      ctaLabel: 'BOOK A RESEARCH CONSULTATION',
      whatsappCtaLabel: 'CHAT ON WHATSAPP',
    },
    meta: {
      eyebrow: 'For Busy MSc & MBA Candidates',
      headline: 'Struggling With Your MSc or MBA Research? Get Expert Research Methodology Guidance.',
      altHeadlineB: 'Move Past Supervisor Revisions With Clear Methodology & Analysis Support.',
      subheadline:
        'Balancing work, coursework, and a postgraduate dissertation is tough. Get structured methodological guidance so every chapter aligns cleanly.',
      problemLead: 'Does your supervisor keep returning your proposal or Chapter 3?',
      ctaLabel: 'BOOK A RESEARCH CONSULTATION',
      whatsappCtaLabel: 'BOOK CONSULTATION ON WHATSAPP',
    },
    problems: [
      'Research objectives, hypotheses, and questionnaire items that do not align cleanly',
      'Repeated supervisor feedback requesting clearer methodology justification',
      'Difficulty choosing the right sample size and sampling technique',
      'Uncertainty on how to link literature gaps to empirical analysis',
    ],
    solutions: [
      'Topic & research-gap alignment review against your department guidelines',
      'Structured Chapter 3 methodology design (population, sampling, instrument validity)',
      'Pilot-test reliability review and statistical analysis alignment',
      'Clear milestone feedback sessions via WhatsApp or video call',
    ],
    deliverables: [
      'Research Alignment Matrix (Objectives → Questions → Analytical Tests)',
      'Methodology & sampling justification notes',
      'Questionnaire / interview guide critique & refinement',
      'Defence readiness coaching on your chosen methods',
    ],
    demoTitle: 'Sample MSc/MBA Consultation Deliverable',
    demoDisclaimer: 'Anonymised consultation framework preview.',
    demoRows: [
      { label: 'Alignment Matrix', metric: '4 Objectives Mapped to Tests', status: 'Supervisor Ready' },
      { label: 'Sampling Plan', metric: 'Yamane / Cochran Justification', status: 'Documented' },
      { label: 'Instrument Review', metric: 'Likert Construct Alignment', status: 'Validated' },
    ],
    demoUrl: '/academic-research/msc-mba-dissertation',
    objections: [
      {
        q: 'Is this ethical and compliant with university rules?',
        a: 'Yes. We provide methodological consultation, instrument review, and analytical coaching while preserving 100% student authorship.',
      },
      {
        q: 'Can you review feedback from my supervisor?',
        a: 'Yes. You can share your supervisor’s comments so our consultation addresses each methodological point directly.',
      },
      {
        q: 'How much does consultation cost?',
        a: 'Packages start from ₦75,000 with a 60/40 milestone split based on scope.',
      },
    ],
    whatsappPrefill:
      'Hello Bethelmind, I saw your advertisement for MSc/MBA Research Methodology Consultation (from ₦75,000). I would like to book a consultation.',
    formOptions: [
      'MSc Dissertation Methodology Consultation',
      'MBA Applied Research Consultation',
      'Proposal & Chapter 3 Review',
      'Full Methodology + Data Analysis Support',
    ],
  },

  phd: {
    slug: 'phd',
    campaignKey: 'campaign_7_phd_methodology',
    category: 'academic',
    division: 'academic_research',
    serviceName: 'PhD Research Methodology Consultation',
    canonicalPath: '/academic-research/phd-methodology',
    priceHeadline: 'Starting from ₦150,000',
    setupPriceNgn: 150000,
    monthlyPriceNgn: 0,
    pricingNotes:
      '60% initial milestone (₦90,000) to initiate; 40% balance (₦60,000) upon delivery of agreed methodology & analytical blueprint.',
    exclusions: [
      'Advisory methodological consultation only; doctoral candidate retains full authorship and scholarly ownership.',
    ],
    targetAudience: 'PhD / Doctoral researchers designing complex quantitative, qualitative, or mixed-methods studies',
    google: {
      eyebrow: 'PhD Research Methodology Consultation • Nigeria & Diaspora',
      headline: 'Strengthen Your PhD Research Design With Expert Methodological Guidance.',
      altHeadlineB: 'Rigorous PhD Research Design, Conceptual Frameworks & Advanced Modelling.',
      subheadline:
        'Work with senior research methodologists on research philosophy, conceptual frameworks, sampling strategy, instrument validation, and advanced analytical modelling.',
      problemLead: 'Where doctoral proposals face panel scrutiny:',
      ctaLabel: 'DISCUSS MY PHD RESEARCH',
      whatsappCtaLabel: 'DISCUSS PHD DESIGN ON WHATSAPP',
    },
    meta: {
      eyebrow: 'Doctoral Proposal & Methodology Advisory',
      headline: 'Strengthen Your PhD Research Design With Expert Methodological Guidance.',
      altHeadlineB: 'Prepare a Defensible PhD Methodology Before Your Departmental Seminar.',
      subheadline:
        'Doctoral panels expect airtight alignment between ontology, epistemology, conceptual framework, sampling, and estimation models. Get structured senior advisory support.',
      problemLead: 'Preparing for proposal defence or external examiner review?',
      ctaLabel: 'DISCUSS MY PHD RESEARCH',
      whatsappCtaLabel: 'CHAT ON WHATSAPP',
    },
    problems: [
      'Weak linkage between theoretical framework, conceptual model, and testable hypotheses',
      'Panel questions on mixed-methods sequencing, endogeneity, or sample power',
      'Complex instrument validation (EFA/CFA, construct validity, pilot reliability)',
      'Choosing between SEM, hierarchical regression, panel econometrics, or grounded theory',
    ],
    solutions: [
      'Research design & philosophical alignment review (positivist, interpretivist, pragmatist)',
      'Conceptual framework & hypothesis architecture critique',
      'Sampling strategy, power analysis, and instrument validation guidance',
      'Advanced analytical plan (SEM, Panel GMM, DID, Mixed-Methods triangulation)',
    ],
    deliverables: [
      'PhD Methodological Blueprint & Analytical Decision Matrix',
      'Construct Operationalisation & Instrument Validation Plan',
      'Advanced Estimation / Qualitative Coding Protocol',
      'Mock defence Q&A preparation on methodological choices',
    ],
    demoTitle: 'Sample PhD Methodological Blueprint Preview',
    demoDisclaimer: 'Anonymised doctoral consultation deliverable structure.',
    demoRows: [
      { label: 'Research Design', metric: 'Explanatory Sequential Mixed-Methods', status: 'Justified' },
      { label: 'Sample Power', metric: 'G*Power Minimum N = 312 (α = 0.05)', status: 'Verified' },
      { label: 'Analytical Protocol', metric: 'PLS-SEM + Thematic Triangulation', status: 'Panel Ready' },
    ],
    demoUrl: '/academic-research/phd-methodology',
    objections: [
      {
        q: 'How do you protect doctoral academic integrity?',
        a: 'We operate strictly as methodological and analytical advisors. You retain 100% authorship, data ownership, and scholarly responsibility.',
      },
      {
        q: 'Can you work with Nigerian and UK/international PhD formats?',
        a: 'Yes. We align our consultation with your university’s specific doctoral handbook and supervisor feedback.',
      },
      {
        q: 'What is the starting fee?',
        a: 'PhD methodology consultation starts at ₦150,000, structured in 60/40 milestones.',
      },
    ],
    whatsappPrefill:
      'Hello Bethelmind, I saw your advertisement for PhD Research Methodology Consultation (from ₦150,000). I would like to discuss my doctoral research design.',
    formOptions: [
      'PhD Research Design & Methodology Blueprint',
      'Conceptual Framework & Instrument Validation',
      'Advanced SEM / Econometric / Mixed-Methods Plan',
      'Proposal / Viva Defence Methodology Review',
    ],
  },
};
