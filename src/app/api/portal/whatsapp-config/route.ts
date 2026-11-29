import { NextRequest, NextResponse } from 'next/server';
import { resolveWorkspaceAuth } from '@/lib/commerce/adminAuth';
import {
  getTenantWhatsAppConfig,
  saveTenantWhatsAppConfig,
  simulateTenantWhatsAppReply,
} from '@/lib/commerce/tenantWhatsappConfig';

export async function GET(req: NextRequest) {
  const requestedTenantId = req.nextUrl.searchParams.get('tenantId');
  const auth = await resolveWorkspaceAuth(req, requestedTenantId);
  if (!auth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const businessName = auth.tenant?.business_name || 'Your Business';
  const config = getTenantWhatsAppConfig(auth.tenantId, businessName);
  const webhookUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'https://www.bethelmindanalytics.com'}/api/whatsapp/meta-webhook?tenantId=${encodeURIComponent(auth.tenantId)}`;

  return NextResponse.json({
    success: true,
    config,
    webhookUrl,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const auth = await resolveWorkspaceAuth(req, body?.tenantId);
    if (!auth) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    if (body.action === 'simulate') {
      const current = getTenantWhatsAppConfig(
        auth.tenantId,
        auth.tenant?.business_name || 'Your Business'
      );
      const result = simulateTenantWhatsAppReply(current, String(body.message || ''));
      return NextResponse.json({ success: true, simulation: result });
    }

    const updated = saveTenantWhatsAppConfig(auth.tenantId, {
      businessName: auth.tenant?.business_name || body.businessName,
      enabled: typeof body.enabled === 'boolean' ? body.enabled : undefined,
      providerMode: body.providerMode === 'evolution' ? 'evolution' : 'meta_cloud',
      phoneNumberId: body.phoneNumberId !== undefined ? String(body.phoneNumberId) : undefined,
      handoverPhone: body.handoverPhone !== undefined ? String(body.handoverPhone) : undefined,
      welcomeMessage: body.welcomeMessage !== undefined ? String(body.welcomeMessage) : undefined,
      bookingPrompt: body.bookingPrompt !== undefined ? String(body.bookingPrompt) : undefined,
      includePaystackTrigger:
        typeof body.includePaystackTrigger === 'boolean' ? body.includePaystackTrigger : undefined,
      paystackPaymentLink:
        body.paystackPaymentLink !== undefined ? String(body.paystackPaymentLink) : undefined,
      faqMenu: Array.isArray(body.faqMenu) ? body.faqMenu : undefined,
    });

    return NextResponse.json({ success: true, config: updated });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to update WhatsApp configuration' },
      { status: 500 }
    );
  }
}
