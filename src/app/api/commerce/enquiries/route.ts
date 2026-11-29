import { NextRequest, NextResponse } from 'next/server';
import { resolveWorkspaceAuth } from '@/lib/commerce/adminAuth';
import {
  createEnquiry,
  listEnquiries,
  updateEnquiryStatus,
  validateNigerianPhone,
  type LeadPipelineStatus,
} from '@/lib/commerce/enquiries';

import { recordAnalyticsEvent } from '@/lib/commerce/salesAnalytics';

const VALID_STATUSES = new Set<LeadPipelineStatus>([
  'NEW',
  'CONTACTED',
  'QUALIFIED',
  'PROPOSAL SENT',
  'QUOTE SENT',
  'AWAITING PAYMENT',
  'PAID',
  'IN PROGRESS',
  'COMPLETED',
  'WON',
  'LOST',
]);

export async function GET(req: NextRequest) {
  const requestedTenantId = req.nextUrl.searchParams.get('tenantId');
  const auth = await resolveWorkspaceAuth(req, requestedTenantId);
  if (!auth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const scopedTenantId = auth.mode === 'tenant' ? auth.tenantId : (requestedTenantId || undefined);
  const enquiries = await listEnquiries(scopedTenantId);
  const format = req.nextUrl.searchParams.get('format');

  if (format === 'csv') {
    const header = 'ID,Name,Business,WhatsApp,Email,Service,Package,Budget,PreferredContact,Status,Qualification,AssignedAgent,LostReason,NextFollowUp,Source,Campaign,CreatedAt\n';
    const rows = enquiries
      .map((e) =>
        [
          e.id,
          `"${(e.name || '').replace(/"/g, '""')}"`,
          `"${(e.businessName || '').replace(/"/g, '""')}"`,
          e.whatsapp,
          e.email || '',
          `"${(e.selectedService || '').replace(/"/g, '""')}"`,
          `"${(e.selectedPackage || '').replace(/"/g, '""')}"`,
          `"${(e.estimatedBudget || '').replace(/"/g, '""')}"`,
          e.preferredContactMethod || 'WhatsApp',
          e.status,
          e.qualificationStatus || '',
          `"${(e.assignedAgent || '').replace(/"/g, '""')}"`,
          `"${(e.lostReason || '').replace(/"/g, '""')}"`,
          e.nextFollowUpAt || '',
          e.utmSource || e.source || '',
          e.utmCampaign || '',
          e.createdAt,
        ].join(',')
      )
      .join('\n');

    return new NextResponse(header + rows, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="bethelmind_enquiries.csv"',
      },
    });
  }

  return NextResponse.json({ success: true, enquiries });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const auth = await resolveWorkspaceAuth(req, body?.tenantId);
  if (!auth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const name = String(body.name || '').trim();
  const whatsapp = String(body.whatsapp || '').trim();
  if (name.length < 2 || !whatsapp) {
    return NextResponse.json(
      { success: false, error: 'Lead name and WhatsApp number are required.' },
      { status: 400 }
    );
  }
  const phoneCheck = validateNigerianPhone(whatsapp);
  if (!phoneCheck.valid) {
    return NextResponse.json({ success: false, error: phoneCheck.error }, { status: 400 });
  }

  const enquiry = await createEnquiry({
    tenantId: auth.mode === 'tenant' ? auth.tenantId : (body.tenantId || undefined),
    name,
    whatsapp: phoneCheck.normalized,
    businessName: body.businessName ? String(body.businessName) : undefined,
    email: body.email ? String(body.email) : undefined,
    selectedService: String(body.selectedService || 'General Enquiry'),
    estimatedBudget: body.estimatedBudget ? String(body.estimatedBudget) : undefined,
    message: body.message ? String(body.message) : undefined,
    source: auth.mode === 'tenant' ? 'tenant_crm' : (body.source || 'admin_crm'),
  });

  return NextResponse.json({ success: true, enquiry }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const auth = await resolveWorkspaceAuth(req, body?.tenantId);
  if (!auth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const {
    id,
    status,
    followUpNotes,
    assignedAgent,
    qualificationStatus,
    lostReason,
    nextFollowUpAt,
  } = body;

  if (!id || !VALID_STATUSES.has(status)) {
    return NextResponse.json({ success: false, error: 'Valid id and status are required' }, { status: 400 });
  }

  if (auth.mode === 'tenant') {
    const owned = await listEnquiries(auth.tenantId);
    if (!owned.some((e) => e.id === id)) {
      return NextResponse.json({ success: false, error: 'Enquiry not found in your workspace' }, { status: 404 });
    }
  }

  const updated = await updateEnquiryStatus(id, status, followUpNotes, {
    assignedAgent,
    qualificationStatus,
    lostReason,
    nextFollowUpAt,
  });
  if (!updated) {
    return NextResponse.json({ success: false, error: 'Enquiry not found' }, { status: 404 });
  }

  if (status === 'QUALIFIED') {
    recordAnalyticsEvent({
      eventName: 'qualified_lead',
      businessDivision: 'business_solutions',
      utmSource: updated.utmSource || updated.source || 'direct',
      utmCampaign: updated.utmCampaign || 'untagged',
      abVariant: 'control',
      valueNgn: Number(updated.agreedPriceNgn || 0),
    });
  }

  return NextResponse.json({ success: true, enquiry: updated });
}
