import { NextRequest, NextResponse } from 'next/server';

const SOFTWARE_PACKAGES: Record<string, { id: string; title: string; priceNGN: number }> = {
  'starter-turnkey': {
    id: 'starter-turnkey',
    title: 'Starter Turnkey Website + 24/7 WhatsApp Closer',
    priceNGN: 80000,
  },
  'full-custom-suite': {
    id: 'full-custom-suite',
    title: 'Custom .COM Domain + 3 Staff Emails + Sector Tool',
    priceNGN: 150000,
  },
  'pos-inventory': {
    id: 'pos-inventory',
    title: 'POS, Multi-Branch Stock & Anti-Theft Ledger',
    priceNGN: 120000,
  },
};

const SOFTWARE_ADDONS: Record<string, { id: string; title: string; priceNGN: number }> = {
  webhook: { id: 'webhook', title: 'Moniepoint / Paystack Live Webhook (Fake-Alert Shield)', priceNGN: 20000 },
  domain: { id: 'domain', title: 'Custom .COM / .COM.NG Domain + SSL', priceNGN: 25000 },
  training: { id: 'training', title: 'On-Site / Remote Lagos Staff Training', priceNGN: 15000 },
  'crm-recovery': { id: 'crm-recovery', title: 'Automated WhatsApp Follow-Up & Cart Recovery', priceNGN: 25000 },
  'analytics-seo': { id: 'analytics-seo', title: 'Google Lagos SEO + Meta Pixel CAPI Tracking', priceNGN: 20000 },
  'multi-staff': { id: 'multi-staff', title: 'Multi-Branch Staff Roles & 8 PM Owner P&L Digest', priceNGN: 30000 },
};

const ALLOWED_DEPLOYMENT_MODES = new Set([
  '48h Turnkey Hosted & Managed Handover',
  'Full Source Code + Custom Domain + Vercel Handover',
]);

const orderRateMap = new Map<string, { count: number; resetAt: number }>();

function checkOrderRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const entry = orderRateMap.get(ip) || { count: 0, resetAt: now + windowMs };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + windowMs;
  }
  entry.count += 1;
  orderRateMap.set(ip, entry);
  if (orderRateMap.size > 500) {
    for (const [k, v] of orderRateMap) {
      if (now > v.resetAt || orderRateMap.size > 500) {
        orderRateMap.delete(k);
        if (orderRateMap.size <= 400) break;
      }
    }
  }
  return entry.count <= 15;
}

function sanitizeText(val: unknown, maxLen = 120): string {
  return String(val || '')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

/**
 * Hardened client-closing & deployment manifest endpoint for /software-lagos.
 */
export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (!checkOrderRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Too many deployment requests. Please wait a few minutes.' },
      { status: 429 }
    );
  }

  let parsed: unknown;
  try {
    parsed = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return NextResponse.json({ error: 'Request body must be a JSON object.' }, { status: 400 });
  }
  const body = parsed as Record<string, unknown>;

  const packageId = typeof body.packageId === 'string' ? body.packageId : '';
  if (!Object.hasOwn(SOFTWARE_PACKAGES, packageId)) {
    return NextResponse.json({ error: 'Invalid packageId selected.' }, { status: 400 });
  }
  const pkg = SOFTWARE_PACKAGES[packageId];

  const businessName = sanitizeText(body.businessName, 100);
  if (!businessName || businessName.length < 2) {
    return NextResponse.json(
      { error: 'Business name is required (min 2 characters).' },
      { status: 400 }
    );
  }

  const sector = sanitizeText(body.sector, 80) || 'General Commerce';
  const location = sanitizeText(body.location, 80) || 'Lagos';
  const clientWhatsApp = sanitizeText(body.clientWhatsApp, 24);
  if (clientWhatsApp && !/^\+?[\d\s\-]{7,20}$/.test(clientWhatsApp)) {
    return NextResponse.json({ error: 'Invalid WhatsApp phone number format.' }, { status: 400 });
  }

  const rawAddons = Array.isArray(body.addonIds) ? body.addonIds : [];
  const uniqueAddons = [...new Set(rawAddons.map((v) => String(v)))].filter((id) =>
    Object.hasOwn(SOFTWARE_ADDONS, id)
  );
  const addons = uniqueAddons.map((id) => SOFTWARE_ADDONS[id]);

  const totalNGN = pkg.priceNGN + addons.reduce((sum, a) => sum + a.priceNGN, 0);
  const deposit50NGN = Math.round(totalNGN * 0.5);
  const balance50NGN = totalNGN - deposit50NGN;

  const rawSlug =
    sanitizeText(body.targetSlug || businessName, 60)
      .toLowerCase()
      .replace(/\.(com|ng|com\.ng)$/i, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'client-preview';

  const projectRef = `BM-SW-${Math.floor(100000 + Math.random() * 899999)}`;
  const rawDeployMode = sanitizeText(body.deploymentMode, 80);
  const deploymentMode = ALLOWED_DEPLOYMENT_MODES.has(rawDeployMode)
    ? rawDeployMode
    : '48h Turnkey Hosted & Managed Handover';

  const manifest = {
    projectRef,
    provider: 'Bethelmind Digital Solutions (CAC Reg: 9912717)',
    businessName,
    sector,
    location,
    clientWhatsApp: clientWhatsApp || 'Not provided',
    package: pkg.title,
    addons: addons.map((a) => a.title),
    totalNGN,
    deposit50NGN,
    balance50NGN,
    deploymentMode,
    stagingPreviewUrl: `https://www.bethelmindanalytics.com/preview/${rawSlug}`,
    settlement: {
      bank: 'Moniepoint Microfinance Bank',
      accountNumber: '6805375225',
      accountName: 'Bethelmind Digital Solutions',
      narration: projectRef,
    },
    handoverChecklist: [
      '1. Scope & Project Ref locked in Bethelmind Deployment Queue',
      '2. 48-Hour Staging Preview deployed for phone testing',
      '3. Moniepoint / Paystack webhook & custom domain DNS verified',
      '4. Admin credentials, source/hosting handover & staff onboarding completed',
    ],
    createdAt: new Date().toISOString(),
  };

  const waMsg =
    `Hello Bethelmind Digital Solutions, I want to lock my 48-hour build & deployment:\n\n` +
    `• Project Ref: ${manifest.projectRef}\n` +
    `• Business: ${manifest.businessName} (${manifest.sector})\n` +
    `• Location: ${manifest.location}\n` +
    `• Client WhatsApp: ${manifest.clientWhatsApp}\n` +
    `• Package: ${manifest.package}\n` +
    `• Add-ons: ${manifest.addons.length ? manifest.addons.join(', ') : 'None'}\n` +
    `• Staging URL: ${manifest.stagingPreviewUrl}\n` +
    `• Deployment Mode: ${manifest.deploymentMode}\n` +
    `• Total: ₦${totalNGN.toLocaleString('en-NG')} (50% Deposit: ₦${deposit50NGN.toLocaleString('en-NG')})\n` +
    `• Settlement: Moniepoint 6805375225`;

  return NextResponse.json(
    {
      ok: true,
      manifest,
      whatsappDispatchUrl: `https://wa.me/2348022791227?text=${encodeURIComponent(waMsg)}`,
    },
    { status: 201 }
  );
}
