'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowRightCircle,
  Copy,
  FileText,
  MessageCircle,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import type { QuotationRecord } from '@/lib/commerce/quotations';

interface OutstandingBalanceItem {
  orderId: string;
  orderReference: string;
  packageName: string;
  totalAmountNgn: number;
  amountPaidNgn: number;
  outstandingNgn: number;
  paymentStatus: string;
  reminderMessage: string;
}

interface AdminQuotationsPanelProps {
  adminToken?: string;
  tenantToken?: string;
  lockedTenantId?: string;
  onStatusMsg: (msg: string | null) => void;
  onOrderCreated?: () => void;
}

export default function AdminQuotationsPanel({
  adminToken = '',
  tenantToken = '',
  lockedTenantId,
  onStatusMsg,
  onOrderCreated,
}: AdminQuotationsPanelProps) {
  const [quotations, setQuotations] = useState<QuotationRecord[]>([]);
  const [balances, setBalances] = useState<OutstandingBalanceItem[]>([]);
  const [loading, setLoading] = useState(false);

  // Create quotation form state
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerWhatsapp, setCustomerWhatsapp] = useState('');
  const [title, setTitle] = useState('');
  const [discountNgn, setDiscountNgn] = useState('0');
  const [validDays, setValidDays] = useState('14');
  const [notes, setNotes] = useState('');
  const [lineItems, setLineItems] = useState<
    Array<{ description: string; quantity: number; unitPriceNgn: number }>
  >([{ description: '', quantity: 1, unitPriceNgn: 80000 }]);

  const authHeaders = (): Record<string, string> => ({
    'Content-Type': 'application/json',
    ...(adminToken ? { Authorization: `Bearer ${adminToken}` } : {}),
    ...(tenantToken ? { 'x-tenant-token': tenantToken } : {}),
  });

  const loadQuotations = async () => {
    setLoading(true);
    try {
      const headers: Record<string, string> = {
        ...(adminToken ? { Authorization: `Bearer ${adminToken}` } : {}),
        ...(tenantToken ? { 'x-tenant-token': tenantToken } : {}),
      };
      const query = lockedTenantId ? `?tenantId=${encodeURIComponent(lockedTenantId)}` : '';
      const res = await fetch(`/api/commerce/quotations${query}`, { headers });
      const data = await res.json();
      if (data?.success) {
        setQuotations(data.quotations || []);
        setBalances(data.outstandingBalances || []);
      } else if (data?.error) {
        onStatusMsg(`Quotations error: ${data.error}`);
      }
    } catch (err: any) {
      onStatusMsg(err?.message || 'Failed to load quotations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuotations();
  }, [adminToken, tenantToken, lockedTenantId]);

  const subtotalNgn = lineItems.reduce(
    (sum, li) => sum + Math.max(1, li.quantity) * Math.max(0, li.unitPriceNgn),
    0
  );
  const totalNgn = Math.max(0, subtotalNgn - (Number(discountNgn) || 0));

  const handleCreateQuotation = async (e: React.FormEvent) => {
    e.preventDefault();
    onStatusMsg(null);
    const validItems = lineItems.filter((li) => li.description.trim());
    if (validItems.length === 0) {
      onStatusMsg('Error: Add at least one line item description.');
      return;
    }

    const res = await fetch('/api/commerce/quotations', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
        customerName,
        customerEmail: customerEmail || undefined,
        customerWhatsapp: customerWhatsapp || undefined,
        title,
        lineItems: validItems,
        discountNgn: Number(discountNgn) || 0,
        validDays: Number(validDays) || 14,
        notes: notes || undefined,
      }),
    });
    const data = await res.json();
    if (data?.success) {
      onStatusMsg(`Created quotation ${data.quotation.quoteReference} (₦${data.quotation.totalNgn.toLocaleString()})`);
      setCustomerName('');
      setCustomerEmail('');
      setCustomerWhatsapp('');
      setTitle('');
      setDiscountNgn('0');
      setNotes('');
      setLineItems([{ description: '', quantity: 1, unitPriceNgn: 80000 }]);
      loadQuotations();
    } else {
      onStatusMsg(`Error: ${data?.error || 'Could not create quotation.'}`);
    }
  };

  const handleConvertToOrder = async (quoteId: string) => {
    onStatusMsg(null);
    const res = await fetch('/api/commerce/quotations', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ action: 'convert_to_order', quoteId }),
    });
    const data = await res.json();
    if (data?.success) {
      onStatusMsg(
        `Converted quotation to Order ${data.order?.orderReference || ''} (60% deposit: ₦${data.order?.depositAmountNgn?.toLocaleString() || 0})`
      );
      loadQuotations();
      onOrderCreated?.();
    } else {
      onStatusMsg(`Error: ${data?.error || 'Could not convert quotation.'}`);
    }
  };

  const handleCopyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onStatusMsg(`Copied ${label} to clipboard.`);
    } catch {
      onStatusMsg(`Ready to copy: ${text}`);
    }
  };

  return (
    <div className="space-y-8">
      {/* Create Quotation Form */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#d4af37]" />
              <span>Product A — Create Commercial Quotation</span>
            </h2>
            <p className="text-xs text-slate-400">
              Generate structured Naira quotes and convert accepted quotes into 60/40 milestone orders in one click.
            </p>
          </div>
          <button
            type="button"
            onClick={loadQuotations}
            disabled={loading}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Reload Quotes</span>
          </button>
        </div>

        <form
          onSubmit={handleCreateQuotation}
          className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-4 text-xs"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              required
              placeholder="Customer / Business Name *"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
            />
            <input
              placeholder="WhatsApp (e.g. 0803...)"
              value={customerWhatsapp}
              onChange={(e) => setCustomerWhatsapp(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
            />
            <input
              type="email"
              placeholder="Customer Email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
            />
            <input
              required
              placeholder="Quotation Title *"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-300">Line Items</span>
              <button
                type="button"
                onClick={() =>
                  setLineItems([...lineItems, { description: '', quantity: 1, unitPriceNgn: 0 }])
                }
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[#d4af37] font-semibold inline-flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                <span>Add Item</span>
              </button>
            </div>
            {lineItems.map((item, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                <input
                  required
                  placeholder="Item / Deliverable description"
                  value={item.description}
                  onChange={(e) => {
                    const next = [...lineItems];
                    next[idx] = { ...item, description: e.target.value };
                    setLineItems(next);
                  }}
                  className="col-span-12 sm:col-span-6 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
                />
                <input
                  type="number"
                  min={1}
                  placeholder="Qty"
                  value={item.quantity}
                  onChange={(e) => {
                    const next = [...lineItems];
                    next[idx] = { ...item, quantity: Math.max(1, Number(e.target.value) || 1) };
                    setLineItems(next);
                  }}
                  className="col-span-4 sm:col-span-2 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
                />
                <input
                  type="number"
                  min={0}
                  placeholder="Unit Price (₦)"
                  value={item.unitPriceNgn}
                  onChange={(e) => {
                    const next = [...lineItems];
                    next[idx] = { ...item, unitPriceNgn: Math.max(0, Number(e.target.value) || 0) };
                    setLineItems(next);
                  }}
                  className="col-span-6 sm:col-span-3 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
                />
                <button
                  type="button"
                  disabled={lineItems.length <= 1}
                  onClick={() => setLineItems(lineItems.filter((_, i) => i !== idx))}
                  className="col-span-2 sm:col-span-1 p-2 rounded-lg bg-slate-800 hover:bg-rose-900/50 text-rose-400 disabled:opacity-30 flex items-center justify-center"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
            <div>
              <label className="block text-slate-400 mb-1">Discount (₦)</label>
              <input
                type="number"
                min={0}
                value={discountNgn}
                onChange={(e) => setDiscountNgn(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Valid Days</label>
              <input
                type="number"
                min={1}
                value={validDays}
                onChange={(e) => setValidDays(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Notes</label>
              <input
                placeholder="Optional terms or payment notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-800">
            <div className="text-slate-300">
              Subtotal: <strong>₦{subtotalNgn.toLocaleString()}</strong> &bull; Net Quote Total:{' '}
              <strong className="text-[#d4af37] text-sm">₦{totalNgn.toLocaleString()}</strong>
            </div>
            <button
              type="submit"
              className="px-4 py-2.5 rounded-lg bg-[#d4af37] text-slate-950 font-bold inline-flex items-center justify-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Generate Quotation</span>
            </button>
          </div>
        </form>
      </section>

      {/* Quotations List */}
      <section className="space-y-3">
        <h3 className="text-base font-bold text-white">Issued Quotations ({quotations.length})</h3>
        {quotations.length === 0 ? (
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-400">
            No quotations created yet.
          </div>
        ) : (
          <div className="space-y-2">
            {quotations.map((q) => (
              <div
                key={q.id}
                className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="font-bold text-white">
                    {q.quoteReference} — {q.title}
                  </div>
                  <div className="text-slate-400">
                    Client: <strong className="text-slate-200">{q.customerName}</strong>
                    {q.customerWhatsapp ? ` • ${q.customerWhatsapp}` : ''} &bull; Total:{' '}
                    <strong className="text-[#d4af37]">₦{q.totalNgn.toLocaleString()}</strong>
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Status: <strong className="uppercase text-emerald-400">{q.status}</strong>
                    {q.convertedOrderReference ? ` • Order Ref: ${q.convertedOrderReference}` : ''} &bull;
                    Valid until {new Date(q.validUntil).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {q.status !== 'converted' && (
                    <button
                      type="button"
                      onClick={() => handleConvertToOrder(q.id)}
                      className="px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold inline-flex items-center gap-1.5"
                    >
                      <ArrowRightCircle className="w-3.5 h-3.5" />
                      <span>Convert to Order (60/40)</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Outstanding Balances & Payment Reminders */}
      <section className="space-y-3">
        <h3 className="text-base font-bold text-white">
          Outstanding Balances &amp; Payment Reminders ({balances.length})
        </h3>
        {balances.length === 0 ? (
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-400">
            No outstanding order balances.
          </div>
        ) : (
          <div className="space-y-2">
            {balances.map((b) => (
              <div
                key={b.orderId}
                className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="font-bold text-white">
                    {b.orderReference} — {b.packageName}
                  </div>
                  <div className="text-slate-400">
                    Paid: ₦{b.amountPaidNgn.toLocaleString()} / Total: ₦{b.totalAmountNgn.toLocaleString()} &bull;{' '}
                    <strong className="text-amber-400">
                      Balance Due: ₦{b.outstandingNgn.toLocaleString()}
                    </strong>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyText(b.reminderMessage, `reminder for ${b.orderReference}`)}
                    className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold inline-flex items-center gap-1.5"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Copy Reminder</span>
                  </button>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(b.reminderMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold inline-flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Send via WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
