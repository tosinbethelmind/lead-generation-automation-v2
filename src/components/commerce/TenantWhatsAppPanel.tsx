'use client';

import React, { useEffect, useState } from 'react';
import {
  Bot,
  CheckCircle2,
  Copy,
  Plus,
  Send,
  Trash2,
} from 'lucide-react';
import type { TenantWhatsAppConfig, WhatsAppFaqItem } from '@/lib/commerce/tenantWhatsappConfig';

interface TenantWhatsAppPanelProps {
  tenantToken: string;
  tenantId: string;
  onStatusMsg: (msg: string | null) => void;
}

export default function TenantWhatsAppPanel({
  tenantToken,
  tenantId,
  onStatusMsg,
}: TenantWhatsAppPanelProps) {
  const [config, setConfig] = useState<TenantWhatsAppConfig | null>(null);
  const [webhookUrl, setWebhookUrl] = useState('');
  const [saving, setSaving] = useState(false);

  // Simulator state
  const [simInput, setSimInput] = useState('price');
  const [simResult, setSimResult] = useState<{ route: string; reply: string } | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`/api/portal/whatsapp-config?tenantId=${encodeURIComponent(tenantId)}`, {
          headers: { 'x-tenant-token': tenantToken },
        });
        const data = await res.json();
        if (data?.success) {
          setConfig(data.config);
          setWebhookUrl(data.webhookUrl || '');
        } else if (data?.error) {
          onStatusMsg(`WhatsApp config error: ${data.error}`);
        }
      } catch (err: any) {
        onStatusMsg(err?.message || 'Failed to load WhatsApp configuration');
      }
    };
    load();
  }, [tenantToken, tenantId]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!config) return;
    setSaving(true);
    onStatusMsg(null);
    try {
      const res = await fetch('/api/portal/whatsapp-config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-token': tenantToken,
        },
        body: JSON.stringify({ ...config, tenantId }),
      });
      const data = await res.json();
      if (data?.success) {
        setConfig(data.config);
        onStatusMsg('WhatsApp Business Automation settings saved.');
      } else {
        onStatusMsg(`Error: ${data?.error || 'Could not save config'}`);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSimulate = async () => {
    const res = await fetch('/api/portal/whatsapp-config', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-tenant-token': tenantToken,
      },
      body: JSON.stringify({ action: 'simulate', tenantId, message: simInput }),
    });
    const data = await res.json();
    if (data?.success) {
      setSimResult(data.simulation);
    }
  };

  const addFaq = () => {
    if (!config) return;
    const nextItem: WhatsAppFaqItem = {
      id: `faq-${Date.now()}`,
      keyword: 'service',
      question: `${config.faqMenu.length + 1}. New Service / Product`,
      answer: 'Describe your product or service details here.',
    };
    setConfig({ ...config, faqMenu: [...config.faqMenu, nextItem] });
  };

  const removeFaq = (id: string) => {
    if (!config) return;
    setConfig({ ...config, faqMenu: config.faqMenu.filter((f) => f.id !== id) });
  };

  if (!config) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 text-xs text-slate-400">
        Loading WhatsApp Automation Studio...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
            <Bot className="w-5 h-5 text-emerald-400" />
            <span>Product D — WhatsApp Business Automation Studio</span>
          </h2>
          <p className="text-xs text-slate-400">
            Configure your 24/7 FAQ &amp; price menu, booking capture, Paystack trigger, and human handover desk.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setConfig({ ...config, enabled: !config.enabled })}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
            config.enabled
              ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
              : 'bg-slate-800 text-slate-400'
          }`}
        >
          {config.enabled ? 'Automation Active' : 'Automation Paused'}
        </button>
      </div>

      {/* Webhook Info */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div>
          <p className="text-slate-400 font-semibold">Your Meta WhatsApp Cloud Webhook URL</p>
          <code className="text-sky-300 break-all">{webhookUrl}</code>
        </div>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(webhookUrl);
            onStatusMsg('Webhook URL copied to clipboard.');
          }}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold inline-flex items-center gap-1.5"
        >
          <Copy className="w-3.5 h-3.5" /> Copy URL
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 text-xs">
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-slate-400 mb-1">Human Handover WhatsApp Number</label>
            <input
              value={config.handoverPhone}
              onChange={(e) => setConfig({ ...config, handoverPhone: e.target.value })}
              placeholder="e.g. 0802 279 1227"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white"
            />
          </div>
          <div>
            <label className="block text-slate-400 mb-1">Meta Phone Number ID (Optional)</label>
            <input
              value={config.phoneNumberId || ''}
              onChange={(e) => setConfig({ ...config, phoneNumberId: e.target.value })}
              placeholder="Meta Cloud Phone Number ID"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-slate-400 mb-1">Welcome Greeting</label>
          <textarea
            rows={2}
            value={config.welcomeMessage}
            onChange={(e) => setConfig({ ...config, welcomeMessage: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white"
          />
        </div>

        <div>
          <label className="block text-slate-400 mb-1">Booking Capture Prompt</label>
          <textarea
            rows={2}
            value={config.bookingPrompt}
            onChange={(e) => setConfig({ ...config, bookingPrompt: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-3 items-center">
          <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={config.includePaystackTrigger}
              onChange={(e) => setConfig({ ...config, includePaystackTrigger: e.target.checked })}
            />
            Attach Paystack Payment Link on Booking
          </label>
          <input
            value={config.paystackPaymentLink || ''}
            onChange={(e) => setConfig({ ...config, paystackPaymentLink: e.target.value })}
            placeholder="https://paystack.com/pay/your-link"
            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white"
          />
        </div>

        {/* FAQ / Price Menu */}
        <div className="space-y-3 pt-2 border-t border-slate-800">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white">FAQ &amp; Price Menu Triggers</h3>
            <button
              type="button"
              onClick={addFaq}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Item
            </button>
          </div>
          {config.faqMenu.map((item, idx) => (
            <div key={item.id} className="grid sm:grid-cols-12 gap-2 items-start bg-slate-950/80 p-3 rounded-xl border border-slate-800">
              <input
                value={item.keyword}
                onChange={(e) => {
                  const next = [...config.faqMenu];
                  next[idx] = { ...item, keyword: e.target.value };
                  setConfig({ ...config, faqMenu: next });
                }}
                placeholder="Keyword"
                className="sm:col-span-2 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white"
              />
              <input
                value={item.question}
                onChange={(e) => {
                  const next = [...config.faqMenu];
                  next[idx] = { ...item, question: e.target.value };
                  setConfig({ ...config, faqMenu: next });
                }}
                placeholder="Menu Title"
                className="sm:col-span-4 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white"
              />
              <input
                value={item.answer}
                onChange={(e) => {
                  const next = [...config.faqMenu];
                  next[idx] = { ...item, answer: e.target.value };
                  setConfig({ ...config, faqMenu: next });
                }}
                placeholder="Automated Reply"
                className="sm:col-span-5 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white"
              />
              <button
                type="button"
                onClick={() => removeFaq(item.id)}
                className="sm:col-span-1 p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 flex justify-center"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 rounded-lg bg-[#d4af37] text-[#070b14] font-extrabold hover:bg-[#e5c14d] inline-flex items-center gap-1.5"
        >
          <CheckCircle2 className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save Automation Rules'}
        </button>
      </form>

      {/* Live Flow Simulator */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-3 text-xs">
        <h3 className="font-bold text-white">Test Your Live Automated Reply Flow</h3>
        <div className="flex gap-2">
          <input
            value={simInput}
            onChange={(e) => setSimInput(e.target.value)}
            placeholder='Try "price", "hours", "book", or "agent"'
            className="flex-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white"
          />
          <button
            type="button"
            onClick={handleSimulate}
            className="px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 font-extrabold inline-flex items-center gap-1.5 hover:bg-emerald-400"
          >
            <Send className="w-3.5 h-3.5" /> Test Reply
          </button>
        </div>
        {simResult && (
          <div className="rounded-xl bg-slate-950 border border-emerald-500/30 p-3 space-y-1">
            <p className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold">
              Matched Route: {simResult.route}
            </p>
            <p className="text-slate-200 whitespace-pre-line">{simResult.reply}</p>
          </div>
        )}
      </div>
    </div>
  );
}
