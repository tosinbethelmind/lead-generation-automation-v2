'use client';

import React, { useEffect, useState } from 'react';
import {
  Download,
  MessageCircle,
  Plus,
  RefreshCw,
  Users,
} from 'lucide-react';
import type { EnquiryRecord, LeadPipelineStatus } from '@/lib/commerce/enquiries';

const PIPELINE_STATUSES: LeadPipelineStatus[] = [
  'NEW',
  'CONTACTED',
  'QUALIFIED',
  'PROPOSAL SENT',
  'AWAITING PAYMENT',
  'WON',
  'LOST',
];

interface TenantSalesRecoveryPanelProps {
  tenantToken: string;
  tenantId: string;
  onStatusMsg: (msg: string | null) => void;
}

export default function TenantSalesRecoveryPanel({
  tenantToken,
  tenantId,
  onStatusMsg,
}: TenantSalesRecoveryPanelProps) {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);

  // New lead form
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [estimatedBudget, setEstimatedBudget] = useState('');
  const [message, setMessage] = useState('');

  // Inline edit fields per enquiry
  const [agentDrafts, setAgentDrafts] = useState<Record<string, string>>({});
  const [followUpDrafts, setFollowUpDrafts] = useState<Record<string, string>>({});
  const [lostReasonDrafts, setLostReasonDrafts] = useState<Record<string, string>>({});

  const loadEnquiries = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/commerce/enquiries?tenantId=${encodeURIComponent(tenantId)}`, {
        headers: { 'x-tenant-token': tenantToken },
      });
      const data = await res.json();
      if (data?.success) {
        setEnquiries(data.enquiries || []);
      } else if (data?.error) {
        onStatusMsg(`CRM error: ${data.error}`);
      }
    } catch (err: any) {
      onStatusMsg(err?.message || 'Failed to load CRM leads');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnquiries();
  }, [tenantToken, tenantId]);

  const handleCreateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    onStatusMsg(null);
    const res = await fetch('/api/commerce/enquiries', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-tenant-token': tenantToken,
      },
      body: JSON.stringify({
        tenantId,
        name,
        whatsapp,
        businessName: businessName || undefined,
        selectedService: selectedService || 'General Enquiry',
        estimatedBudget: estimatedBudget || undefined,
        message: message || undefined,
      }),
    });
    const data = await res.json();
    if (data?.success) {
      onStatusMsg(`Added lead ${data.enquiry.name} to your Sales Recovery CRM.`);
      setName('');
      setWhatsapp('');
      setBusinessName('');
      setSelectedService('');
      setEstimatedBudget('');
      setMessage('');
      loadEnquiries();
    } else {
      onStatusMsg(`Error: ${data?.error || 'Could not add lead'}`);
    }
  };

  const handleUpdateLead = async (lead: EnquiryRecord, nextStatus: LeadPipelineStatus) => {
    onStatusMsg(null);
    const assignedAgent = agentDrafts[lead.id] ?? lead.assignedAgent ?? '';
    const nextFollowUpAt = followUpDrafts[lead.id] ?? lead.nextFollowUpAt ?? '';
    const lostReason = lostReasonDrafts[lead.id] ?? lead.lostReason ?? '';

    const res = await fetch('/api/commerce/enquiries', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-tenant-token': tenantToken,
      },
      body: JSON.stringify({
        id: lead.id,
        tenantId,
        status: nextStatus,
        assignedAgent: assignedAgent || undefined,
        nextFollowUpAt: nextFollowUpAt || undefined,
        lostReason: lostReason || undefined,
        qualificationStatus:
          nextStatus === 'WON'
            ? 'won'
            : nextStatus === 'LOST'
            ? 'lost'
            : nextStatus === 'QUALIFIED'
            ? 'qualified'
            : undefined,
      }),
    });
    const data = await res.json();
    if (data?.success) {
      onStatusMsg(`Updated ${lead.name} → ${nextStatus}`);
      loadEnquiries();
    } else {
      onStatusMsg(`Error: ${data?.error || 'Update failed'}`);
    }
  };

  const wonCount = enquiries.filter((e) => e.status === 'WON' || e.status === 'PAID').length;
  const openCount = enquiries.filter((e) => e.status !== 'WON' && e.status !== 'LOST').length;

  return (
    <div className="space-y-6">
      {/* Header + Stats */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-[#d4af37]" />
            <span>Product C — Sales Recovery CRM &amp; Follow-Up Pipeline</span>
          </h2>
          <p className="text-xs text-slate-400">
            Capture inbound enquiries, assign sales agents, schedule follow-ups, and track won/lost deals.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <a
            href={`/api/commerce/enquiries?tenantId=${encodeURIComponent(tenantId)}&format=csv`}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold inline-flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" /> Export CSV
          </a>
          <button
            type="button"
            onClick={loadEnquiries}
            disabled={loading}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold inline-flex items-center gap-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <p className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Total Leads</p>
          <p className="text-2xl font-black text-white mt-1">{enquiries.length}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <p className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Open Follow-Ups</p>
          <p className="text-2xl font-black text-amber-300 mt-1">{openCount}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <p className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Recovered / Won</p>
          <p className="text-2xl font-black text-emerald-400 mt-1">{wonCount}</p>
        </div>
      </div>

      {/* Add Lead Form */}
      <form
        onSubmit={handleCreateLead}
        className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-3"
      >
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Plus className="w-4 h-4 text-[#d4af37]" /> Log New Customer Enquiry
        </h3>
        <div className="grid sm:grid-cols-3 gap-3 text-xs">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Customer Name *"
            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white"
          />
          <input
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            required
            placeholder="WhatsApp / Phone (e.g. 0803...)*"
            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white"
          />
          <input
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Business Name (optional)"
            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white"
          />
          <input
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            placeholder="Requested Product / Service"
            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white"
          />
          <input
            value={estimatedBudget}
            onChange={(e) => setEstimatedBudget(e.target.value)}
            placeholder="Est. Deal Value (e.g. ₦250,000)"
            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white"
          />
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Notes / Enquiry Summary"
            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-[#d4af37] text-[#070b14] text-xs font-extrabold hover:bg-[#e5c14d]"
        >
          Add to Pipeline
        </button>
      </form>

      {/* Pipeline List */}
      <div className="space-y-3">
        {enquiries.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6 text-center text-xs text-slate-400">
            No CRM enquiries logged yet. Add your first inbound lead above.
          </div>
        ) : (
          enquiries.map((lead) => {
            const waClean = String(lead.whatsapp || '').replace(/\D/g, '');
            const waDigits = waClean.startsWith('0') ? `234${waClean.slice(1)}` : waClean;
            const waFollowUpLink = `https://wa.me/${waDigits}?text=${encodeURIComponent(
              `Hello ${lead.name}, following up on your enquiry regarding ${lead.selectedService}.`
            )}`;
            return (
              <div
                key={lead.id}
                className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-3 text-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-bold text-white text-sm">
                      {lead.name} {lead.businessName ? `• ${lead.businessName}` : ''}
                    </p>
                    <p className="text-slate-400">
                      {lead.whatsapp} • {lead.selectedService}
                      {lead.estimatedBudget ? ` • Budget: ${lead.estimatedBudget}` : ''}
                    </p>
                    {lead.message && <p className="text-slate-300 mt-1">{lead.message}</p>}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-slate-800 text-[#d4af37] font-bold">
                      {lead.status}
                    </span>
                    <a
                      href={waFollowUpLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-lg bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 font-semibold inline-flex items-center gap-1 hover:bg-emerald-600/30"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> Follow Up
                    </a>
                  </div>
                </div>

                <div className="grid sm:grid-cols-4 gap-2 pt-2 border-t border-slate-800/80">
                  <input
                    value={agentDrafts[lead.id] ?? lead.assignedAgent ?? ''}
                    onChange={(e) => setAgentDrafts((p) => ({ ...p, [lead.id]: e.target.value }))}
                    placeholder="Assigned Agent"
                    className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white"
                  />
                  <input
                    type="date"
                    value={followUpDrafts[lead.id] ?? lead.nextFollowUpAt ?? ''}
                    onChange={(e) => setFollowUpDrafts((p) => ({ ...p, [lead.id]: e.target.value }))}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white"
                  />
                  <input
                    value={lostReasonDrafts[lead.id] ?? lead.lostReason ?? ''}
                    onChange={(e) => setLostReasonDrafts((p) => ({ ...p, [lead.id]: e.target.value }))}
                    placeholder="Lost Reason (if LOST)"
                    className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white"
                  />
                  <select
                    value={lead.status}
                    onChange={(e) => handleUpdateLead(lead, e.target.value as LeadPipelineStatus)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-white font-semibold"
                  >
                    {PIPELINE_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        Move to: {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
