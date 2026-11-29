import { NextRequest, NextResponse } from 'next/server';
import { getFoodsAdminSession } from '@/lib/foods-auth';
import {
  buildWhatsAppOrderMessage,
  calculateOrderTotals,
  normalizeNigerianWhatsapp,
} from '@/lib/foods-pricing';
import {
  appendFoodOrder,
  appendFoodsAuditEntries,
  readFoodsStore,
  writeFoodsStore,
} from '@/lib/foods-store';
import { FoodOrder, ORDER_STATUSES, OrderStatus } from '@/lib/foods-types';

export async function GET() {
  const session = await getFoodsAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const store = readFoodsStore();
  return NextResponse.json({ orders: store.orders, role: session.role });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const customerName = String(body.customerName || '').trim();
    const customerPhone = String(body.customerPhone || '').trim();
    const deliveryAddress = String(body.deliveryAddress || '').trim();
    const deliveryDate = String(body.deliveryDate || '').trim();
    const deliveryTime = String(body.deliveryTime || '').trim();
    const additionalInstructions = String(body.additionalInstructions || '').trim();
    const deliveryZoneId = String(body.deliveryZoneId || '').trim();
    const selections = Array.isArray(body.selections) ? body.selections : [];

    if (!customerName || customerName.length < 2) {
      return NextResponse.json({ error: 'Please enter your full name.' }, { status: 400 });
    }
    const phoneDigits = customerPhone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      return NextResponse.json(
        { error: 'Please enter a valid WhatsApp or phone number.' },
        { status: 400 }
      );
    }
    if (!deliveryAddress || deliveryAddress.length < 5) {
      return NextResponse.json(
        { error: 'Please enter your full delivery address.' },
        { status: 400 }
      );
    }
    if (!deliveryDate || !deliveryTime) {
      return NextResponse.json(
        { error: 'Please select your preferred delivery date and time.' },
        { status: 400 }
      );
    }
    if (selections.length === 0) {
      return NextResponse.json(
        { error: 'Please select at least one food item (minimum 3 litres per food type).' },
        { status: 400 }
      );
    }

    const store = readFoodsStore();

    const zones = store.settings.deliveryZones || [];
    const matchedZone = zones.find((z) => z.id === deliveryZoneId && z.enabled);

    let resolvedDeliveryFee: number | null = store.settings.deliveryFee;
    let deliveryConfirmed = resolvedDeliveryFee !== null;
    const deliveryZoneName = matchedZone?.name || 'Custom / Unlisted Location';

    if (matchedZone) {
      if (matchedZone.isFreePromo) {
        resolvedDeliveryFee = 0;
        deliveryConfirmed = true;
      } else if (matchedZone.requiresConfirmation || matchedZone.feeNgn === null) {
        resolvedDeliveryFee = null;
        deliveryConfirmed = false;
      } else {
        resolvedDeliveryFee = matchedZone.feeNgn;
        deliveryConfirmed = true;
      }
    } else if (deliveryZoneId === 'outside-coverage') {
      resolvedDeliveryFee = null;
      deliveryConfirmed = false;
    }

    // Strict per-product 3-litre minimum validation (NEVER combine across products)
    const calculated = calculateOrderTotals(
      selections,
      store.products,
      store.proteins,
      resolvedDeliveryFee
    );

    if (calculated.items.length === 0) {
      return NextResponse.json(
        { error: 'No valid enabled food items were selected.' },
        { status: 400 }
      );
    }

    if (!calculated.isOrderEligible) {
      return NextResponse.json(
        {
          error: calculated.minimumOrderMessage,
          validationErrors: calculated.validationErrors,
          code: 'MINIMUM_ORDER_NOT_MET',
        },
        { status: 400 }
      );
    }

    // Duplicate-order protection (30-second window for same phone + same item count)
    const nowMs = Date.now();
    const recentDup = store.orders.find((o) => {
      const samePhone = o.customerPhone.replace(/\D/g, '') === phoneDigits;
      const ageMs = nowMs - new Date(o.createdAt).getTime();
      return samePhone && ageMs >= 0 && ageMs < 30_000 && o.items.length === selections.length;
    });
    if (recentDup) {
      const whatsappMessage = buildWhatsAppOrderMessage({
        orderId: recentDup.id,
        customerName: recentDup.customerName,
        customerPhone: recentDup.customerPhone,
        deliveryAddress: recentDup.deliveryAddress,
        deliveryZoneName: recentDup.deliveryZoneName,
        deliveryDate: recentDup.deliveryDate,
        deliveryTime: recentDup.deliveryTime,
        additionalInstructions: recentDup.additionalInstructions,
        calculated: {
          items: recentDup.items,
          subtotal: recentDup.subtotal,
          deliveryFee: recentDup.deliveryFee,
          totalPayable: recentDup.totalPayable,
          hasUnpricedItems: recentDup.hasUnpricedItems,
          totalLitres: 0,
          isOrderEligible: true,
          validationErrors: [],
          minimumOrderMessage: '',
          estimatedCostNgn: recentDup.estimatedCostNgn || 0,
          estimatedProfitNgn: recentDup.estimatedProfitNgn || 0,
        },
        attribution: recentDup.attribution,
      });
      const primaryIntl = normalizeNigerianWhatsapp(store.settings.primaryWhatsapp);
      const secondaryIntl = normalizeNigerianWhatsapp(store.settings.secondaryWhatsapp);
      const encodedMsg = encodeURIComponent(whatsappMessage);
      return NextResponse.json({
        ok: true,
        deduplicated: true,
        order: recentDup,
        whatsappUrl: `https://wa.me/${primaryIntl}?text=${encodedMsg}`,
        secondaryWhatsappUrl: `https://wa.me/${secondaryIntl}?text=${encodedMsg}`,
        whatsappMessage,
      });
    }

    const now = new Date();
    const dateStamp = now.toISOString().slice(0, 10).replace(/-/g, '');
    const rand = Math.floor(1000 + Math.random() * 9000);
    const orderId = `BMF-${dateStamp}-${rand}`;

    const order: FoodOrder = {
      id: orderId,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
      status: deliveryConfirmed ? 'Awaiting Payment' : 'Pending',
      paymentVerified: false,
      customerName,
      customerPhone,
      deliveryAddress,
      deliveryZoneId: matchedZone?.id || deliveryZoneId || undefined,
      deliveryZoneName,
      deliveryConfirmed,
      deliveryDate,
      deliveryTime,
      additionalInstructions,
      items: calculated.items,
      subtotal: calculated.subtotal,
      deliveryFee: calculated.deliveryFee,
      totalPayable: calculated.totalPayable,
      hasUnpricedItems: calculated.hasUnpricedItems,
      estimatedCostNgn: calculated.estimatedCostNgn,
      estimatedProfitNgn: calculated.estimatedProfitNgn,
      attribution: body.attribution || {},
      whatsappOpened: true,
    };

    appendFoodOrder(order);

    const whatsappMessage = buildWhatsAppOrderMessage({
      orderId,
      customerName,
      customerPhone,
      deliveryAddress,
      deliveryZoneName,
      deliveryDate,
      deliveryTime,
      additionalInstructions,
      calculated,
      attribution: body.attribution,
    });

    const primaryIntl = normalizeNigerianWhatsapp(store.settings.primaryWhatsapp);
    const secondaryIntl = normalizeNigerianWhatsapp(store.settings.secondaryWhatsapp);
    const encodedMsg = encodeURIComponent(whatsappMessage);

    return NextResponse.json({
      ok: true,
      order,
      whatsappUrl: `https://wa.me/${primaryIntl}?text=${encodedMsg}`,
      secondaryWhatsappUrl: `https://wa.me/${secondaryIntl}?text=${encodedMsg}`,
      whatsappMessage,
    });
  } catch {
    return NextResponse.json({ error: 'Invalid order submission' }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  const session = await getFoodsAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      orderId?: string;
      status?: OrderStatus;
      paymentVerified?: boolean;
      depositPaidNgn?: number;
      totalPaidNgn?: number;
      paymentMethod?: string;
      paymentReference?: string;
      actualIngredientCostNgn?: number;
      actualProductionCostNgn?: number;
      deliveryFee?: number | null;
      deliveryConfirmed?: boolean;
      adminNotes?: string;
    };

    if (!body.orderId) {
      return NextResponse.json({ error: 'orderId is required' }, { status: 400 });
    }

    const isFinancialUpdate =
      typeof body.paymentVerified === 'boolean' ||
      typeof body.depositPaidNgn === 'number' ||
      typeof body.totalPaidNgn === 'number' ||
      typeof body.actualIngredientCostNgn === 'number' ||
      typeof body.actualProductionCostNgn === 'number' ||
      body.deliveryFee !== undefined;

    if (session.role === 'kitchen' && isFinancialUpdate) {
      return NextResponse.json(
        { error: 'Kitchen staff cannot modify payments or cost figures.' },
        { status: 403 }
      );
    }

    const store = readFoodsStore();
    const index = store.orders.findIndex((o) => o.id === body.orderId);
    if (index === -1) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    const current = store.orders[index];
    const auditEntries: Array<{
      actorRole?: Exclude<typeof session.role, null>;
      action: 'order_status_change' | 'payment_verified' | 'cost_recorded';
      entityName: string;
      previousValue: string;
      newValue: string;
    }> = [];

    const nextStatus =
      body.status && ORDER_STATUSES.includes(body.status) ? body.status : current.status;

    const depositPaidNgn =
      typeof body.depositPaidNgn === 'number' && !Number.isNaN(body.depositPaidNgn)
        ? Math.max(0, body.depositPaidNgn)
        : current.depositPaidNgn;

    const totalPaidNgn =
      typeof body.totalPaidNgn === 'number' && !Number.isNaN(body.totalPaidNgn)
        ? Math.max(0, body.totalPaidNgn)
        : current.totalPaidNgn;

    const paymentVerified =
      typeof body.paymentVerified === 'boolean'
        ? body.paymentVerified
        : current.paymentVerified;

    let resolvedStatus = nextStatus;
    if (paymentVerified && current.status === 'Awaiting Payment' && !body.status) {
      resolvedStatus = 'Paid';
    } else if (
      typeof body.depositPaidNgn === 'number' &&
      body.depositPaidNgn > 0 &&
      !paymentVerified &&
      !body.status &&
      (current.status === 'Pending' || current.status === 'Awaiting Payment')
    ) {
      resolvedStatus = 'Deposit Paid';
    }

    const nextDeliveryFee =
      body.deliveryFee === null
        ? null
        : typeof body.deliveryFee === 'number' && !Number.isNaN(body.deliveryFee)
        ? Math.max(0, body.deliveryFee)
        : current.deliveryFee;

    const nextTotalPayable =
      current.subtotal !== null && nextDeliveryFee !== null
        ? current.subtotal + nextDeliveryFee
        : current.subtotal;

    const actualIngredientCostNgn =
      typeof body.actualIngredientCostNgn === 'number' && !Number.isNaN(body.actualIngredientCostNgn)
        ? Math.max(0, body.actualIngredientCostNgn)
        : current.actualIngredientCostNgn;

    const actualProductionCostNgn =
      typeof body.actualProductionCostNgn === 'number' && !Number.isNaN(body.actualProductionCostNgn)
        ? Math.max(0, body.actualProductionCostNgn)
        : current.actualProductionCostNgn;

    const totalActualCost =
      (actualIngredientCostNgn ?? 0) + (actualProductionCostNgn ?? 0);
    const hasActualCost =
      actualIngredientCostNgn !== undefined || actualProductionCostNgn !== undefined;

    const revenueBase = current.subtotal ?? current.totalPayable ?? 0;
    const actualContributionNgn = hasActualCost
      ? Math.round(revenueBase - totalActualCost)
      : current.actualContributionNgn;

    if (resolvedStatus !== current.status) {
      auditEntries.push({
        actorRole: session.role || 'owner',
        action: 'order_status_change',
        entityName: current.id,
        previousValue: current.status,
        newValue: resolvedStatus,
      });
    }
    if (paymentVerified !== current.paymentVerified) {
      auditEntries.push({
        actorRole: session.role || 'owner',
        action: 'payment_verified',
        entityName: current.id,
        previousValue: String(current.paymentVerified),
        newValue: String(paymentVerified),
      });
    }
    if (hasActualCost && actualContributionNgn !== current.actualContributionNgn) {
      auditEntries.push({
        actorRole: session.role || 'owner',
        action: 'cost_recorded',
        entityName: current.id,
        previousValue: `₦${current.actualContributionNgn ?? 0}`,
        newValue: `Contribution ₦${actualContributionNgn ?? 0}`,
      });
    }

    store.orders[index] = {
      ...current,
      status: resolvedStatus,
      paymentVerified,
      depositPaidNgn,
      totalPaidNgn,
      paymentMethod: body.paymentMethod !== undefined ? body.paymentMethod : current.paymentMethod,
      paymentReference:
        body.paymentReference !== undefined ? body.paymentReference : current.paymentReference,
      actualIngredientCostNgn,
      actualProductionCostNgn,
      actualContributionNgn,
      deliveryFee: nextDeliveryFee,
      deliveryConfirmed:
        typeof body.deliveryConfirmed === 'boolean'
          ? body.deliveryConfirmed
          : nextDeliveryFee !== null,
      totalPayable: nextTotalPayable,
      adminNotes: body.adminNotes !== undefined ? body.adminNotes : current.adminNotes,
      updatedAt: new Date().toISOString(),
    };

    writeFoodsStore(store);
    if (auditEntries.length > 0) {
      appendFoodsAuditEntries(auditEntries);
    }
    return NextResponse.json({ ok: true, order: store.orders[index] });
  } catch {
    return NextResponse.json({ error: 'Failed to update order' }, { status: 400 });
  }
}
