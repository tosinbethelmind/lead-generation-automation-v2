'use client';

import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpDown,
  Boxes,
  Plus,
  RefreshCw,
  Truck,
} from 'lucide-react';
import type {
  InventoryItem,
  InventorySupplier,
  StockMovementRecord,
  StockMovementType,
} from '@/lib/commerce/inventory';

interface InventorySnapshotSummary {
  totalSkus: number;
  lowStockCount: number;
  totalStockValueCostNgn: number;
  totalStockRetailNgn: number;
  dailySalesRevenueNgn: number;
  dailySalesCostNgn: number;
  dailyEstimatedGrossProfitNgn: number;
}

interface AdminInventoryPanelProps {
  adminToken?: string;
  tenantToken?: string;
  lockedTenantId?: string;
  onStatusMsg: (msg: string | null) => void;
}

export default function AdminInventoryPanel({
  adminToken = '',
  tenantToken = '',
  lockedTenantId,
  onStatusMsg,
}: AdminInventoryPanelProps) {
  const [tenantId, setTenantId] = useState(lockedTenantId || 'bethelmind_internal');
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [suppliers, setSuppliers] = useState<InventorySupplier[]>([]);
  const [movements, setMovements] = useState<StockMovementRecord[]>([]);
  const [lowStockAlerts, setLowStockAlerts] = useState<InventoryItem[]>([]);
  const [summary, setSummary] = useState<InventorySnapshotSummary | null>(null);
  const [loading, setLoading] = useState(false);

  // Add / Update SKU state
  const [sku, setSku] = useState('');
  const [itemName, setItemName] = useState('');
  const [unit, setUnit] = useState('carton');
  const [costPriceNgn, setCostPriceNgn] = useState('');
  const [sellingPriceNgn, setSellingPriceNgn] = useState('');
  const [stockQty, setStockQty] = useState('');
  const [reorderLevel, setReorderLevel] = useState('5');
  const [supplierId, setSupplierId] = useState('');

  // Add Supplier state
  const [supName, setSupName] = useState('');
  const [supPhone, setSupPhone] = useState('');
  const [supCategory, setSupCategory] = useState('');

  // Stock Movement state
  const [movItemId, setMovItemId] = useState('');
  const [movType, setMovType] = useState<StockMovementType>('sale');
  const [movQty, setMovQty] = useState('1');
  const [movRef, setMovRef] = useState('');

  const authHeaders = (): Record<string, string> => ({
    'Content-Type': 'application/json',
    ...(adminToken ? { Authorization: `Bearer ${adminToken}` } : {}),
    ...(tenantToken ? { 'x-tenant-token': tenantToken } : {}),
  });

  const loadInventory = async () => {
    setLoading(true);
    try {
      const headers: Record<string, string> = {
        ...(adminToken ? { Authorization: `Bearer ${adminToken}` } : {}),
        ...(tenantToken ? { 'x-tenant-token': tenantToken } : {}),
      };
      const effectiveTenantId = lockedTenantId || tenantId;
      const res = await fetch(
        `/api/commerce/inventory?tenantId=${encodeURIComponent(effectiveTenantId)}`,
        { headers }
      );
      const data = await res.json();
      if (data?.success) {
        setItems(data.items || []);
        setSuppliers(data.suppliers || []);
        setMovements(data.movements || []);
        setLowStockAlerts(data.lowStockAlerts || []);
        setSummary(data.summary || null);
        if (!movItemId && Array.isArray(data.items) && data.items.length > 0) {
          setMovItemId(data.items[0].id);
        }
      } else if (data?.error) {
        onStatusMsg(`Inventory error: ${data.error}`);
      }
    } catch (err: any) {
      onStatusMsg(err?.message || 'Failed to load inventory');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInventory();
  }, [adminToken, tenantToken, lockedTenantId, tenantId]);

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    onStatusMsg(null);
    const res = await fetch('/api/commerce/inventory', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
        tenantId,
        sku,
        name: itemName,
        unit,
        costPriceNgn: Number(costPriceNgn) || 0,
        sellingPriceNgn: Number(sellingPriceNgn) || 0,
        stockQty: Number(stockQty) || 0,
        reorderLevel: Number(reorderLevel) || 5,
        supplierId: supplierId || undefined,
      }),
    });
    const data = await res.json();
    if (data?.success) {
      onStatusMsg(`Saved SKU ${data.item.sku} — ${data.item.name}`);
      setSku('');
      setItemName('');
      setCostPriceNgn('');
      setSellingPriceNgn('');
      setStockQty('');
      loadInventory();
    } else {
      onStatusMsg(`Error: ${data?.error || 'Failed to save SKU'}`);
    }
  };

  const handleAddSupplier = async (e: React.FormEvent) => {
    e.preventDefault();
    onStatusMsg(null);
    const res = await fetch('/api/commerce/inventory', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
        action: 'add_supplier',
        tenantId,
        name: supName,
        phone: supPhone,
        category: supCategory || undefined,
      }),
    });
    const data = await res.json();
    if (data?.success) {
      onStatusMsg(`Added supplier ${data.supplier.name}`);
      setSupName('');
      setSupPhone('');
      setSupCategory('');
      loadInventory();
    } else {
      onStatusMsg(`Error: ${data?.error || 'Failed to add supplier'}`);
    }
  };

  const handleRecordMovement = async (e: React.FormEvent) => {
    e.preventDefault();
    onStatusMsg(null);
    const res = await fetch('/api/commerce/inventory', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
        action: 'record_movement',
        tenantId,
        itemId: movItemId,
        movementType: movType,
        quantity: Number(movQty) || 1,
        reference: movRef || undefined,
      }),
    });
    const data = await res.json();
    if (data?.success) {
      onStatusMsg(`Recorded ${movType} movement (${movQty} units)`);
      setMovRef('');
      loadInventory();
    } else {
      onStatusMsg(`Error: ${data?.error || 'Failed to record movement'}`);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header & Tenant Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Boxes className="w-5 h-5 text-[#d4af37]" />
            <span>Product B — Operations, Stock &amp; Gross Profit Control</span>
          </h2>
          <p className="text-xs text-slate-400">
            Track SKU stock levels, supplier records, movements, low-stock alerts, and daily gross profit.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          {!lockedTenantId && (
            <input
              value={tenantId}
              onChange={(e) => setTenantId(e.target.value)}
              placeholder="Tenant ID"
              className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white w-44"
            />
          )}
          <button
            type="button"
            onClick={loadInventory}
            disabled={loading}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 font-semibold inline-flex items-center gap-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Reload</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      {summary && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-slate-400">Active SKUs / Low Stock</div>
            <div className="text-xl font-black text-white">
              {summary.totalSkus} /{' '}
              <span className={summary.lowStockCount > 0 ? 'text-amber-400' : 'text-emerald-400'}>
                {summary.lowStockCount}
              </span>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-slate-400">Stock Value (Cost / Retail)</div>
            <div className="text-sm font-black text-white mt-1">
              ₦{summary.totalStockValueCostNgn.toLocaleString()} / ₦
              {summary.totalStockRetailNgn.toLocaleString()}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-slate-400">Today&apos;s Sales Revenue</div>
            <div className="text-xl font-black text-emerald-400">
              ₦{summary.dailySalesRevenueNgn.toLocaleString()}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-slate-400">Today&apos;s Est. Gross Profit</div>
            <div className="text-xl font-black text-[#d4af37]">
              ₦{summary.dailyEstimatedGrossProfitNgn.toLocaleString()}
            </div>
          </div>
        </div>
      )}

      {/* Low Stock Alert Banner */}
      {lowStockAlerts.length > 0 && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-1.5">
          <div className="font-bold text-amber-300 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" />
            <span>Low-Stock Alerts ({lowStockAlerts.length} SKUs at or below reorder level)</span>
          </div>
          <div className="text-slate-200 flex flex-wrap gap-3">
            {lowStockAlerts.map((item) => (
              <span key={item.id} className="px-2 py-1 rounded bg-slate-950/80 border border-amber-500/20">
                {item.name} ({item.sku}): <strong>{item.stockQty}</strong> {item.unit} left
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Forms: Add SKU, Record Movement, Add Supplier */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
        <form
          onSubmit={handleSaveItem}
          className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3"
        >
          <div className="font-bold text-white flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-[#d4af37]" />
            <span>Add / Update Product SKU</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <input
              required
              placeholder="SKU Code (e.g. RICE-50KG)"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
            />
            <input
              required
              placeholder="Product Name *"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
            />
            <input
              placeholder="Unit (carton, bag, litre)"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
            />
            <select
              value={supplierId}
              onChange={(e) => setSupplierId(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
            >
              <option value="">No Supplier Linked</option>
              {suppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
            <input
              type="number"
              min={0}
              required
              placeholder="Cost Price (₦)"
              value={costPriceNgn}
              onChange={(e) => setCostPriceNgn(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
            />
            <input
              type="number"
              min={0}
              required
              placeholder="Selling Price (₦)"
              value={sellingPriceNgn}
              onChange={(e) => setSellingPriceNgn(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
            />
            <input
              type="number"
              min={0}
              placeholder="Opening Stock Qty"
              value={stockQty}
              onChange={(e) => setStockQty(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
            />
            <input
              type="number"
              min={0}
              placeholder="Reorder Level"
              value={reorderLevel}
              onChange={(e) => setReorderLevel(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-[#d4af37] text-slate-950 font-bold"
          >
            Save Product SKU
          </button>
        </form>

        <div className="space-y-4">
          <form
            onSubmit={handleRecordMovement}
            className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3"
          >
            <div className="font-bold text-white flex items-center gap-1.5">
              <ArrowUpDown className="w-4 h-4 text-emerald-400" />
              <span>Record Stock Movement (Sale / Purchase / Adjustment)</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <select
                required
                value={movItemId}
                onChange={(e) => setMovItemId(e.target.value)}
                className="col-span-2 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
              >
                <option value="">Select SKU...</option>
                {items.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.sku}) — {item.stockQty} {item.unit}
                  </option>
                ))}
              </select>
              <select
                value={movType}
                onChange={(e) => setMovType(e.target.value as StockMovementType)}
                className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
              >
                <option value="sale">Sale (- stock)</option>
                <option value="purchase">Purchase (+ stock)</option>
                <option value="adjustment">Adjustment</option>
                <option value="transfer">Branch Transfer (- stock)</option>
              </select>
              <input
                type="number"
                required
                min={1}
                placeholder="Quantity"
                value={movQty}
                onChange={(e) => setMovQty(e.target.value)}
                className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
              />
              <input
                placeholder="Reference / Invoice # (optional)"
                value={movRef}
                onChange={(e) => setMovRef(e.target.value)}
                className="col-span-2 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
              />
            </div>
            <button
              type="submit"
              disabled={!movItemId}
              className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold disabled:opacity-50"
            >
              Record Stock Movement
            </button>
          </form>

          <form
            onSubmit={handleAddSupplier}
            className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2.5"
          >
            <div className="font-bold text-white flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-sky-400" />
              <span>Add Supplier ({suppliers.length})</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input
                required
                placeholder="Supplier Name *"
                value={supName}
                onChange={(e) => setSupName(e.target.value)}
                className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
              />
              <input
                required
                placeholder="Phone *"
                value={supPhone}
                onChange={(e) => setSupPhone(e.target.value)}
                className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
              />
              <input
                placeholder="Category"
                value={supCategory}
                onChange={(e) => setSupCategory(e.target.value)}
                className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold"
            >
              Save Supplier
            </button>
          </form>
        </div>
      </div>

      {/* Inventory SKUs List */}
      <section className="space-y-3">
        <h3 className="text-base font-bold text-white">Stock Catalogue ({items.length})</h3>
        {items.length === 0 ? (
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-400">
            No SKUs recorded for tenant &ldquo;{tenantId}&rdquo; yet.
          </div>
        ) : (
          <div className="space-y-2">
            {items.map((item) => {
              const unitMargin = item.sellingPriceNgn - item.costPriceNgn;
              return (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-bold text-white">
                      {item.name} <span className="text-[#d4af37]">({item.sku})</span>
                    </div>
                    <div className="text-slate-400">
                      Cost: ₦{item.costPriceNgn.toLocaleString()} &bull; Sell: ₦
                      {item.sellingPriceNgn.toLocaleString()} &bull; Unit Margin:{' '}
                      <strong className="text-emerald-400">₦{unitMargin.toLocaleString()}</strong>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`px-2.5 py-1 rounded-lg font-bold ${
                        item.stockQty <= item.reorderLevel
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'bg-emerald-500/15 text-emerald-300'
                      }`}
                    >
                      {item.stockQty} {item.unit} (Reorder ≤ {item.reorderLevel})
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Recent Stock Movements */}
      {movements.length > 0 && (
        <section className="space-y-3">
          <h3 className="text-base font-bold text-white">Recent Stock Movements ({movements.length})</h3>
          <div className="space-y-1.5 text-xs">
            {movements.slice(0, 20).map((m) => (
              <div
                key={m.id}
                className="p-3 rounded-lg bg-slate-900/70 border border-slate-800 flex items-center justify-between gap-2"
              >
                <div>
                  <span className="font-bold text-white">{m.itemName}</span> &bull;{' '}
                  <span className="uppercase text-[#d4af37] font-semibold">{m.movementType}</span>{' '}
                  ({m.quantityDelta > 0 ? `+${m.quantityDelta}` : m.quantityDelta})
                  {m.reference ? ` • Ref: ${m.reference}` : ''}
                </div>
                <div className="text-slate-500">{new Date(m.createdAt).toLocaleString()}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
