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
    serviceName: 'SME Revenue & Payment Management',
    canonicalPath: '/business-solutions/revenue-management',
    priceHeadline: '₦150,000 setup + ₦25,000/month',
    setupPriceNgn: 150000,
    monthlyPriceNgn: 25000,
    pricingNotes:
      '60% setup deposit (₦90,000) to begin configuration; 40% balance (₦60,000) after staging walkthrough. Monthly plan covers hosting, Paystack webhook monitoring, and backups.',
    exclusions: [
      'Uses authorised Paystack webhooks and verified corporate transfer records; does not claim automatic direct polling of arbitrary third-party bank accounts.',
      'Does not replace statutory tax filing or external ERP accounting unless scoped separately.',
    ],
    targetAudience: 'Nigerian SMEs, wholesalers, distributors, retailers & service businesses',
    google: {
      eyebrow: 'Business Revenue & Payment Management System • Nigeria',
      headline: 'Know Who Has Paid, Who Owes You and Exactly What Your Business Collected.',
      altHeadlineB: 'Quotations, Invoices, Customer Balances & Verified Payments in One Ledger.',
      subheadline:
        'Connect customer records, quotations, invoices, Paystack payments, verified corporate transfers, and daily collection reports in one system.',
      problemLead: 'Why growing Nigerian SMEs lose visibility over daily collections:',
      ctaLabel: 'REQUEST A LIVE DEMO',
      whatsappCtaLabel: 'CHAT ON WHATSAPP FOR DEMO',
    },
    meta: {
      eyebrow: 'For Business Owners Tired of Chasing Transfer Receipts',
      headline: 'Stop Guessing Who Paid, Who Still Owes You, and What Entered Today.',
      altHeadlineB: 'Know Who Has Paid, Who Owes You and Exactly What Your Business Collected.',
      subheadline:
        'When quotations live on one phone, transfer screenshots sit in WhatsApp, and balances live in notebooks, money leaks quietly. See every quote, verified payment, and balance due in one place.',
      problemLead: 'If your accounts team still reconciles sales from WhatsApp screenshots, look familiar:',
      ctaLabel: 'REQUEST A LIVE DEMO',
      whatsappCtaLabel: 'SEE DEMO ON WHATSAPP',
    },
    problems: [
      'Unrecorded bank transfers and fake alert confusion at busy sales counters',
      'Unpaid customer balances forgotten because invoices are scattered across laptops and chats',
      'No single daily collection report showing deposit paid vs. remaining balance',
      'Slow manual quoting that delays customer payment decisions',
    ],
    solutions: [
      'Structured customer ledger linking every quote, order, deposit, and remaining balance',
      '1-click quotation-to-order conversion with automatic 60/40 milestone tracking',
      'Paystack checkout integration + verified Moniepoint corporate transfer confirmation queue',
      'Ready-to-send WhatsApp balance reminders and daily/monthly revenue summaries',
    ],
    deliverables: [
      'Configured Customer, Quotation & Order Ledger workspace',
      'Paystack payment verification & manual transfer approval desk',
      'Automated quotation reference & invoice breakdown workflow',
      'Live remote training for owner and accounts staff',
    ],
    demoTitle: 'Sample Workflow Preview (Quotation → Order → Balance)',
    demoDisclaimer: 'Sample demonstration values shown for workflow illustration.',
    demoRows: [
      { label: 'Quotation Converted', metric: 'QT-884210 → BM-884210', status: '60% Deposit Active' },
      { label: 'Verified Deposit', metric: '₦150,000 of ₦250,000', status: 'Balance Due: ₦100,000' },
      { label: 'Daily Collection Summary', metric: '4 Reconciled Orders', status: 'Verified' },
    ],
    demoUrl: '/business-solutions/revenue-management',
    objections: [
      {
        q: 'Does this connect to any Nigerian bank account automatically?',
        a: 'No. We use authorised Paystack payment webhooks and verified corporate transfer confirmation workflows so your records remain accurate and compliant.',
      },
      {
        q: 'Do my staff need accounting software training?',
        a: 'No. We configure the ledger around your business workflow and train your staff via live remote walkthrough.',
      },
      {
        q: 'How long does setup take?',
        a: 'Standard configuration and staging review take 5–7 business days after receiving your price list and settlement details.',
      },
    ],
    whatsappPrefill:
      'Hello Bethelmind, I saw your advertisement for Revenue & Payment Management (₦150,000 setup + ₦25,000/mo). I would like to see a live demonstration and discuss my business.',
    formOptions: [
      'SME Revenue & Payment Management (₦150,000 setup)',
      'Quotations + Balance Reminder Workflow',
      'Paystack + Verified Transfer Reconciliation',
    ],
  },

  'inventory-control': {
    slug: 'inventory-control',
    campaignKey: 'campaign_2_inventory_control',
    category: 'business',
    division: 'business_solutions',
    serviceName: 'Business Inventory & Operations Control',
    canonicalPath: '/business-solutions/operations-inventory',
    priceHeadline: '₦220,000 setup + ₦35,000/month',
    setupPriceNgn: 220000,
    monthlyPriceNgn: 35000,
    pricingNotes:
      '60% setup deposit (₦132,000) to begin; 40% balance (₦88,000) before handover. Monthly plan covers cloud database, multi-branch sync, and support.',
    exclusions: [
      'Physical barcode scanner hardware is not included; standard browser/mobile SKU entry is included.',
      'Custom ERP or legacy desktop accounting bridges are scoped separately if required.',
    ],
    targetAudience: 'Nigerian wholesalers, distributors, supermarkets, FMCG operators & multi-location businesses',
    google: {
      eyebrow: 'Business Inventory & Operations Control • Nigeria',
      headline: 'Stop Losing Money Through Poor Stock Control.',
      altHeadlineB: 'Track Stock Movement, Purchases, Transfers & Daily Gross Profit.',
      subheadline:
        'Control your product catalogue, warehouse stock, supplier purchases, branch transfers, low-stock alerts, and estimated gross profit in one system.',
      problemLead: 'Where distributors and wholesalers lose margin every week:',
      ctaLabel: 'BOOK MY INVENTORY SYSTEM DEMO',
      whatsappCtaLabel: 'BOOK DEMO ON WHATSAPP',
    },
    meta: {
      eyebrow: 'For Wholesalers, Distributors & Multi-Branch Operators',
      headline: 'Stop Losing Money Through Poor Stock Control.',
      altHeadlineB: 'Know Exactly What Left the Warehouse, Who Moved It & Your True Profit.',
      subheadline:
        'Unrecorded stock issues, missing cartons, and delayed restock decisions silently eat your cashflow. Track every purchase, sale, transfer, and margin from your phone.',
      problemLead: 'Recognise any of these daily warehouse headaches?',
      ctaLabel: 'BOOK MY INVENTORY SYSTEM DEMO',
      whatsappCtaLabel: 'CHAT ON WHATSAPP FOR DEMO',
    },
    problems: [
      'Missing stock and unexplained variances between physical count and paper books',
      'No real-time visibility across branches or warehouse locations',
      'Running out of fast-moving SKUs because reorder alerts arrive too late',
      'Revenue looks healthy on paper while rising supplier costs quietly erase gross profit',
    ],
    solutions: [
      'Every purchase, sale, adjustment, and branch transfer logged with user attribution',
      'Negative-stock guard prevents recording sales that exceed verified stock',
      'Automated low-stock alerts based on configurable reorder levels per SKU',
      'Live cost-price vs. selling-price tracking for daily estimated gross profit visibility',
    ],
    deliverables: [
      'Tenant-isolated SKU catalogue, Supplier directory & Branch setup',
      'Stock movement ledger (Purchases, Sales, Adjustments, Transfers)',
      'Low-stock alert dashboard & daily gross-profit summary',
      'Role-based staff permissions & remote onboarding walkthrough',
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
        q: 'Can we manage multiple branches or warehouses?',
        a: 'Yes. Branches and stock transfers are built into the inventory ledger with tenant isolation.',
      },
      {
        q: 'Are internal cost prices hidden from regular sales staff?',
        a: 'Yes. Role-based permissions separate owner/manager margin views from clerk stock entry.',
      },
      {
        q: 'How long does deployment take?',
        a: 'Typically 7–10 business days depending on the number of SKUs and branches.',
      },
    ],
    whatsappPrefill:
      'Hello Bethelmind, I saw your advertisement for Business Inventory & Operations Control (₦220,000 setup + ₦35,000/mo). I want to book a live system demo.',
    formOptions: [
      'Business Inventory & Operations Control (₦220,000 setup)',
      'Multi-Branch Stock & Transfer Tracking',
      'Distributor Costing & Gross Profit Control',
    ],
  },

  'sales-recovery': {
    slug: 'sales-recovery',
    campaignKey: 'campaign_3_sales_recovery',
    category: 'business',
    division: 'business_solutions',
    serviceName: 'Customer Acquisition & Sales Recovery',
    canonicalPath: '/business-solutions/sales-recovery',
    priceHeadline: '₦140,000 setup + ₦25,000/month',
    setupPriceNgn: 140000,
    monthlyPriceNgn: 25000,
    pricingNotes:
      '60% setup deposit (₦84,000) to start; 40% balance (₦56,000) after staging approval. Monthly plan covers CRM hosting, lead alerts, and support.',
    exclusions: [
      'Does not include paid Google/Meta ad spend budget or unsolicited bulk WhatsApp blasting.',
      'Uses authorised WhatsApp Business workflows and opt-in enquiry records.',
    ],
    targetAudience: 'Solar dealers, real estate firms, clinics, retailers & Nigerian service businesses',
    google: {
      eyebrow: 'Customer Acquisition & Sales Recovery CRM • Nigeria',
      headline: 'Stop Losing Customers Because Nobody Followed Up.',
      altHeadlineB: 'Capture Every Lead, Assign Staff & Recover Unclosed Quotes.',
      subheadline:
        'Connect your website forms, WhatsApp enquiries, sales-agent assignment, follow-up reminders, quotation tracking, and conversion reporting in one pipeline.',
      problemLead: 'Why paid ads fail when enquiries land in unmonitored chats:',
      ctaLabel: 'SEE HOW IT WORKS',
      whatsappCtaLabel: 'DISCUSS SALES RECOVERY ON WHATSAPP',
    },
    meta: {
      eyebrow: 'Running Ads Without a Follow-Up System?',
      headline: 'Stop Losing Customers Because Nobody Followed Up.',
      altHeadlineB: 'Turn Ignored WhatsApp Enquiries Into Tracked Sales Conversations.',
      subheadline:
        'You already pay for clicks and DMs. When staff forget to reply, don’t log quotes, or drop follow-ups after Day 1, your ad budget goes to competitors.',
      problemLead: 'Every unanswered enquiry is paid marketing money walking out the door:',
      ctaLabel: 'SEE HOW IT WORKS',
      whatsappCtaLabel: 'CHAT WITH US ON WHATSAPP',
    },
    problems: [
      'Google and Instagram ad enquiries sitting unanswered in personal staff WhatsApp phones',
      'Zero accountability on which sales agent handled which lead or why a deal was lost',
      'Quotations sent with no scheduled follow-up date or reminder',
      'No visibility into which ad campaign actually produces paying customers',
    ],
    solutions: [
      'Centralised enquiry capture with automatic UTM & GCLID campaign attribution',
      'Sales-agent assignment, qualification status, and scheduled next follow-up dates',
      'Lost-lead reason tracking so management sees real conversion bottlenecks',
      'Opt-in WhatsApp workflow integration and real-time conversion reporting',
    ],
    deliverables: [
      'Custom lead-capture forms & WhatsApp enquiry routing',
      'Sales Recovery CRM pipeline with agent assignment & follow-up dates',
      'Campaign attribution & cost-per-paying-customer reporting view',
      'Team onboarding & follow-up playbook setup',
    ],
    demoTitle: 'Sample Sales Recovery Pipeline Preview',
    demoDisclaimer: 'Sample CRM pipeline stages shown for illustration.',
    demoRows: [
      { label: 'New Ad Enquiry', metric: 'Solar 5kVA Quote • Ikeja', status: 'Assigned to Agent' },
      { label: 'Follow-Up Scheduled', metric: 'Quotation Sent • ₦1.4M', status: 'Due Tomorrow' },
      { label: 'Campaign Attribution', metric: 'Google Search → Paid Order', status: 'Verified Sale' },
    ],
    demoUrl: '/business-solutions/sales-recovery',
    objections: [
      {
        q: 'Do you send unsolicited bulk WhatsApp spam?',
        a: 'No. We build authorised enquiry capture, opt-in follow-up workflows, and structured CRM pipelines.',
      },
      {
        q: 'Can we track whether Google or Meta ads brought the sale?',
        a: 'Yes. UTM parameters and click IDs (GCLID/fbclid) are stored from first visit through enquiry and order.',
      },
      {
        q: 'How fast can we launch?',
        a: '5–7 business days from kickoff and team onboarding.',
      },
    ],
    whatsappPrefill:
      'Hello Bethelmind, I saw your advertisement for Customer Acquisition & Sales Recovery (₦140,000 setup + ₦25,000/mo). I want to see how it works for my team.',
    formOptions: [
      'Customer Acquisition & Sales Recovery (₦140,000 setup)',
      'WhatsApp Lead Routing + Follow-Up CRM',
      'Ad Attribution & Lost-Lead Reporting',
    ],
  },

  'whatsapp-automation': {
    slug: 'whatsapp-automation',
    campaignKey: 'campaign_4_whatsapp_automation',
    category: 'business',
    division: 'business_solutions',
    serviceName: 'WhatsApp Business Automation',
    canonicalPath: '/business-automation',
    priceHeadline: 'From ₦100,000 setup + ₦20,000/month',
    setupPriceNgn: 100000,
    monthlyPriceNgn: 20000,
    pricingNotes:
      'Basic Setup: ₦100,000 setup + ₦20,000/mo. Business Automation Suite: ₦180,000 setup + ₦35,000/mo. Meta WhatsApp Business API conversation fees (if using Official Cloud API) are billed directly by Meta.',
    exclusions: [
      'Meta WhatsApp Cloud API conversation charges and third-party SMS/BSP fees are separate.',
      'Does not support unsolicited cold bulk blasting.',
    ],
    targetAudience: 'Businesses handling repeated enquiries, bookings, product questions & customer chats',
    google: {
      eyebrow: 'WhatsApp Business Automation • Nigeria',
      headline: 'Let Your Business Handle Customer Enquiries Even When Your Team Is Busy.',
      altHeadlineB: 'Automate FAQs, Product Catalogues, Bookings & Human Handover on WhatsApp.',
      subheadline:
        'Respond consistently to FAQs, share structured catalogues or quotes, capture booking details, and hand complex chats to your human team cleanly.',
      problemLead: 'What happens when 20 customers message your WhatsApp at once:',
      ctaLabel: 'GET MY WHATSAPP AUTOMATION DEMO',
      whatsappCtaLabel: 'TEST WHATSAPP DEMO NOW',
    },
    meta: {
      eyebrow: 'Stop Losing Late-Night & Busy-Hour WhatsApp Buyers',
      headline: 'Let Your Business Handle Customer Enquiries Even When Your Team Is Busy.',
      altHeadlineB: 'Reply Faster, Share Prices Automatically & Hand Hot Buyers to Your Staff.',
      subheadline:
        'Customers message on WhatsApp expecting quick answers on price, availability, and how to book. Automate the repetitive steps and escalate serious buyers to your desk.',
      problemLead: 'If your staff repeat the same 10 price answers all day:',
      ctaLabel: 'GET MY WHATSAPP AUTOMATION DEMO',
      whatsappCtaLabel: 'SEE LIVE WHATSAPP DEMO',
    },
    problems: [
      'Prospects message after hours or during rush hours and buy elsewhere before morning',
      'Staff spend hours copying and pasting the same product prices, locations, and bank details',
      'Bookings and order details get buried in long unstructured chat threads',
      'No smooth handover between automated replies and a real sales person',
    ],
    solutions: [
      'Structured FAQ, service menu, and product catalogue responses on WhatsApp',
      'Guided enquiry & booking capture that collects name, need, and location cleanly',
      'Paystack or verified corporate payment workflow triggers where required',
      'Instant human handover to your sales or support desk for complex requests',
    ],
    deliverables: [
      'Configured WhatsApp enquiry flow, FAQ tree & catalogue menu',
      'Booking/order capture webhook into your admin desk',
      'Human handover rules & escalation alerts',
      'Clear API setup documentation & team training',
    ],
    demoTitle: 'Sample WhatsApp Automation Capabilities',
    demoDisclaimer: 'Interactive workflow demonstration available via our WhatsApp desk.',
    demoRows: [
      { label: 'FAQ & Price Menu', metric: 'Instant Structured Reply', status: '24/7 Active' },
      { label: 'Booking Capture', metric: 'Name + Service + Preferred Date', status: 'Logged to CRM' },
      { label: 'Human Handover', metric: 'Custom / Bulk Order Request', status: 'Routed to Agent' },
    ],
    demoUrl: '/business-automation',
    objections: [
      {
        q: 'What are the recurring charges?',
        a: 'Our maintenance starts at ₦20,000/month (Basic) or ₦35,000/month (Business Suite) for hosting, flow updates, and monitoring. Official Meta Cloud API conversation fees, if applicable, are paid directly to Meta.',
      },
      {
        q: 'Can a human take over the chat anytime?',
        a: 'Yes. Every flow includes explicit human handover triggers so your staff can step in seamlessly.',
      },
      {
        q: 'Do I need coding skills?',
        a: 'No. Bethelmind handles configuration, testing, and staff training.',
      },
    ],
    whatsappPrefill:
      'Hello Bethelmind, I saw your advertisement for WhatsApp Business Automation (from ₦100,000 setup). I would like a live demonstration.',
    formOptions: [
      'Basic WhatsApp Automation Setup (₦100,000 + ₦20k/mo)',
      'Business Automation Suite (₦180,000 + ₦35k/mo)',
      'Booking & Catalogue Workflow Integration',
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
