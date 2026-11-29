import { NextRequest, NextResponse } from 'next/server';
import { resolveWorkspaceAuth } from '@/lib/commerce/adminAuth';
import {
  buildPaymentReminderMessage,
  convertQuotationToOrder,
  createQuotation,
  listQuotations,
} from '@/lib/commerce/quotations';
import { getLedgerSummary, type OrderRecord } from '@/lib/commerce/ledger';

export async function GET(request: NextRequest) {
  const requestedTenantId = request.nextUrl.searchParams.get('tenantId');
  const auth = await resolveWorkspaceAuth(request, requestedTenantId);
  if (!auth) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

  const scopedTenantId = auth.mode === 'tenant' ? auth.tenantId : (requestedTenantId || undefined);
  const quotes = await listQuotations(scopedTenantId);
  const ledger = getLedgerSummary();

  const outstandingBalances = ledger.recentOrders
    .filter((o: OrderRecord) => {
      if (auth.mode === 'tenant' && o.metadata?.tenantId !== auth.tenantId) {
        return false;
      }
      const paid = Number(o.amountPaidNgn || 0);
      const total = Number(o.totalAmountNgn || 0);
      return paid < total && o.paymentStatus !== 'failed' && o.paymentStatus !== 'refunded';
    })
    .map((o: OrderRecord) => {
      const outstandingNgn = Math.max(0, o.totalAmountNgn - (o.amountPaidNgn || 0));
      return {
        orderId: o.id,
        orderReference: o.orderReference,
        packageName: o.packageName,
        totalAmountNgn: o.totalAmountNgn,
        amountPaidNgn: o.amountPaidNgn || 0,
        outstandingNgn,
        paymentStatus: o.paymentStatus,
        reminderMessage: buildPaymentReminderMessage({
          customerName: o.metadata?.customerName || 'Valued Client',
          orderReference: o.orderReference,
          outstandingNgn,
        }),
      };
    });

  return NextResponse.json({
    success: true,
    quotations: quotes,
    outstandingBalances,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const auth = await resolveWorkspaceAuth(request, body?.tenantId);
    if (!auth) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const effectiveTenantId = auth.mode === 'tenant' ? auth.tenantId : body.tenantId;

    if (body.action === 'convert_to_order' && body.quoteId) {
      const converted = await convertQuotationToOrder(String(body.quoteId), effectiveTenantId);
      if (!converted) {
        return NextResponse.json({ success: false, error: 'Quotation not found.' }, { status: 404 });
      }
      return NextResponse.json({ success: true, ...converted });
    }

    if (!body.customerName || !body.title || !Array.isArray(body.lineItems) || body.lineItems.length === 0) {
      return NextResponse.json(
        { success: false, error: 'customerName, title, and at least one lineItem are required.' },
        { status: 400 }
      );
    }

    const quote = await createQuotation({
      tenantId: effectiveTenantId,
      customerName: String(body.customerName),
      customerEmail: body.customerEmail ? String(body.customerEmail) : undefined,
      customerWhatsapp: body.customerWhatsapp ? String(body.customerWhatsapp) : undefined,
      title: String(body.title),
      lineItems: body.lineItems,
      discountNgn: Number(body.discountNgn || 0),
      validDays: Number(body.validDays || 14),
      notes: body.notes ? String(body.notes) : undefined,
    });

    return NextResponse.json({ success: true, quotation: quote }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to process quotation.' },
      { status: 400 }
    );
  }
}
