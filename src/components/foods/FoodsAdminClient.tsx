'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Download,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  Settings,
  ShieldCheck,
  Utensils,
} from 'lucide-react';
import {
  CateringEnquiry,
  FoodCategory,
  FoodOrder,
  FoodProduct,
  FoodsAdminRole,
  FoodsAuditEntry,
  FoodsSettings,
  FoodUnitType,
  ORDER_STATUSES,
  OrderStatus,
  ProteinOption,
} from '@/lib/foods-types';
import { formatNaira, normalizeNigerianWhatsapp } from '@/lib/foods-pricing';

type AdminTab =
  | 'analytics'
  | 'orders'
  | 'catering'
  | 'products'
  | 'proteins'
  | 'settings'
  | 'audit';

export default function FoodsAdminClient() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [role, setRole] = useState<FoodsAdminRole | null>(null);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<AdminTab>('orders');
  const [orders, setOrders] = useState<FoodOrder[]>([]);
  const [cateringEnquiries, setCateringEnquiries] = useState<CateringEnquiry[]>([]);
  const [products, setProducts] = useState<FoodProduct[]>([]);
  const [proteins, setProteins] = useState<ProteinOption[]>([]);
  const [settings, setSettings] = useState<FoodsSettings | null>(null);
  const [auditLog, setAuditLog] = useState<FoodsAuditEntry[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveBanner, setSaveBanner] = useState('');
  const [nowMs] = useState(() => Date.now());

  const loadAdminData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [catRes, ordRes, catEnqRes] = await Promise.all([
        fetch('/api/foods/catalog'),
        fetch('/api/foods/orders'),
        fetch('/api/foods/catering'),
      ]);
      if (catRes.ok) {
        const cat = await catRes.json();
        setProducts(cat.products || []);
        setProteins(cat.proteins || []);
        setSettings(cat.settings || null);
        setAuditLog(cat.auditLog || []);
        if (cat.role) setRole(cat.role);
      }
      if (ordRes.ok) {
        const ord = await ordRes.json();
        setOrders(ord.orders || []);
      }
      if (catEnqRes.ok) {
        const enq = await catEnqRes.json();
        setCateringEnquiries(enq.enquiries || []);
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    fetch('/api/foods/auth')
      .then((r) => r.json())
      .then((d) => {
        setAuthenticated(Boolean(d.authenticated));
        setRole(d.role || null);
        if (d.authenticated) {
          loadAdminData();
        }
      })
      .catch(() => setAuthenticated(false));
  }, [loadAdminData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setLoggingIn(true);
    try {
      const res = await fetch('/api/foods/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Login failed');
        return;
      }
      setAuthenticated(true);
      setRole(data.role || 'owner');
      setPassword('');
      loadAdminData();
    } catch {
      setAuthError('Network error during login');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/foods/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'logout' }),
    });
    setAuthenticated(false);
    setRole(null);
  };

  const showBanner = (msg: string) => {
    setSaveBanner(msg);
    setTimeout(() => setSaveBanner(''), 3500);
  };

  const saveCatalog = async (
    nextProducts = products,
    nextProteins = proteins,
    nextSettings = settings
  ) => {
    setSaving(true);
    try {
      const res = await fetch('/api/foods/catalog', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          products: nextProducts,
          proteins: nextProteins,
          settings: nextSettings,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showBanner(data.error || 'Failed to save changes');
        return;
      }
      setProducts(data.products || nextProducts);
      setProteins(data.proteins || nextProteins);
      setSettings(data.settings || nextSettings);
      setAuditLog(data.auditLog || auditLog);
      showBanner('Saved successfully! Storefront updated.');
    } finally {
      setSaving(false);
    }
  };

  const updateOrder = async (
    orderId: string,
    patch: Partial<{
      status: OrderStatus;
      paymentVerified: boolean;
      depositPaidNgn: number;
      totalPaidNgn: number;
      actualIngredientCostNgn: number;
      actualProductionCostNgn: number;
      adminNotes: string;
    }>
  ) => {
    setSaving(true);
    try {
      const res = await fetch('/api/foods/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, ...patch }),
      });
      const data = await res.json();
      if (!res.ok) {
        showBanner(data.error || 'Order update failed');
        return;
      }
      setOrders((prev) => prev.map((o) => (o.id === orderId ? data.order : o)));
      showBanner(`Updated ${orderId}`);
    } finally {
      setSaving(false);
    }
  };

  const updateCateringEnquiry = async (
    id: string,
    patch: Partial<{ status: CateringEnquiry['status']; adminNotes: string }>
  ) => {
    setSaving(true);
    try {
      const res = await fetch('/api/foods/catering', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...patch }),
      });
      const data = await res.json();
      if (!res.ok) {
        showBanner(data.error || 'Failed to update catering enquiry');
        return;
      }
      setCateringEnquiries((prev) => prev.map((c) => (c.id === id ? data.enquiry : c)));
      showBanner(`Updated catering enquiry ${id}`);
    } finally {
      setSaving(false);
    }
  };

  const analytics = useMemo(() => {
    const activeOrders = orders.filter((o) => o.status !== 'Cancelled');
    const dayAgo = nowMs - 86_400_000;
    const weekAgo = nowMs - 7 * 86_400_000;
    const monthAgo = nowMs - 30 * 86_400_000;

    const sumWindow = (sinceMs: number) => {
      const slice = activeOrders.filter((o) => new Date(o.createdAt).getTime() >= sinceMs);
      const revenue = slice.reduce((s, o) => s + (o.totalPayable || 0), 0);
      const collected = slice.reduce(
        (s, o) => s + (o.totalPaidNgn ?? o.depositPaidNgn ?? 0),
        0
      );
      const contribution = slice.reduce(
        (s, o) => s + (o.actualContributionNgn ?? o.estimatedProfitNgn ?? 0),
        0
      );
      return { count: slice.length, revenue, collected, contribution };
    };

    const productStats = new Map<
      string,
      { name: string; units: number; revenue: number; estProfit: number }
    >();
    for (const o of activeOrders) {
      for (const item of o.items) {
        const cur = productStats.get(item.productId) || {
          name: item.productName,
          units: 0,
          revenue: 0,
          estProfit: 0,
        };
        cur.units += item.quantity;
        cur.revenue += item.lineTotal || 0;
        const prod = products.find((p) => p.id === item.productId);
        const unitCost = prod?.costBreakdown
          ? prod.costBreakdown.ingredientCost +
            prod.costBreakdown.proteinCost +
            prod.costBreakdown.packagingCost +
            prod.costBreakdown.prepCost
          : (item.unitPrice || 0) * 0.62;
        cur.estProfit += Math.max(0, (item.lineTotal || 0) - unitCost * item.quantity);
        productStats.set(item.productId, cur);
      }
    }

    const ranking = Array.from(productStats.values());
    return {
      daily: sumWindow(dayAgo),
      weekly: sumWindow(weekAgo),
      monthly: sumWindow(monthAgo),
      bestSelling: [...ranking].sort((a, b) => b.units - a.units).slice(0, 5),
      mostProfitable: [...ranking].sort((a, b) => b.estProfit - a.estProfit).slice(0, 5),
    };
  }, [orders, products, nowMs]);

  const exportOrdersCsv = () => {
    const header = [
      'Order ID',
      'Date',
      'Customer',
      'Phone',
      'Zone',
      'Status',
      'Subtotal',
      'Delivery',
      'Total Payable',
      'Deposit Paid',
      'Total Paid',
      'Actual Cost',
      'Contribution',
    ].join(',');
    const rows = orders.map((o) =>
      [
        o.id,
        o.createdAt,
        `"${o.customerName.replace(/"/g, '""')}"`,
        o.customerPhone,
        `"${(o.deliveryZoneName || '').replace(/"/g, '""')}"`,
        o.status,
        o.subtotal ?? 0,
        o.deliveryFee ?? 0,
        o.totalPayable ?? 0,
        o.depositPaidNgn ?? 0,
        o.totalPaidNgn ?? 0,
        (o.actualIngredientCostNgn ?? 0) + (o.actualProductionCostNgn ?? 0),
        o.actualContributionNgn ?? o.estimatedProfitNgn ?? 0,
      ].join(',')
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bethelmind-foods-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (authenticated === null) {
    return (
      <div className="min-h-screen bg-[#062315] text-white flex items-center justify-center p-4">
        <p className="text-sm text-emerald-200">Checking admin session...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#062315] flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-900 text-amber-300 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-emerald-950">
                Bethelmind Foods Admin
              </h1>
              <p className="text-xs text-slate-500">
                Role-based access (Owner, Manager, Kitchen)
              </p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Staff / Admin Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
            />
          </div>

          {authError ? <p className="text-xs text-red-600 font-semibold">{authError}</p> : null}

          <button
            type="submit"
            disabled={loggingIn}
            className="w-full py-3 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-amber-300 font-extrabold text-sm cursor-pointer"
          >
            {loggingIn ? 'Signing In...' : 'Sign In to Kitchen & Sales Portal'}
          </button>
        </form>
      </div>
    );
  }

  const isKitchen = role === 'kitchen';
  const availableTabs: Array<{ id: AdminTab; label: string; icon: React.ReactNode }> = isKitchen
    ? [
        { id: 'orders', label: `Orders (${orders.length})`, icon: <ClipboardList className="w-4 h-4" /> },
        { id: 'catering', label: `Catering (${cateringEnquiries.length})`, icon: <Calendar className="w-4 h-4" /> },
        { id: 'audit', label: `Audit (${auditLog.length})`, icon: <ShieldCheck className="w-4 h-4" /> },
      ]
    : [
        { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
        { id: 'orders', label: `Orders (${orders.length})`, icon: <ClipboardList className="w-4 h-4" /> },
        { id: 'catering', label: `Catering (${cateringEnquiries.length})`, icon: <Calendar className="w-4 h-4" /> },
        { id: 'products', label: `Products (${products.length})`, icon: <Utensils className="w-4 h-4" /> },
        { id: 'proteins', label: `Proteins (${proteins.length})`, icon: <Plus className="w-4 h-4" /> },
        { id: 'settings', label: 'Delivery & Settings', icon: <Settings className="w-4 h-4" /> },
        { id: 'audit', label: `Audit (${auditLog.length})`, icon: <ShieldCheck className="w-4 h-4" /> },
      ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="bg-[#062315] text-white border-b border-emerald-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center font-extrabold">
              <Utensils className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-base sm:text-lg">
                  Bethelmind Foods — Bulk Operations & Catering
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-emerald-950 text-[11px] font-extrabold uppercase">
                  Role: {role || 'owner'}
                </span>
              </div>
              <p className="text-xs text-emerald-200">
                3-Litre Per-Product Minimum Policy • Standard/Premium Proteins • Catering Quotes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadAdminData}
              disabled={loadingData}
              className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg bg-red-900/70 hover:bg-red-800 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 pb-3 flex flex-wrap gap-2">
          {availableTabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                  active
                    ? 'bg-amber-400 text-emerald-950 shadow-sm'
                    : 'bg-emerald-900/80 text-emerald-100 hover:bg-emerald-800'
                }`}
              >
                {t.icon}
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {saveBanner ? (
        <div className="max-w-7xl mx-auto px-4 pt-4">
          <div className="rounded-xl bg-emerald-900 text-amber-300 px-4 py-2.5 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{saveBanner}</span>
          </div>
        </div>
      ) : null}

      <main className="max-w-7xl mx-auto px-4 pt-6 space-y-6">
        {/* ── ANALYTICS TAB ─────────────────────────────────────────────── */}
        {tab === 'analytics' && !isKitchen ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { label: 'Last 24 Hours (Daily)', data: analytics.daily },
                { label: 'Last 7 Days (Weekly)', data: analytics.weekly },
                { label: 'Last 30 Days (Monthly)', data: analytics.monthly },
              ].map((win) => (
                <div
                  key={win.label}
                  className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2"
                >
                  <p className="text-xs font-bold uppercase text-slate-500">{win.label}</p>
                  <p className="text-2xl font-extrabold text-emerald-950">
                    {formatNaira(win.data.revenue)}
                  </p>
                  <div className="text-xs text-slate-600 space-y-0.5">
                    <p>Orders: {win.data.count}</p>
                    <p>Collected: {formatNaira(win.data.collected)}</p>
                    <p className="font-bold text-emerald-700">
                      Est./Actual Contribution: {formatNaira(win.data.contribution)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <h2 className="font-extrabold text-sm text-emerald-950 mb-3">
                  Best-Selling Products
                </h2>
                {analytics.bestSelling.length === 0 ? (
                  <p className="text-xs text-slate-500">No orders recorded yet.</p>
                ) : (
                  <div className="space-y-2">
                    {analytics.bestSelling.map((p) => (
                      <div key={p.name} className="flex justify-between text-xs border-b pb-1.5">
                        <span className="font-semibold">{p.name}</span>
                        <span className="font-bold text-emerald-800">
                          {p.units} units ({formatNaira(p.revenue)})
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <h2 className="font-extrabold text-sm text-emerald-950 mb-3">
                  Most Profitable Products (Estimated Contribution)
                </h2>
                {analytics.mostProfitable.length === 0 ? (
                  <p className="text-xs text-slate-500">No orders recorded yet.</p>
                ) : (
                  <div className="space-y-2">
                    {analytics.mostProfitable.map((p) => (
                      <div key={p.name} className="flex justify-between text-xs border-b pb-1.5">
                        <span className="font-semibold">{p.name}</span>
                        <span className="font-bold text-emerald-800">
                          {formatNaira(p.estProfit)} contribution
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : null}

        {/* ── ORDERS TAB ────────────────────────────────────────────────── */}
        {tab === 'orders' ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-emerald-950">Customer Bulk Orders</h2>
              {!isKitchen ? (
                <button
                  type="button"
                  onClick={exportOrdersCsv}
                  className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold inline-flex items-center gap-1.5 hover:bg-slate-100"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export CSV
                </button>
              ) : null}
            </div>

            {orders.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
                No orders yet. Incoming WhatsApp orders will appear here automatically.
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-extrabold text-sm text-emerald-950">
                          {order.id} — {order.customerName} ({order.customerPhone})
                        </p>
                        <p className="text-xs text-slate-500">
                          {order.deliveryZoneName} • {order.deliveryAddress} • {order.deliveryDate}{' '}
                          {order.deliveryTime}
                        </p>
                      </div>
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateOrder(order.id, { status: e.target.value as OrderStatus })
                        }
                        className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-bold bg-white"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="text-xs text-slate-700 space-y-1 bg-slate-50 rounded-xl p-3">
                      {order.items.map((it, idx) => (
                        <p key={idx}>
                          • {it.productName} ({it.quantity} {it.unitType}) —{' '}
                          {it.proteinSummary || 'Standard Protein'} — {formatNaira(it.lineTotal)}
                        </p>
                      ))}
                      {!isKitchen ? (
                        <p className="font-bold text-emerald-900 pt-1">
                          Total Payable: {formatNaira(order.totalPayable)} | Contribution:{' '}
                          {formatNaira(
                            order.actualContributionNgn ?? order.estimatedProfitNgn ?? 0
                          )}
                        </p>
                      ) : null}
                    </div>

                    {!isKitchen ? (
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500">
                            Deposit Paid (₦)
                          </label>
                          <input
                            type="number"
                            defaultValue={order.depositPaidNgn ?? ''}
                            onBlur={(e) =>
                              updateOrder(order.id, {
                                depositPaidNgn: Number(e.target.value) || 0,
                              })
                            }
                            className="w-full rounded-lg border border-slate-300 px-2 py-1 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500">
                            Total Paid (₦)
                          </label>
                          <input
                            type="number"
                            defaultValue={order.totalPaidNgn ?? ''}
                            onBlur={(e) =>
                              updateOrder(order.id, {
                                totalPaidNgn: Number(e.target.value) || 0,
                              })
                            }
                            className="w-full rounded-lg border border-slate-300 px-2 py-1 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500">
                            Actual Ingredient Cost (₦)
                          </label>
                          <input
                            type="number"
                            defaultValue={order.actualIngredientCostNgn ?? ''}
                            onBlur={(e) =>
                              updateOrder(order.id, {
                                actualIngredientCostNgn: Number(e.target.value) || 0,
                              })
                            }
                            className="w-full rounded-lg border border-slate-300 px-2 py-1 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500">
                            Actual Prep/Gas Cost (₦)
                          </label>
                          <input
                            type="number"
                            defaultValue={order.actualProductionCostNgn ?? ''}
                            onBlur={(e) =>
                              updateOrder(order.id, {
                                actualProductionCostNgn: Number(e.target.value) || 0,
                              })
                            }
                            className="w-full rounded-lg border border-slate-300 px-2 py-1 text-xs"
                          />
                        </div>
                        <div className="flex items-end">
                          <label className="inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer">
                            <input
                              type="checkbox"
                              checked={order.paymentVerified}
                              onChange={(e) =>
                                updateOrder(order.id, { paymentVerified: e.target.checked })
                              }
                            />
                            Payment Verified
                          </label>
                        </div>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : null}

        {/* ── CATERING ENQUIRIES TAB ────────────────────────────────────── */}
        {tab === 'catering' ? (
          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-emerald-950">
              Bulk & Event Catering Enquiries
            </h2>
            {cateringEnquiries.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
                No catering enquiries yet.
              </div>
            ) : (
              <div className="space-y-3">
                {cateringEnquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-extrabold text-sm text-emerald-950">
                          {enq.id} — {enq.customerName} ({enq.customerPhone})
                        </p>
                        <p className="text-xs text-slate-500">
                          {enq.eventType} • {enq.eventDate} • {enq.guestCount} guests •{' '}
                          {enq.location}
                        </p>
                      </div>
                      <select
                        value={enq.status}
                        onChange={(e) =>
                          updateCateringEnquiry(enq.id, {
                            status: e.target.value as CateringEnquiry['status'],
                          })
                        }
                        className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-bold bg-white"
                      >
                        {['New', 'Quoted', 'Confirmed', 'Completed', 'Cancelled'].map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="text-xs text-slate-700 bg-slate-50 rounded-xl p-3 space-y-1">
                      <p>
                        <strong>Preferred Dishes:</strong> {enq.preferredDishes}
                      </p>
                      <p>
                        <strong>Small Chops Add-on:</strong>{' '}
                        {enq.includeSmallChops
                          ? `Yes (${enq.smallChopsNotes || 'Requested'})`
                          : 'No'}
                      </p>
                      {enq.budgetRange ? (
                        <p>
                          <strong>Budget:</strong> {enq.budgetRange}
                        </p>
                      ) : null}
                      {enq.additionalNotes ? (
                        <p>
                          <strong>Notes:</strong> {enq.additionalNotes}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : null}

        {/* ── PRODUCTS TAB (WITH STRICT >= 3L POLICY ENFORCEMENT) ───────── */}
        {tab === 'products' && !isKitchen ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-extrabold text-emerald-950">
                  Bulk Products, Minimum Litres & Protein Pricing
                </h2>
                <p className="text-xs text-slate-500">
                  All litre-based products strictly enforce a minimum of 3 litres.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setProducts((prev) => [
                      {
                        id: `soup-${Date.now()}`,
                        name: 'New Soup / Rice Dish',
                        category: 'soup',
                        description: 'Freshly prepared in bulk.',
                        image: '/foods/egusi-soup.jpg',
                        unitType: 'litre',
                        pricePerUnit: 20000,
                        minQuantity: 3,
                        litreIncrements: [3, 4, 5, 6, 7, 8, 9, 10],
                        enabled: true,
                        supportsProteins: true,
                        standardProteinDesc: 'Assorted Beef & Ponmo',
                        premiumProteinDesc: 'Extra Beef, Goat Meat & Stockfish',
                        premiumProteinPrice: 4000,
                      },
                      ...prev,
                    ])
                  }
                  className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Product
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => saveCatalog()}
                  className="px-4 py-2 rounded-xl bg-emerald-900 text-amber-300 text-xs font-extrabold inline-flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  {saving ? 'Saving...' : 'Save All Products'}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {products.map((prod, idx) => (
                <div
                  key={prod.id}
                  className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600">Name</label>
                      <input
                        type="text"
                        value={prod.name}
                        onChange={(e) => {
                          const next = [...products];
                          next[idx] = { ...prod, name: e.target.value };
                          setProducts(next);
                        }}
                        className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600">Category</label>
                      <select
                        value={prod.category}
                        onChange={(e) => {
                          const next = [...products];
                          next[idx] = { ...prod, category: e.target.value as FoodCategory };
                          setProducts(next);
                        }}
                        className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white"
                      >
                        <option value="soup">Category A: Nigerian Soup</option>
                        <option value="rice">Category B: Rice</option>
                        <option value="bundle">Category B: Family Package</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600">
                        Price per {prod.unitType} (₦)
                      </label>
                      <input
                        type="number"
                        value={prod.pricePerUnit ?? ''}
                        onChange={(e) => {
                          const next = [...products];
                          next[idx] = {
                            ...prod,
                            pricePerUnit: e.target.value === '' ? null : Number(e.target.value),
                          };
                          setProducts(next);
                        }}
                        className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600">
                        Min Qty {prod.unitType === 'litre' ? '(≥ 3L enforced)' : ''}
                      </label>
                      <input
                        type="number"
                        min={prod.unitType === 'litre' ? 3 : 1}
                        value={prod.minQuantity}
                        onChange={(e) => {
                          const val = Math.max(
                            prod.unitType === 'litre' ? 3 : 1,
                            Number(e.target.value) || 3
                          );
                          const next = [...products];
                          next[idx] = { ...prod, minQuantity: val };
                          setProducts(next);
                        }}
                        className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div className="flex items-end gap-3">
                      <label className="inline-flex items-center gap-1.5 text-xs font-bold">
                        <input
                          type="checkbox"
                          checked={prod.enabled}
                          onChange={(e) => {
                            const next = [...products];
                            next[idx] = { ...prod, enabled: e.target.checked };
                            setProducts(next);
                          }}
                        />
                        Available
                      </label>
                      <select
                        value={prod.unitType}
                        onChange={(e) => {
                          const next = [...products];
                          const unitType = e.target.value as FoodUnitType;
                          next[idx] = {
                            ...prod,
                            unitType,
                            minQuantity: unitType === 'litre' ? Math.max(3, prod.minQuantity) : 1,
                          };
                          setProducts(next);
                        }}
                        className="rounded-lg border border-slate-300 px-2 py-1 text-xs bg-white"
                      >
                        <option value="litre">litre</option>
                        <option value="pack">pack</option>
                      </select>
                    </div>
                  </div>

                  {/* Litre Increments & Protein Configuration */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600">
                        Standard Protein Description
                      </label>
                      <input
                        type="text"
                        value={prod.standardProteinDesc || ''}
                        onChange={(e) => {
                          const next = [...products];
                          next[idx] = { ...prod, standardProteinDesc: e.target.value };
                          setProducts(next);
                        }}
                        className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600">
                        Premium Protein Description
                      </label>
                      <input
                        type="text"
                        value={prod.premiumProteinDesc || ''}
                        onChange={(e) => {
                          const next = [...products];
                          next[idx] = { ...prod, premiumProteinDesc: e.target.value };
                          setProducts(next);
                        }}
                        className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600">
                        Premium Protein Add-on (₦/{prod.unitType})
                      </label>
                      <input
                        type="number"
                        value={prod.premiumProteinPrice ?? 0}
                        onChange={(e) => {
                          const next = [...products];
                          next[idx] = {
                            ...prod,
                            premiumProteinPrice: Math.max(0, Number(e.target.value) || 0),
                          };
                          setProducts(next);
                        }}
                        className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white"
                      />
                    </div>
                  </div>

                  {prod.unitType === 'litre' ? (
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600">
                        Available Litre Increments (comma-separated, values &ge; 3)
                      </label>
                      <input
                        type="text"
                        value={(prod.litreIncrements || [3, 4, 5, 6, 7, 8, 9, 10]).join(', ')}
                        onChange={(e) => {
                          const nums = e.target.value
                            .split(',')
                            .map((s) => Math.floor(Number(s.trim())))
                            .filter((n) => Number.isFinite(n) && n >= 3);
                          const next = [...products];
                          next[idx] = {
                            ...prod,
                            litreIncrements: nums.length > 0 ? nums : [3, 4, 5, 6, 7, 8, 9, 10],
                          };
                          setProducts(next);
                        }}
                        className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* ── PROTEINS TAB ──────────────────────────────────────────────── */}
        {tab === 'proteins' && !isKitchen ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-emerald-950">
                  Simplified Protein Tiers (Standard & Premium)
                </h2>
                <p className="text-xs text-slate-500">
                  Per-product Standard & Premium descriptions and prices are configured in the
                  Products tab.
                </p>
              </div>
              <button
                type="button"
                onClick={() => saveCatalog()}
                className="px-4 py-2 rounded-xl bg-emerald-900 text-amber-300 text-xs font-extrabold"
              >
                Save Protein Defaults
              </button>
            </div>
            <div className="space-y-2">
              {proteins.map((pr, idx) => (
                <div key={pr.id} className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-center">
                  <input
                    type="text"
                    value={pr.name}
                    onChange={(e) => {
                      const next = [...proteins];
                      next[idx] = { ...pr, name: e.target.value };
                      setProteins(next);
                    }}
                    className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold sm:col-span-2"
                  />
                  <input
                    type="number"
                    value={pr.price ?? ''}
                    onChange={(e) => {
                      const next = [...proteins];
                      next[idx] = {
                        ...pr,
                        price: e.target.value === '' ? null : Number(e.target.value),
                      };
                      setProteins(next);
                    }}
                    className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                  <label className="inline-flex items-center gap-1.5 text-xs font-bold">
                    <input
                      type="checkbox"
                      checked={pr.enabled}
                      onChange={(e) => {
                        const next = [...proteins];
                        next[idx] = { ...pr, enabled: e.target.checked };
                        setProteins(next);
                      }}
                    />
                    Enabled
                  </label>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* ── DELIVERY ZONES & SETTINGS TAB ─────────────────────────────── */}
        {tab === 'settings' && settings && !isKitchen ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-emerald-950">
                Delivery Locations, Fees, WhatsApp & Tracking
              </h2>
              <button
                type="button"
                onClick={() => saveCatalog()}
                className="px-4 py-2 rounded-xl bg-emerald-900 text-amber-300 text-xs font-extrabold inline-flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                Save Settings
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Primary WhatsApp ({normalizeNigerianWhatsapp(settings.primaryWhatsapp)})
                </label>
                <input
                  type="text"
                  value={settings.primaryWhatsapp}
                  onChange={(e) =>
                    setSettings({ ...settings, primaryWhatsapp: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Secondary WhatsApp ({normalizeNigerianWhatsapp(settings.secondaryWhatsapp)})
                </label>
                <input
                  type="text"
                  value={settings.secondaryWhatsapp}
                  onChange={(e) =>
                    setSettings({ ...settings, secondaryWhatsapp: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  GA4 Measurement ID
                </label>
                <input
                  type="text"
                  value={settings.tracking.ga4MeasurementId}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      tracking: { ...settings.tracking, ga4MeasurementId: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Google Ads ID
                </label>
                <input
                  type="text"
                  value={settings.tracking.googleAdsId}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      tracking: { ...settings.tracking, googleAdsId: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Google Ads Conversion Label
                </label>
                <input
                  type="text"
                  value={settings.tracking.googleAdsConversionLabel}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      tracking: {
                        ...settings.tracking,
                        googleAdsConversionLabel: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Meta Pixel ID
                </label>
                <input
                  type="text"
                  value={settings.tracking.metaPixelId || ''}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      tracking: { ...settings.tracking, metaPixelId: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div className="space-y-2 pt-3 border-t">
              <h3 className="text-sm font-extrabold text-emerald-950">Delivery Zones</h3>
              {settings.deliveryZones.map((zone, idx) => (
                <div key={zone.id} className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-center">
                  <input
                    type="text"
                    value={zone.name}
                    onChange={(e) => {
                      const zones = [...settings.deliveryZones];
                      zones[idx] = { ...zone, name: e.target.value };
                      setSettings({ ...settings, deliveryZones: zones });
                    }}
                    className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs sm:col-span-2"
                  />
                  <input
                    type="number"
                    value={zone.feeNgn ?? ''}
                    onChange={(e) => {
                      const zones = [...settings.deliveryZones];
                      zones[idx] = {
                        ...zone,
                        feeNgn: e.target.value === '' ? null : Number(e.target.value),
                      };
                      setSettings({ ...settings, deliveryZones: zones });
                    }}
                    placeholder="Fee (₦)"
                    className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                  <label className="inline-flex items-center gap-1.5 text-xs font-bold">
                    <input
                      type="checkbox"
                      checked={zone.enabled}
                      onChange={(e) => {
                        const zones = [...settings.deliveryZones];
                        zones[idx] = { ...zone, enabled: e.target.checked };
                        setSettings({ ...settings, deliveryZones: zones });
                      }}
                    />
                    Enabled
                  </label>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* ── AUDIT LOG TAB ─────────────────────────────────────────────── */}
        {tab === 'audit' ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <h2 className="text-lg font-extrabold text-emerald-950">Audit Log</h2>
            {auditLog.length === 0 ? (
              <p className="text-xs text-slate-500">No changes logged yet.</p>
            ) : (
              <div className="space-y-2">
                {auditLog.map((entry) => (
                  <div
                    key={entry.id}
                    className="text-xs border-b border-slate-100 pb-2 flex flex-wrap justify-between gap-2"
                  >
                    <span>
                      <strong>{entry.entityName}</strong> ({entry.action}) — {entry.previousValue}{' '}
                      → {entry.newValue}
                    </span>
                    <span className="text-slate-500">
                      [{entry.actorRole || 'owner'}] {entry.timestamp}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : null}
      </main>
    </div>
  );
}
