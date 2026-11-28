import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { createOrder, getOrderByReference } from './ledger';
import { getSupabaseClient } from '@/lib/supabaseClient';

export type QuotationStatus = 'draft' | 'sent' | 'accepted' | 'expired' | 'converted';

export interface QuotationLineItem {
  description: string;
  quantity: number;
  unitPriceNgn: number;
  lineTotalNgn: number;
}

export interface QuotationRecord {
  id: string;
  quoteReference: string;
  tenantId: string;
  customerName: string;
  customerEmail?: string;
  customerWhatsapp?: string;
  title: string;
  lineItems: QuotationLineItem[];
  subtotalNgn: number;
  discountNgn: number;
  totalNgn: number;
  validUntil: string;
  status: QuotationStatus;
  convertedOrderId?: string;
  convertedOrderReference?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

const LOCAL_QUOTES_PATH = path.join(process.cwd(), 'local_db', 'commerce_quotations.json');
const TMP_QUOTES_PATH = path.join('/tmp', 'commerce_quotations.json');

function readQuotes(): QuotationRecord[] {
  for (const filePath of [TMP_QUOTES_PATH, LOCAL_QUOTES_PATH]) {
    try {
      if (fs.existsSync(filePath)) {
        const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {}
  }
  return [];
}

function writeQuotes(quotes: QuotationRecord[]): void {
  const payload = JSON.stringify(quotes, null, 2);
  for (const filePath of [LOCAL_QUOTES_PATH, TMP_QUOTES_PATH]) {
    try {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(filePath, payload, 'utf8');
      return;
    } catch {}
  }
}

function mapSupabaseQuotation(r: any): QuotationRecord {
  return {
    id: r.id,
    quoteReference: r.quote_reference,
    tenantId: r.tenant_id || 'bethelmind_internal',
    customerName: r.customer_name,
    customerEmail: r.customer_email || undefined,
    customerWhatsapp: r.customer_whatsapp || undefined,
    title: r.title,
    lineItems: Array.isArray(r.line_items) ? r.line_items : [],
    subtotalNgn: Number(r.subtotal_ngn || 0),
    discountNgn: Number(r.discount_ngn || 0),
    totalNgn: Number(r.total_ngn || 0),
    validUntil: r.valid_until || r.created_at,
    status: r.status || 'sent',
    convertedOrderId: r.converted_order_id || undefined,
    notes: r.notes || undefined,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  };
}

export async function listQuotations(tenantId?: string): Promise<QuotationRecord[]> {
  try {
    const supabase = getSupabaseClient();
    let query = supabase
      .from('quotations')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(250);
    if (tenantId) query = query.eq('tenant_id', tenantId);
    const { data, error } = await query;
    if (!error && Array.isArray(data)) {
      return data.map(mapSupabaseQuotation);
    }
  } catch {}

  const all = readQuotes();
  if (!tenantId) return all;
  return all.filter((q) => q.tenantId === tenantId);
}

export async function createQuotation(input: {
  tenantId?: string;
  customerName: string;
  customerEmail?: string;
  customerWhatsapp?: string;
  title: string;
  lineItems: Array<{ description: string; quantity: number; unitPriceNgn: number }>;
  discountNgn?: number;
  validDays?: number;
  notes?: string;
}): Promise<QuotationRecord> {
  const lineItems: QuotationLineItem[] = input.lineItems.map((li) => {
    const qty = Math.max(1, Math.floor(Number(li.quantity) || 1));
    const unitPriceNgn = Math.max(0, Math.round(Number(li.unitPriceNgn) || 0));
    return {
      description: String(li.description || 'Service Item').trim(),
      quantity: qty,
      unitPriceNgn,
      lineTotalNgn: qty * unitPriceNgn,
    };
  });

  const subtotalNgn = lineItems.reduce((sum, li) => sum + li.lineTotalNgn, 0);
  const discountNgn = Math.max(0, Math.min(subtotalNgn, Math.round(Number(input.discountNgn) || 0)));
  const totalNgn = Math.max(0, subtotalNgn - discountNgn);
  const validDays = Math.max(1, Math.floor(Number(input.validDays) || 14));
  const now = new Date();
  const validUntil = new Date(now.getTime() + validDays * 24 * 60 * 60 * 1000).toISOString();

  const record: QuotationRecord = {
    id: crypto.randomUUID(),
    quoteReference: `QT-${Date.now().toString().slice(-6)}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`,
    tenantId: input.tenantId || 'bethelmind_internal',
    customerName: input.customerName.trim(),
    customerEmail: input.customerEmail?.trim(),
    customerWhatsapp: input.customerWhatsapp?.trim(),
    title: input.title.trim(),
    lineItems,
    subtotalNgn,
    discountNgn,
    totalNgn,
    validUntil,
    status: 'sent',
    notes: input.notes?.trim(),
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
  };

  try {
    const supabase = getSupabaseClient();
    await (supabase.from('quotations') as any).insert({
      id: record.id,
      quote_reference: record.quoteReference,
      tenant_id: record.tenantId,
      customer_name: record.customerName,
      customer_email: record.customerEmail || null,
      customer_whatsapp: record.customerWhatsapp || null,
      title: record.title,
      line_items: record.lineItems,
      subtotal_ngn: record.subtotalNgn,
      discount_ngn: record.discountNgn,
      total_ngn: record.totalNgn,
      valid_until: record.validUntil,
      status: record.status,
      notes: record.notes || null,
      created_at: record.createdAt,
      updated_at: record.updatedAt,
    });
  } catch {}

  const list = readQuotes();
  list.unshift(record);
  writeQuotes(list.slice(0, 500));
  return record;
}

export async function convertQuotationToOrder(quoteId: string, tenantId?: string) {
  const list = await listQuotations(tenantId);
  const quote = list.find((q) => q.id === quoteId && (!tenantId || q.tenantId === tenantId));
  if (!quote) return null;

  if (quote.convertedOrderReference) {
    const existingOrder = getOrderByReference(quote.convertedOrderReference);
    return { quotation: quote, order: existingOrder };
  }

  const depositAmountNgn = Math.round(quote.totalNgn * 0.6);
  const balanceAmountNgn = Math.max(0, quote.totalNgn - depositAmountNgn);
  const orderReference = `BM-${Date.now().toString().slice(-6)}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

  const order = await createOrder({
    orderReference,
    division: 'digital_business_solutions',
    packageName: quote.title,
    totalAmountNgn: quote.totalNgn,
    depositAmountNgn,
    balanceAmountNgn,
    amountPaidNgn: 0,
    currency: 'NGN',
    paymentStage: 'deposit',
    paymentStatus: 'pending',
    fulfilmentStatus: 'pending',
    paymentProvider: 'moniepoint',
    metadata: {
      tenantId: quote.tenantId,
      quoteReference: quote.quoteReference,
      customerName: quote.customerName,
      customerEmail: quote.customerEmail,
      customerWhatsapp: quote.customerWhatsapp,
      lineItems: quote.lineItems,
    },
  });

  const nowIso = new Date().toISOString();
  quote.status = 'converted';
  quote.convertedOrderId = order.id;
  quote.convertedOrderReference = order.orderReference;
  quote.updatedAt = nowIso;

  try {
    const supabase = getSupabaseClient();
    await (supabase.from('quotations') as any)
      .update({
        status: 'converted',
        converted_order_id: order.id,
        updated_at: nowIso,
      })
      .eq('id', quote.id);
  } catch {}

  const localList = readQuotes();
  const idx = localList.findIndex((q) => q.id === quote.id);
  if (idx !== -1) {
    localList[idx] = quote;
  } else {
    localList.unshift(quote);
  }
  writeQuotes(localList.slice(0, 500));

  return { quotation: quote, order };
}

export function buildPaymentReminderMessage(params: {
  customerName: string;
  orderReference: string;
  outstandingNgn: number;
}): string {
  return `Hello ${params.customerName}, friendly reminder regarding Order ${params.orderReference}: your outstanding balance is ₦${Math.round(params.outstandingNgn).toLocaleString('en-NG')}. You can complete settlement via Paystack or Moniepoint (6805375225 — Bethelmind Digital Solutions). Reply here with your receipt once done.`;
}
