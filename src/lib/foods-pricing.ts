import {
  AttributionData,
  FoodProduct,
  FoodUnitType,
  OrderItemInput,
  ProteinOption,
  ProteinTier,
} from './foods-types';

export const STRICT_MIN_LITRES_PER_PRODUCT = 3;
export const DEFAULT_LITRE_INCREMENTS = [3, 4, 5, 6, 7, 8, 9, 10];
export const MINIMUM_ORDER_POLICY_MESSAGE =
  'Minimum order is 3 litres per food type. You can order multiple varieties, provided each variety meets the minimum.';

export function formatNaira(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return 'Price confirmed on WhatsApp';
  }
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
}

export function normalizeNigerianWhatsapp(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('234') && digits.length >= 13) {
    return digits;
  }
  if (digits.startsWith('0') && digits.length === 11) {
    return `234${digits.slice(1)}`;
  }
  if (digits.length === 10) {
    return `234${digits}`;
  }
  return digits || '2349026138101';
}

export function formatUnitLabel(unitType: FoodUnitType, quantity: number): string {
  if (unitType === 'litre') {
    return quantity === 1 ? '1 Litre' : `${quantity} Litres`;
  }
  return quantity === 1 ? '1 Package' : `${quantity} Packages`;
}

export function getEffectiveUnitPrice(product: FoodProduct): number | null {
  if (
    product.promoPrice !== null &&
    product.promoPrice !== undefined &&
    !Number.isNaN(product.promoPrice) &&
    product.promoPrice >= 0
  ) {
    return product.promoPrice;
  }
  return product.pricePerUnit;
}

export function getEnforcedMinQuantity(product: FoodProduct): number {
  if (product.unitType === 'litre') {
    return Math.max(STRICT_MIN_LITRES_PER_PRODUCT, Number(product.minQuantity) || 3);
  }
  return Math.max(1, Number(product.minQuantity) || 1);
}

export interface CartSelection {
  productId: string;
  quantity: number;
  proteinTier?: ProteinTier;
  proteinIds?: string[];
}

export interface CalculatedOrder {
  items: OrderItemInput[];
  subtotal: number | null;
  deliveryFee: number | null;
  totalPayable: number | null;
  hasUnpricedItems: boolean;
  totalLitres: number;
  isOrderEligible: boolean;
  validationErrors: string[];
  minimumOrderMessage: string;
  estimatedCostNgn: number;
  estimatedProfitNgn: number;
}

export function validateProductSelection(
  product: FoodProduct,
  rawQuantity: number
): { valid: boolean; error?: string; normalizedQuantity: number } {
  const qty = Number(rawQuantity);
  if (!Number.isFinite(qty) || !Number.isInteger(qty) || qty <= 0) {
    return {
      valid: false,
      error: `${product.name}: Quantity must be a whole number.`,
      normalizedQuantity: getEnforcedMinQuantity(product),
    };
  }

  if (product.unitType === 'litre') {
    const minLitres = getEnforcedMinQuantity(product);
    if (qty < minLitres) {
      return {
        valid: false,
        error: `${product.name}: Minimum order is ${minLitres} litres per food type (you selected ${qty}L).`,
        normalizedQuantity: qty,
      };
    }
  }

  if (product.category === 'bundle' && Array.isArray(product.bundleComponents)) {
    for (const comp of product.bundleComponents) {
      if ((Number(comp.litres) || 0) < STRICT_MIN_LITRES_PER_PRODUCT) {
        return {
          valid: false,
          error: `${product.name}: Included item "${comp.productName}" is ${comp.litres}L, which violates the ${STRICT_MIN_LITRES_PER_PRODUCT}L per-product minimum.`,
          normalizedQuantity: qty,
        };
      }
    }
  }

  return { valid: true, normalizedQuantity: qty };
}

export function calculateOrderTotals(
  selections: CartSelection[],
  products: FoodProduct[],
  proteins: ProteinOption[],
  deliveryFee: number | null
): CalculatedOrder {
  const items: OrderItemInput[] = [];
  const validationErrors: string[] = [];
  let runningSubtotal = 0;
  let runningCost = 0;
  let totalLitres = 0;
  let hasUnpricedItems = false;

  for (const sel of selections) {
    const product = products.find((p) => p.id === sel.productId && p.enabled);
    if (!product) {
      validationErrors.push(`Selected item "${sel.productId}" is unavailable.`);
      continue;
    }

    const check = validateProductSelection(product, sel.quantity);
    if (!check.valid && check.error) {
      validationErrors.push(check.error);
    }

    const quantity = check.normalizedQuantity;
    const unitPrice = getEffectiveUnitPrice(product);
    const proteinTier: ProteinTier =
      product.supportsProteins && sel.proteinTier === 'premium' ? 'premium' : 'standard';

    const proteinUpgradePerUnit =
      proteinTier === 'premium' && product.supportsProteins
        ? Math.max(0, Number(product.premiumProteinPrice) || 0)
        : 0;

    const proteinSummary =
      proteinTier === 'premium'
        ? `Premium Protein (${product.premiumProteinDesc || 'Extra assorted proteins'})`
        : `Standard Protein (${product.standardProteinDesc || 'Standard kitchen inclusion'})`;

    if (product.unitType === 'litre') {
      totalLitres += quantity;
    } else if (Array.isArray(product.bundleComponents)) {
      totalLitres += product.bundleComponents.reduce((s, c) => s + (c.litres || 0), 0) * quantity;
    }

    let lineTotal: number | null = null;
    if (unitPrice === null || unitPrice === undefined) {
      hasUnpricedItems = true;
    } else {
      lineTotal = (unitPrice + proteinUpgradePerUnit) * quantity;
      runningSubtotal += lineTotal;
    }

    if (product.costBreakdown) {
      const cb = product.costBreakdown;
      const baseUnitCost =
        cb.ingredientCost + cb.proteinCost + cb.packagingCost + cb.prepCost;
      runningCost += baseUnitCost * quantity + proteinUpgradePerUnit * 0.65 * quantity;
    } else if (lineTotal !== null) {
      runningCost += lineTotal * 0.62;
    }

    items.push({
      productId: product.id,
      productName: product.name,
      category: product.category,
      unitType: product.unitType,
      quantity,
      proteinTier,
      proteinSummary,
      proteinUpgradeNgn: proteinUpgradePerUnit * quantity,
      unitPrice,
      lineTotal,
      proteins:
        proteinTier === 'premium'
          ? [
              {
                id: 'premium',
                name: proteinSummary,
                price: proteinUpgradePerUnit * quantity,
              },
            ]
          : [],
    });
  }

  const subtotal = items.length > 0 ? Math.round(runningSubtotal) : null;
  const totalPayable =
    subtotal !== null && deliveryFee !== null && deliveryFee !== undefined
      ? subtotal + deliveryFee
      : subtotal;

  const isOrderEligible = items.length > 0 && validationErrors.length === 0;
  const minimumOrderMessage =
    items.length === 0
      ? 'Select at least one food item (minimum 3 litres per food type).'
      : validationErrors.length > 0
      ? `${validationErrors[0]} ${MINIMUM_ORDER_POLICY_MESSAGE}`
      : '';

  const estimatedCostNgn = Math.round(runningCost);
  const estimatedProfitNgn =
    subtotal !== null ? Math.max(0, Math.round(subtotal - runningCost)) : 0;

  return {
    items,
    subtotal,
    deliveryFee: deliveryFee ?? null,
    totalPayable,
    hasUnpricedItems,
    totalLitres,
    isOrderEligible,
    validationErrors,
    minimumOrderMessage,
    estimatedCostNgn,
    estimatedProfitNgn,
  };
}

export function buildWhatsAppOrderMessage(params: {
  orderId: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  deliveryZoneName?: string;
  deliveryDate: string;
  deliveryTime: string;
  additionalInstructions: string;
  calculated: CalculatedOrder;
  attribution?: AttributionData;
}): string {
  const {
    orderId,
    customerName,
    customerPhone,
    deliveryAddress,
    deliveryZoneName,
    deliveryDate,
    deliveryTime,
    additionalInstructions,
    calculated,
  } = params;

  const lines: string[] = [
    `*NEW BULK ORDER — BETHELMIND FOODS & CATERING SERVICES*`,
    `Order Ref: *${orderId}*`,
    `Policy: Minimum 3 litres per food type verified`,
    ``,
    `*CUSTOMER DETAILS*`,
    `• Name: ${customerName}`,
    `• Phone/WhatsApp: ${customerPhone}`,
    `• Delivery Zone: ${deliveryZoneName || 'Confirm Location'}`,
    `• Address: ${deliveryAddress}`,
    `• Preferred Date: ${deliveryDate}`,
    `• Preferred Time: ${deliveryTime}`,
    ``,
    `*ORDER ITEMS*`,
  ];

  calculated.items.forEach((item, index) => {
    const qtyLabel = formatUnitLabel(item.unitType, item.quantity);
    const unitPriceText = item.unitPrice !== null ? formatNaira(item.unitPrice) : 'Confirm price';
    const lineTotalText = item.lineTotal !== null ? formatNaira(item.lineTotal) : 'Confirm price';

    lines.push(`${index + 1}. *${item.productName}* — ${qtyLabel} (${unitPriceText}/${item.unitType})`);
    lines.push(
      `   Protein: ${item.proteinSummary}${
        item.proteinUpgradeNgn > 0 ? ` (+${formatNaira(item.proteinUpgradeNgn)})` : ' (Included)'
      }`
    );
    lines.push(`   Item Total: *${lineTotalText}*`);
  });

  lines.push(``);
  lines.push(`*ORDER SUMMARY*`);
  lines.push(
    `• Food Subtotal: *${
      calculated.subtotal !== null ? formatNaira(calculated.subtotal) : 'Confirm on WhatsApp'
    }*`
  );
  lines.push(
    `• Delivery Charge: *${
      calculated.deliveryFee === 0
        ? '₦0 (Self-Pickup)'
        : calculated.deliveryFee !== null
        ? formatNaira(calculated.deliveryFee)
        : 'To be confirmed on WhatsApp'
    }*`
  );
  lines.push(
    `• Final Amount Payable: *${
      calculated.totalPayable !== null
        ? formatNaira(calculated.totalPayable)
        : 'Confirm on WhatsApp'
    }*`
  );

  if (additionalInstructions) {
    lines.push(``, `*SPECIAL NOTES*`, additionalInstructions);
  }

  lines.push(
    ``,
    `Please confirm kitchen availability and send payment details so we can lock in this delivery slot. Thank you!`
  );

  return lines.join('\n');
}

export function buildCateringWhatsAppMessage(params: {
  enquiryId: string;
  customerName: string;
  customerPhone: string;
  eventType: string;
  eventDate: string;
  guestCount: number;
  location: string;
  preferredDishes: string;
  includeSmallChops: boolean;
  smallChopsNotes?: string;
  budgetRange?: string;
  additionalNotes?: string;
}): string {
  const lines: string[] = [
    `*BULK & EVENT CATERING QUOTE REQUEST — BETHELMIND FOODS*`,
    `Quote Ref: *${params.enquiryId}*`,
    ``,
    `• Name: ${params.customerName}`,
    `• Phone/WhatsApp: ${params.customerPhone}`,
    `• Event Type: ${params.eventType}`,
    `• Event Date: ${params.eventDate}`,
    `• Estimated Guests: ${params.guestCount}`,
    `• Event Location: ${params.location}`,
    `• Preferred Dishes: ${params.preferredDishes}`,
    `• Small Chops Add-On: ${params.includeSmallChops ? `Yes (${params.smallChopsNotes || 'Include quote'})` : 'No'}`,
  ];
  if (params.budgetRange) lines.push(`• Budget Range: ${params.budgetRange}`);
  if (params.additionalNotes) lines.push(`• Notes: ${params.additionalNotes}`);
  lines.push(``, `Please prepare a formal catering quotation for this event. Thank you!`);
  return lines.join('\n');
}
