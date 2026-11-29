/**
 * @file src/app/portal/[tenant_id]/page.tsx
 * Isolated Multi-Tenant Client Workspace Portal
 * Exposes all 4 Business Solutions (Revenue & Payments, Inventory Control,
 * Sales Recovery CRM, and WhatsApp Business Automation) for immediate client use.
 */
'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowRight,
  Bot,
  Boxes,
  Building2,
  CheckCircle2,
  FileText,
  Key,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import AdminQuotationsPanel from '@/components/commerce/AdminQuotationsPanel';
import AdminInventoryPanel from '@/components/commerce/AdminInventoryPanel';
import TenantSalesRecoveryPanel from '@/components/commerce/TenantSalesRecoveryPanel';
import TenantWhatsAppPanel from '@/components/commerce/TenantWhatsAppPanel';

type PortalTab = 'overview' | 'revenue' | 'inventory' | 'crm' | 'whatsapp';

interface TenantProfile {
  id: string;
  business_name: string;
  package_tier: string;
  plan_type: string;
  status: string;
  is_active: boolean;
  days_remaining: number;
  subscription_expiry_iso?: string;
  site_url?: string;
}

function TenantPortalContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const tenantId = (params?.tenant_id as string) || '';

  const [accessToken, setAccessToken] = useState('');
  const [activeToken, setActiveToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tenantData, setTenantData] = useState<TenantProfile | null>(null);
  const [activeTab, setActiveTab] = useState<PortalTab>('overview');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const verifyAndLogin = async (token: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/tenants/list?mode=me', {
        headers: { 'x-tenant-token': token },
      });
      const data = await res.json();
      if (data.success && data.tenant) {
        if (!data.tenant.is_active) {
          setError('This workspace subscription is currently suspended or expired.');
          return;
        }
        setTenantData(data.tenant);
        setActiveToken(token);
        document.cookie = `tenant-token=${token}; path=/; max-age=2592000; SameSite=Lax`;
      } else {
        setError(data?.error || 'Invalid access token or subscription expired.');
      }
    } catch {
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const queryToken = (searchParams?.get('token') || '').trim();
    const tabParam = (searchParams?.get('tab') || '') as PortalTab;
    if (['overview', 'revenue', 'inventory', 'crm', 'whatsapp'].includes(tabParam)) {
      setActiveTab(tabParam);
    }

    if (queryToken) {
      setAccessToken(queryToken);
      verifyAndLogin(queryToken);
      return;
    }

    const tokenCookie = document.cookie
      .split(';')
      .find((c) => c.trim().startsWith('tenant-token='))
      ?.split('=')[1];
    if (tokenCookie) {
      setAccessToken(tokenCookie);
      verifyAndLogin(tokenCookie);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken.trim()) {
      setError('Please enter your tenant access token.');
      return;
    }
    verifyAndLogin(accessToken.trim());
  };

  const handleLogout = () => {
    document.cookie = 'tenant-token=; path=/; max-age=0';
    setTenantData(null);
    setActiveToken('');
    setAccessToken('');
  };

  // ── Login Gate ─────────────────────────────────────────────────────────────
  if (!tenantData) {
    return (
      <div className="min-h-screen bg-[#070b14] text-slate-100 flex items-center justify-center p-5">
        <div className="max-w-md w-full p-8 rounded-3xl bg-slate-950/90 border border-slate-800 shadow-2xl">
          <div className="text-center mb-7">
            <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center mx-auto mb-3.5">
              <Sparkles className="w-6 h-6 text-[#d4af37]" />
            </div>
            <h1 className="text-2xl font-black text-white">Client Workspace Portal</h1>
            <p className="text-xs text-slate-400 mt-1">
              Workspace: <code className="text-[#d4af37]">{tenantId || 'Default'}</code>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-slate-300 text-xs font-semibold mb-1.5">
                Tenant Access Token
              </label>
              <div className="relative">
                <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                <input
                  type="password"
                  value={accessToken}
                  onChange={(e) => setAccessToken(e.target.value)}
                  placeholder="tenant_tok_xxxxxxxxxxxx"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm outline-none focus:border-[#d4af37]"
                />
              </div>
              <p className="text-[11px] text-slate-500 mt-1.5">
                Provided upon workspace provisioning by Bethelmind Digital Solutions.
              </p>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[#d4af37] hover:bg-[#e5c14d] text-[#070b14] font-extrabold text-sm flex items-center justify-center gap-2 transition"
            >
              {loading ? 'Authenticating...' : (
                <>
                  Enter Workspace <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="text-center pt-2">
              <Link href="/ads/business" className="text-xs text-slate-400 hover:text-white">
                Need a business workspace? View Solutions →
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ── Authenticated Multi-Module Workspace ───────────────────────────────────
  const tabs: { id: PortalTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'revenue', label: 'Revenue & Payments', icon: <FileText className="w-4 h-4" /> },
    { id: 'inventory', label: 'Inventory Control', icon: <Boxes className="w-4 h-4" /> },
    { id: 'crm', label: 'Sales Recovery CRM', icon: <Users className="w-4 h-4" /> },
    { id: 'whatsapp', label: 'WhatsApp Automation', icon: <Bot className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100">
      {/* Top Bar */}
      <header className="border-b border-slate-800 bg-slate-950/90 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-[#d4af37]" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-black text-white">
                {tenantData.business_name}
              </h1>
              <p className="text-[11px] text-slate-400">
                Tenant: <code className="text-slate-300">{tenantData.id}</code> • Tier:{' '}
                <span className="uppercase text-[#d4af37] font-bold">{tenantData.package_tier}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Active ({tenantData.days_remaining}d left)
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 inline-flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-6xl mx-auto px-4 pb-3 flex flex-wrap gap-1.5">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setStatusMsg(null);
                  setActiveTab(tab.id);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition ${
                  active
                    ? 'bg-[#d4af37] text-[#070b14]'
                    : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {statusMsg && (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              {statusMsg}
            </span>
            <button
              type="button"
              onClick={() => setStatusMsg(null)}
              className="text-slate-400 hover:text-white font-bold"
            >
              Dismiss
            </button>
          </div>
        )}

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <h2 className="text-lg font-extrabold text-white mb-1">
                Welcome to Your Business Operations Suite
              </h2>
              <p className="text-xs text-slate-400 mb-5">
                All four modules below are isolated to <strong className="text-white">{tenantData.business_name}</strong> and ready for immediate daily operations.
              </p>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <button
                  type="button"
                  onClick={() => setActiveTab('revenue')}
                  className="text-left rounded-xl border border-slate-800 bg-slate-950/80 p-4 hover:border-[#d4af37]/60 transition"
                >
                  <FileText className="w-5 h-5 text-[#d4af37] mb-2" />
                  <p className="text-sm font-bold text-white">1. Revenue &amp; Payments</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Create quotations, convert to orders, and track 60/40 balances.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('inventory')}
                  className="text-left rounded-xl border border-slate-800 bg-slate-950/80 p-4 hover:border-[#d4af37]/60 transition"
                >
                  <Boxes className="w-5 h-5 text-sky-400 mb-2" />
                  <p className="text-sm font-bold text-white">2. Inventory Control</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Track SKUs, suppliers, stock movements, reorder alerts &amp; gross profit.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('crm')}
                  className="text-left rounded-xl border border-slate-800 bg-slate-950/80 p-4 hover:border-[#d4af37]/60 transition"
                >
                  <Users className="w-5 h-5 text-amber-400 mb-2" />
                  <p className="text-sm font-bold text-white">3. Sales Recovery CRM</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Assign leads, schedule follow-ups, and recover unclosed quotes.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('whatsapp')}
                  className="text-left rounded-xl border border-slate-800 bg-slate-950/80 p-4 hover:border-[#d4af37]/60 transition"
                >
                  <Bot className="w-5 h-5 text-emerald-400 mb-2" />
                  <p className="text-sm font-bold text-white">4. WhatsApp Automation</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Configure FAQ menus, booking prompts, handover desk &amp; test replies.
                  </p>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'revenue' && (
          <AdminQuotationsPanel
            tenantToken={activeToken}
            lockedTenantId={tenantData.id}
            onStatusMsg={setStatusMsg}
          />
        )}

        {activeTab === 'inventory' && (
          <AdminInventoryPanel
            tenantToken={activeToken}
            lockedTenantId={tenantData.id}
            onStatusMsg={setStatusMsg}
          />
        )}

        {activeTab === 'crm' && (
          <TenantSalesRecoveryPanel
            tenantToken={activeToken}
            tenantId={tenantData.id}
            onStatusMsg={setStatusMsg}
          />
        )}

        {activeTab === 'whatsapp' && (
          <TenantWhatsAppPanel
            tenantToken={activeToken}
            tenantId={tenantData.id}
            onStatusMsg={setStatusMsg}
          />
        )}
      </main>
    </div>
  );
}

export default function TenantPortalPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#070b14]" />}>
      <TenantPortalContent />
    </Suspense>
  );
}
