import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { getSupabaseClient } from '@/lib/supabaseClient';

export type StockMovementType = 'purchase' | 'sale' | 'adjustment' | 'transfer';

export interface InventoryBranch {
  id: string;
  tenantId: string;
  name: string;
  location: string;
  active: boolean;
}

export interface InventorySupplier {
  id: string;
  tenantId: string;
  name: string;
  phone: string;
  email?: string;
  category?: string;
}

export interface InventoryItem {
  id: string;
  tenantId: string;
  branchId: string;
  sku: string;
  name: string;
  unit: string;
  costPriceNgn: number;
  sellingPriceNgn: number;
  stockQty: number;
  reorderLevel: number;
  supplierId?: string;
  active: boolean;
  updatedAt: string;
}

export interface StockMovementRecord {
  id: string;
  tenantId: string;
  itemId: string;
  itemName: string;
  branchId: string;
  movementType: StockMovementType;
  quantityDelta: number;
  unitCostNgn: number;
  unitPriceNgn: number;
  reference?: string;
  performedBy?: string;
  createdAt: string;
}

interface InventoryStore {
  branches: InventoryBranch[];
  suppliers: InventorySupplier[];
  items: InventoryItem[];
  movements: StockMovementRecord[];
}

const LOCAL_INVENTORY_PATH = path.join(process.cwd(), 'local_db', 'commerce_inventory.json');
const TMP_INVENTORY_PATH = path.join('/tmp', 'commerce_inventory.json');

function readStore(): InventoryStore {
  for (const filePath of [TMP_INVENTORY_PATH, LOCAL_INVENTORY_PATH]) {
    try {
      if (fs.existsSync(filePath)) {
        const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        return {
          branches: Array.isArray(parsed.branches) ? parsed.branches : [],
          suppliers: Array.isArray(parsed.suppliers) ? parsed.suppliers : [],
          items: Array.isArray(parsed.items) ? parsed.items : [],
          movements: Array.isArray(parsed.movements) ? parsed.movements : [],
        };
      }
    } catch {}
  }
  return { branches: [], suppliers: [], items: [], movements: [] };
}

function writeStore(store: InventoryStore): void {
  const payload = JSON.stringify(store, null, 2);
  for (const filePath of [LOCAL_INVENTORY_PATH, TMP_INVENTORY_PATH]) {
    try {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(filePath, payload, 'utf8');
      return;
    } catch {}
  }
}

export async function getTenantInventorySnapshot(tenantId: string) {
  let branches: InventoryBranch[] = [];
  let suppliers: InventorySupplier[] = [];
  let items: InventoryItem[] = [];
  let movements: StockMovementRecord[] = [];
  let loadedFromCloud = false;

  try {
    const supabase = getSupabaseClient();
    const [bRes, sRes, iRes, mRes] = await Promise.all([
      supabase.from('branches').select('*').eq('tenant_id', tenantId),
      supabase.from('suppliers').select('*').eq('tenant_id', tenantId),
      supabase.from('inventory_items').select('*').eq('tenant_id', tenantId).eq('active', true),
      supabase
        .from('stock_movements')
        .select('*')
        .eq('tenant_id', tenantId)
        .order('created_at', { ascending: false })
        .limit(200),
    ]);

    if (!iRes.error && Array.isArray(iRes.data) && iRes.data.length > 0) {
      loadedFromCloud = true;
      branches = (bRes.data || []).map((b: any) => ({
        id: b.id,
        tenantId: b.tenant_id,
        name: b.name,
        location: b.location || '',
        active: b.active !== false,
      }));
      suppliers = (sRes.data || []).map((s: any) => ({
        id: s.id,
        tenantId: s.tenant_id,
        name: s.name,
        phone: s.phone || '',
        email: s.email || undefined,
        category: s.category || undefined,
      }));
      items = iRes.data.map((i: any) => ({
        id: i.id,
        tenantId: i.tenant_id,
        branchId: i.branch_id || 'main',
        sku: i.sku,
        name: i.name,
        unit: i.unit || 'unit',
        costPriceNgn: Number(i.cost_price_ngn || 0),
        sellingPriceNgn: Number(i.selling_price_ngn || 0),
        stockQty: Number(i.stock_qty || 0),
        reorderLevel: Number(i.reorder_level ?? 5),
        supplierId: i.supplier_id || undefined,
        active: i.active !== false,
        updatedAt: i.updated_at,
      }));
      const itemMap = new Map(items.map((it) => [it.id, it.name]));
      movements = (mRes.data || []).map((m: any) => ({
        id: m.id,
        tenantId: m.tenant_id,
        itemId: m.item_id,
        itemName: itemMap.get(m.item_id) || m.item_id,
        branchId: m.branch_id || 'main',
        movementType: m.movement_type,
        quantityDelta: Number(m.quantity_delta || 0),
        unitCostNgn: Number(m.unit_cost_ngn || 0),
        unitPriceNgn: Number(m.unit_price_ngn || 0),
        reference: m.reference || undefined,
        performedBy: m.performed_by || undefined,
        createdAt: m.created_at,
      }));
    }
  } catch {}

  if (!loadedFromCloud) {
    const store = readStore();
    branches = store.branches.filter((b) => b.tenantId === tenantId);
    suppliers = store.suppliers.filter((s) => s.tenantId === tenantId);
    items = store.items.filter((i) => i.tenantId === tenantId && i.active);
    movements = store.movements.filter((m) => m.tenantId === tenantId).slice(0, 200);
  }

  const lowStockAlerts = items.filter((i) => i.stockQty <= i.reorderLevel);
  const totalStockValueCostNgn = items.reduce((sum, i) => sum + i.stockQty * i.costPriceNgn, 0);
  const totalStockRetailNgn = items.reduce((sum, i) => sum + i.stockQty * i.sellingPriceNgn, 0);

  const todayPrefix = new Date().toISOString().slice(0, 10);
  const todaySales = movements.filter(
    (m) => m.movementType === 'sale' && m.createdAt.startsWith(todayPrefix)
  );
  const dailySalesRevenueNgn = todaySales.reduce(
    (sum, m) => sum + Math.abs(m.quantityDelta) * m.unitPriceNgn,
    0
  );
  const dailySalesCostNgn = todaySales.reduce(
    (sum, m) => sum + Math.abs(m.quantityDelta) * m.unitCostNgn,
    0
  );

  return {
    tenantId,
    branches,
    suppliers,
    items,
    movements,
    lowStockAlerts,
    summary: {
      totalSkus: items.length,
      lowStockCount: lowStockAlerts.length,
      totalStockValueCostNgn,
      totalStockRetailNgn,
      dailySalesRevenueNgn,
      dailyEstimatedGrossProfitNgn: dailySalesRevenueNgn - dailySalesCostNgn,
    },
  };
}

export async function upsertInventoryItem(input: {
  tenantId: string;
  id?: string;
  branchId?: string;
  sku: string;
  name: string;
  unit: string;
  costPriceNgn: number;
  sellingPriceNgn: number;
  stockQty?: number;
  reorderLevel?: number;
  supplierId?: string;
}): Promise<InventoryItem> {
  const store = readStore();
  const now = new Date().toISOString();
  const existingIdx = input.id
    ? store.items.findIndex((i) => i.id === input.id && i.tenantId === input.tenantId)
    : -1;

  let saved: InventoryItem;
  if (existingIdx >= 0) {
    saved = {
      ...store.items[existingIdx],
      branchId: input.branchId || store.items[existingIdx].branchId,
      sku: input.sku.trim(),
      name: input.name.trim(),
      unit: input.unit.trim() || 'unit',
      costPriceNgn: Math.max(0, Math.round(input.costPriceNgn)),
      sellingPriceNgn: Math.max(0, Math.round(input.sellingPriceNgn)),
      reorderLevel: Math.max(0, Math.floor(input.reorderLevel ?? store.items[existingIdx].reorderLevel)),
      supplierId: input.supplierId,
      updatedAt: now,
    };
    store.items[existingIdx] = saved;
  } else {
    saved = {
      id: input.id || crypto.randomUUID(),
      tenantId: input.tenantId,
      branchId: input.branchId || 'main',
      sku: input.sku.trim(),
      name: input.name.trim(),
      unit: input.unit.trim() || 'unit',
      costPriceNgn: Math.max(0, Math.round(input.costPriceNgn)),
      sellingPriceNgn: Math.max(0, Math.round(input.sellingPriceNgn)),
      stockQty: Math.max(0, Math.floor(input.stockQty || 0)),
      reorderLevel: Math.max(0, Math.floor(input.reorderLevel ?? 5)),
      supplierId: input.supplierId,
      active: true,
      updatedAt: now,
    };
    store.items.unshift(saved);
  }
  writeStore(store);

  try {
    const supabase = getSupabaseClient();
    await (supabase.from('inventory_items') as any).upsert({
      id: saved.id,
      tenant_id: saved.tenantId,
      branch_id: saved.branchId,
      sku: saved.sku,
      name: saved.name,
      unit: saved.unit,
      cost_price_ngn: saved.costPriceNgn,
      selling_price_ngn: saved.sellingPriceNgn,
      stock_qty: saved.stockQty,
      reorder_level: saved.reorderLevel,
      supplier_id: saved.supplierId || null,
      active: saved.active,
      updated_at: saved.updatedAt,
    });
  } catch {}

  return saved;
}

export async function recordStockMovement(input: {
  tenantId: string;
  itemId: string;
  movementType: StockMovementType;
  quantity: number;
  unitCostNgn?: number;
  unitPriceNgn?: number;
  reference?: string;
  performedBy?: string;
}) {
  const snapshot = await getTenantInventorySnapshot(input.tenantId);
  const item = snapshot.items.find((i) => i.id === input.itemId);
  if (!item) {
    throw new Error('Inventory item not found for this tenant.');
  }

  const absQty = Math.max(1, Math.floor(Math.abs(input.quantity)));
  const delta =
    input.movementType === 'sale' || input.movementType === 'transfer'
      ? -absQty
      : input.movementType === 'purchase'
      ? absQty
      : Math.trunc(input.quantity);

  if (item.stockQty + delta < 0) {
    throw new Error(`Insufficient stock for ${item.name} (Available: ${item.stockQty} ${item.unit}).`);
  }

  item.stockQty += delta;
  if (input.movementType === 'purchase' && input.unitCostNgn !== undefined) {
    item.costPriceNgn = Math.max(0, Math.round(input.unitCostNgn));
  }
  item.updatedAt = new Date().toISOString();

  const movement: StockMovementRecord = {
    id: crypto.randomUUID(),
    tenantId: input.tenantId,
    itemId: item.id,
    itemName: item.name,
    branchId: item.branchId,
    movementType: input.movementType,
    quantityDelta: delta,
    unitCostNgn: Math.max(0, Math.round(input.unitCostNgn ?? item.costPriceNgn)),
    unitPriceNgn: Math.max(0, Math.round(input.unitPriceNgn ?? item.sellingPriceNgn)),
    reference: input.reference?.trim(),
    performedBy: input.performedBy?.trim(),
    createdAt: new Date().toISOString(),
  };

  try {
    const supabase = getSupabaseClient();
    await (supabase.from('inventory_items') as any)
      .update({
        stock_qty: item.stockQty,
        cost_price_ngn: item.costPriceNgn,
        updated_at: item.updatedAt,
      })
      .eq('id', item.id);
    await (supabase.from('stock_movements') as any).insert({
      id: movement.id,
      tenant_id: movement.tenantId,
      item_id: movement.itemId,
      branch_id: movement.branchId,
      movement_type: movement.movementType,
      quantity_delta: movement.quantityDelta,
      unit_cost_ngn: movement.unitCostNgn,
      unit_price_ngn: movement.unitPriceNgn,
      reference: movement.reference || null,
      performed_by: movement.performedBy || null,
      created_at: movement.createdAt,
    });
  } catch {}

  const store = readStore();
  const localIdx = store.items.findIndex((i) => i.id === item.id);
  if (localIdx !== -1) store.items[localIdx] = item;
  else store.items.unshift(item);
  store.movements.unshift(movement);
  if (store.movements.length > 2000) store.movements = store.movements.slice(0, 2000);
  writeStore(store);

  return {
    item,
    movement,
    lowStockTriggered: item.stockQty <= item.reorderLevel,
  };
}

export async function addTenantSupplier(input: {
  tenantId: string;
  name: string;
  phone: string;
  email?: string;
  category?: string;
}): Promise<InventorySupplier> {
  const supplier: InventorySupplier = {
    id: crypto.randomUUID(),
    tenantId: input.tenantId,
    name: input.name.trim(),
    phone: input.phone.trim(),
    email: input.email?.trim(),
    category: input.category?.trim(),
  };

  try {
    const supabase = getSupabaseClient();
    await (supabase.from('suppliers') as any).insert({
      id: supplier.id,
      tenant_id: supplier.tenantId,
      name: supplier.name,
      phone: supplier.phone,
      email: supplier.email || null,
      category: supplier.category || null,
    });
  } catch {}

  const store = readStore();
  store.suppliers.unshift(supplier);
  writeStore(store);
  return supplier;
}
