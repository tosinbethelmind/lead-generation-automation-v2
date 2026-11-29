export type FoodCategory = 'soup' | 'rice' | 'bundle';

export type FoodUnitType = 'litre' | 'pack';

export type FoodsAdminRole = 'owner' | 'manager' | 'kitchen';

export type ProteinTier = 'standard' | 'premium';

export type OrderStatus =
  | 'Pending'
  | 'Awaiting Payment'
  | 'Deposit Paid'
  | 'Paid'
  | 'Preparing'
  | 'Ready'
  | 'Dispatched'
  | 'Delivered'
  | 'Cancelled'
  | 'New Order'
  | 'Awaiting Confirmation'
  | 'Confirmed'
  | 'Ready for Delivery';

export const ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Awaiting Payment',
  'Deposit Paid',
  'Paid',
  'Preparing',
  'Ready',
  'Dispatched',
  'Delivered',
  'Cancelled',
];

export interface ProductCostBreakdown {
  ingredientCost: number;
  proteinCost: number;
  packagingCost: number;
  prepCost: number;
}

export interface BundleComponent {
  productId: string;
  productName: string;
  litres: number;
}

export interface FoodProduct {
  id: string;
  name: string;
  category: FoodCategory;
  description: string;
  image: string;
  unitType: FoodUnitType;
  pricePerUnit: number | null;
  promoPrice?: number | null;
  /** Enforced minimum litres (at least 3 for all litre-based products) */
  minQuantity: number;
  /** Available litre increments, e.g. [3, 4, 5, 6, 7, 8, 9, 10] */
  litreIncrements?: number[];
  /** Standard vs Premium protein configuration */
  supportsProteins: boolean;
  standardProteinDesc?: string;
  premiumProteinDesc?: string;
  premiumProteinPrice?: number;
  /** For family packages: each component must independently meet >= 3L */
  bundleComponents?: BundleComponent[];
  packageContents?: string[];
  enabled: boolean;
  /** Internal only — stripped before sending to public storefront */
  costBreakdown?: ProductCostBreakdown;
}

export interface ProteinOption {
  id: string;
  name: string;
  price: number | null;
  enabled: boolean;
}

export interface DeliveryZoneConfig {
  id: string;
  name: string;
  feeNgn: number | null;
  isFreePromo?: boolean;
  requiresConfirmation?: boolean;
  estimatedWindow?: string;
  enabled: boolean;
}

export interface TrackingConfig {
  gtmContainerId: string;
  ga4MeasurementId: string;
  googleAdsId: string;
  googleAdsConversionLabel: string;
  metaPixelId?: string;
}

export interface GenuineTestimonial {
  id: string;
  customerName: string;
  location: string;
  quote: string;
  date: string;
  photoUrl?: string;
  permissionGranted?: boolean;
  verifiedOrderId?: string;
}

export interface CateringEnquiry {
  id: string;
  createdAt: string;
  status: 'New' | 'Quoted' | 'Confirmed' | 'Completed' | 'Cancelled';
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
  adminNotes?: string;
}

export interface FoodsSettings {
  businessName: string;
  tagline: string;
  location: string;
  primaryWhatsapp: string;
  secondaryWhatsapp: string;
  facebookHandle: string;
  deliveryLeadTimeHours: number;
  deliveryAvailability: string;
  deliveryFee: number | null;
  deliveryConfirmationNote: string;
  minimumOrderValueNgn: number;
  minimumSoupLitres: number;
  deliveryZones: DeliveryZoneConfig[];
  tracking: TrackingConfig;
  testimonials: GenuineTestimonial[];
}

export interface OrderItemInput {
  productId: string;
  productName: string;
  category: FoodCategory;
  unitType: FoodUnitType;
  quantity: number;
  proteinTier: ProteinTier;
  proteinSummary: string;
  proteinUpgradeNgn: number;
  unitPrice: number | null;
  lineTotal: number | null;
  /** Legacy compatibility */
  proteins: Array<{
    id: string;
    name: string;
    price: number | null;
  }>;
}

export interface AttributionData {
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  landingUrl?: string;
}

export interface FoodOrder {
  id: string;
  createdAt: string;
  updatedAt: string;
  status: OrderStatus;
  paymentVerified: boolean;
  depositPaidNgn?: number;
  totalPaidNgn?: number;
  paymentMethod?: string;
  paymentReference?: string;
  actualIngredientCostNgn?: number;
  actualProductionCostNgn?: number;
  actualContributionNgn?: number;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  deliveryZoneId?: string;
  deliveryZoneName?: string;
  deliveryConfirmed: boolean;
  deliveryDate: string;
  deliveryTime: string;
  additionalInstructions: string;
  items: OrderItemInput[];
  subtotal: number | null;
  deliveryFee: number | null;
  totalPayable: number | null;
  hasUnpricedItems: boolean;
  estimatedCostNgn?: number;
  estimatedProfitNgn?: number;
  attribution?: AttributionData;
  whatsappOpened: boolean;
  adminNotes?: string;
}

export interface FoodsAuditEntry {
  id: string;
  timestamp: string;
  actorRole?: FoodsAdminRole;
  action:
    | 'product_price_change'
    | 'protein_price_change'
    | 'delivery_zone_change'
    | 'order_status_change'
    | 'payment_verified'
    | 'cost_recorded'
    | 'catering_status_change';
  entityName: string;
  previousValue: string;
  newValue: string;
}

export interface FoodsStoreData {
  products: FoodProduct[];
  proteins: ProteinOption[];
  settings: FoodsSettings;
  orders: FoodOrder[];
  cateringEnquiries?: CateringEnquiry[];
  auditLog?: FoodsAuditEntry[];
}
