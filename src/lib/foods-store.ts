import fs from 'fs';
import path from 'path';
import {
  CateringEnquiry,
  DeliveryZoneConfig,
  FoodOrder,
  FoodProduct,
  FoodsAuditEntry,
  FoodsSettings,
  FoodsStoreData,
  ProteinOption,
} from './foods-types';
import {
  DEFAULT_LITRE_INCREMENTS,
  STRICT_MIN_LITRES_PER_PRODUCT,
} from './foods-pricing';

const BUNDLED_STORE_PATH = path.join(process.cwd(), 'local_db', 'foods_store.json');
const RUNTIME_STORE_PATH = process.env.VERCEL
  ? path.join('/tmp', 'foods_store.json')
  : BUNDLED_STORE_PATH;

export const DEFAULT_PRODUCTS: FoodProduct[] = [
  // ── CATEGORY A: NIGERIAN SOUPS (MINIMUM 3 LITRES PER SOUP TYPE) ──────────
  {
    id: 'egusi-soup',
    name: 'Egusi Soup',
    category: 'soup',
    description:
      'Rich melon seed soup slow-simmered with fresh ugwu greens, palm oil, crayfish, and traditional spices.',
    image: '/foods/egusi-soup.jpg',
    unitType: 'litre',
    pricePerUnit: 20000,
    minQuantity: 3,
    litreIncrements: DEFAULT_LITRE_INCREMENTS,
    enabled: true,
    supportsProteins: true,
    standardProteinDesc: 'Assorted Beef, Ponmo & Dry Fish',
    premiumProteinDesc: 'Extra Beef, Goat Meat, Stockfish, Dry Fish & Ponmo',
    premiumProteinPrice: 4000,
    costBreakdown: { ingredientCost: 8500, proteinCost: 4200, packagingCost: 600, prepCost: 1200 },
  },
  {
    id: 'ogbono-soup',
    name: 'Ogbono Soup',
    category: 'soup',
    description:
      'Authentic silky Ogbono draw soup seasoned with traditional spices, leafy greens, and rich stock.',
    image: '/foods/ogbono-soup.jpg',
    unitType: 'litre',
    pricePerUnit: 20000,
    minQuantity: 3,
    litreIncrements: DEFAULT_LITRE_INCREMENTS,
    enabled: true,
    supportsProteins: true,
    standardProteinDesc: 'Assorted Beef, Ponmo & Stockfish',
    premiumProteinDesc: 'Extra Beef, Goat Meat, Dry Fish & Ponmo',
    premiumProteinPrice: 4000,
    costBreakdown: { ingredientCost: 8400, proteinCost: 4200, packagingCost: 600, prepCost: 1200 },
  },
  {
    id: 'afang-soup',
    name: 'Afang Soup',
    category: 'soup',
    description:
      'Hearty Efik-Ibibio delicacy packed with finely shredded okazi leaves, waterleaf, and rich palm oil.',
    image: '/foods/afang-soup.jpg',
    unitType: 'litre',
    pricePerUnit: 23000,
    minQuantity: 3,
    litreIncrements: DEFAULT_LITRE_INCREMENTS,
    enabled: true,
    supportsProteins: true,
    standardProteinDesc: 'Assorted Beef, Periwinkle & Stockfish',
    premiumProteinDesc: 'Extra Beef, Goat Meat, Periwinkle, Stockfish & Dry Fish',
    premiumProteinPrice: 4500,
    costBreakdown: { ingredientCost: 9800, proteinCost: 4800, packagingCost: 600, prepCost: 1400 },
  },
  {
    id: 'edikangikong-soup',
    name: 'Edikangikong Soup',
    category: 'soup',
    description:
      'Nutrient-rich vegetable soup made with fresh ugwu, waterleaf, dry fish, and tender assorted meats.',
    image: '/foods/edikangikong-soup.jpg',
    unitType: 'litre',
    pricePerUnit: 23000,
    minQuantity: 3,
    litreIncrements: DEFAULT_LITRE_INCREMENTS,
    enabled: true,
    supportsProteins: true,
    standardProteinDesc: 'Assorted Beef, Dry Fish & Ponmo',
    premiumProteinDesc: 'Extra Beef, Goat Meat, Stockfish & Dry Fish',
    premiumProteinPrice: 4500,
    costBreakdown: { ingredientCost: 9800, proteinCost: 4800, packagingCost: 600, prepCost: 1400 },
  },
  {
    id: 'efo-riro',
    name: 'Efo Riro',
    category: 'soup',
    description:
      'Rich Yorùbá spinach vegetable stew cooked in blended bell peppers, locust beans, palm oil, and assorted meats.',
    image: '/foods/efo-riro.jpg',
    unitType: 'litre',
    pricePerUnit: 21000,
    minQuantity: 3,
    litreIncrements: DEFAULT_LITRE_INCREMENTS,
    enabled: true,
    supportsProteins: true,
    standardProteinDesc: 'Assorted Beef, Ponmo & Smoked Fish',
    premiumProteinDesc: 'Extra Beef, Goat Meat, Stockfish & Smoked Fish',
    premiumProteinPrice: 4000,
    costBreakdown: { ingredientCost: 8900, proteinCost: 4400, packagingCost: 600, prepCost: 1300 },
  },

  // ── CATEGORY B: RICE AND FAMILY FOOD (MINIMUM 3 LITRES PER RICE TYPE) ─────
  {
    id: 'jollof-rice-chicken',
    name: 'Nigerian Jollof Rice',
    category: 'rice',
    description:
      'Signature smoky party-style Nigerian Jollof rice cooked in rich tomato-pepper base, packed in hygienic food-grade bowls.',
    image: '/foods/jollof-rice.jpg',
    unitType: 'litre',
    pricePerUnit: 12000,
    minQuantity: 3,
    litreIncrements: DEFAULT_LITRE_INCREMENTS,
    enabled: true,
    supportsProteins: true,
    standardProteinDesc: 'Seasoned Chicken Portions',
    premiumProteinDesc: 'Extra Spiced Chicken & Peppered Beef',
    premiumProteinPrice: 3500,
    costBreakdown: { ingredientCost: 5200, proteinCost: 2200, packagingCost: 500, prepCost: 1000 },
  },
  {
    id: 'fried-rice-chicken',
    name: 'Fried Rice',
    category: 'rice',
    description:
      'Fragrant Nigerian fried rice tossed with fresh mixed vegetables, sweet corn, diced liver, and seasoned stock.',
    image: '/foods/fried-rice.jpg',
    unitType: 'litre',
    pricePerUnit: 14000,
    minQuantity: 3,
    litreIncrements: DEFAULT_LITRE_INCREMENTS,
    enabled: true,
    supportsProteins: true,
    standardProteinDesc: 'Seasoned Chicken & Mixed Veggies',
    premiumProteinDesc: 'Extra Chicken, Diced Liver & King Prawns',
    premiumProteinPrice: 3500,
    costBreakdown: { ingredientCost: 6200, proteinCost: 2400, packagingCost: 500, prepCost: 1100 },
  },

  // ── FAMILY PACKAGES (EACH INCLUDED LITRE ITEM INDEPENDENTLY >= 3L) ────────
  {
    id: 'family-egusi-jollof',
    name: 'Family Package: 3L Egusi + 3L Jollof',
    category: 'bundle',
    description:
      'Simple bulk family combo combining 3 Litres Egusi Soup and 3 Litres Nigerian Jollof Rice.',
    image: '/foods/hero-feast.jpg',
    unitType: 'pack',
    pricePerUnit: 96000,
    minQuantity: 1,
    enabled: true,
    supportsProteins: true,
    standardProteinDesc: 'Standard Proteins Included on Both Dishes',
    premiumProteinDesc: 'Premium Protein Upgrade on Both 3L Egusi & 3L Jollof',
    premiumProteinPrice: 22500,
    bundleComponents: [
      { productId: 'egusi-soup', productName: 'Egusi Soup', litres: 3 },
      { productId: 'jollof-rice-chicken', productName: 'Nigerian Jollof Rice', litres: 3 },
    ],
    packageContents: ['3 Litres Fresh Egusi Soup', '3 Litres Nigerian Jollof Rice'],
    costBreakdown: { ingredientCost: 41100, proteinCost: 19200, packagingCost: 3300, prepCost: 6600 },
  },
  {
    id: 'family-afang-fried',
    name: 'Family Package: 3L Afang + 3L Fried Rice',
    category: 'bundle',
    description:
      'Generous bulk family combo combining 3 Litres Afang Soup and 3 Litres Nigerian Fried Rice.',
    image: '/foods/kitchen-prep.jpg',
    unitType: 'pack',
    pricePerUnit: 111000,
    minQuantity: 1,
    enabled: true,
    supportsProteins: true,
    standardProteinDesc: 'Standard Proteins Included on Both Dishes',
    premiumProteinDesc: 'Premium Protein Upgrade on Both 3L Afang & 3L Fried Rice',
    premiumProteinPrice: 24000,
    bundleComponents: [
      { productId: 'afang-soup', productName: 'Afang Soup', litres: 3 },
      { productId: 'fried-rice-chicken', productName: 'Fried Rice', litres: 3 },
    ],
    packageContents: ['3 Litres Fresh Afang Soup', '3 Litres Nigerian Fried Rice'],
    costBreakdown: { ingredientCost: 48000, proteinCost: 21600, packagingCost: 3300, prepCost: 7500 },
  },
  {
    id: 'family-egusi-afang',
    name: 'Family Package: 3L Egusi + 3L Afang',
    category: 'bundle',
    description:
      'Dual-soup bulk family combo combining 3 Litres Egusi Soup and 3 Litres Afang Soup.',
    image: '/foods/egusi-soup.jpg',
    unitType: 'pack',
    pricePerUnit: 129000,
    minQuantity: 1,
    enabled: true,
    supportsProteins: true,
    standardProteinDesc: 'Standard Proteins Included on Both Soups',
    premiumProteinDesc: 'Premium Protein Upgrade on Both 3L Egusi & 3L Afang',
    premiumProteinPrice: 25500,
    bundleComponents: [
      { productId: 'egusi-soup', productName: 'Egusi Soup', litres: 3 },
      { productId: 'afang-soup', productName: 'Afang Soup', litres: 3 },
    ],
    packageContents: ['3 Litres Fresh Egusi Soup', '3 Litres Fresh Afang Soup'],
    costBreakdown: { ingredientCost: 54900, proteinCost: 27000, packagingCost: 3600, prepCost: 7800 },
  },
];

export const DEFAULT_PROTEINS: ProteinOption[] = [
  { id: 'standard', name: 'Standard Protein (Included)', price: 0, enabled: true },
  { id: 'premium', name: 'Premium Protein Upgrade (Per Litre)', price: 4000, enabled: true },
];

export const DEFAULT_DELIVERY_ZONES: DeliveryZoneConfig[] = [
  {
    id: 'pickup',
    name: 'Self-Pickup (Ishasi, Denro-Ishasi Kitchen)',
    feeNgn: 0,
    isFreePromo: true,
    estimatedWindow: 'Ready at selected time',
    enabled: true,
  },
  {
    id: 'ishasi-akute',
    name: 'Ishasi / Denro-Ishasi / Akute / Alagbole',
    feeNgn: 1500,
    estimatedWindow: '45–90 mins after dispatch',
    enabled: true,
  },
  {
    id: 'berger-ikeja',
    name: 'Ojodu Berger / Omole / Ikeja / Ogba / Magodo',
    feeNgn: 2500,
    estimatedWindow: '1–2 hours after dispatch',
    enabled: true,
  },
  {
    id: 'mainland-central',
    name: 'Surulere / Yaba / Gbagada / Maryland / Festac',
    feeNgn: 3500,
    estimatedWindow: '2–3 hours after dispatch',
    enabled: true,
  },
  {
    id: 'island',
    name: 'Victoria Island / Ikoyi / Lekki / Ajah',
    feeNgn: 5000,
    estimatedWindow: '2.5–4 hours after dispatch',
    enabled: true,
  },
  {
    id: 'outside-coverage',
    name: 'Other Ogun / Lagos Locations (Confirm Fee on WhatsApp)',
    feeNgn: null,
    requiresConfirmation: true,
    estimatedWindow: 'Confirmed on WhatsApp',
    enabled: true,
  },
];

export const DEFAULT_SETTINGS: FoodsSettings = {
  businessName: 'Bethelmind Foods & Catering Services',
  tagline: 'Fresh Nigerian Soups & Family Meals, Prepared for Your Home.',
  location: 'Ishasi, Denro-Ishasi Road, Ogun State (Serving Lagos & Ogun)',
  primaryWhatsapp: '09026138101',
  secondaryWhatsapp: '08132370283',
  facebookHandle: 'bethelmindfoods',
  deliveryLeadTimeHours: 24,
  deliveryAvailability:
    'Freshly prepared to order — Same-day or next-day dispatch across Ishasi, Akute, Berger, Ikeja, Lagos Mainland & Island.',
  deliveryFee: 1500,
  deliveryConfirmationNote: 'Delivery charge is shown separately by location before you submit.',
  minimumOrderValueNgn: 0,
  minimumSoupLitres: STRICT_MIN_LITRES_PER_PRODUCT,
  deliveryZones: DEFAULT_DELIVERY_ZONES,
  tracking: {
    gtmContainerId: process.env.NEXT_PUBLIC_FOODS_GTM_ID || '',
    ga4MeasurementId: process.env.NEXT_PUBLIC_FOODS_GA4_ID || '',
    googleAdsId: process.env.NEXT_PUBLIC_FOODS_ADS_ID || 'AW-18553825002',
    googleAdsConversionLabel: process.env.NEXT_PUBLIC_FOODS_ADS_LABEL || '',
    metaPixelId: process.env.NEXT_PUBLIC_FOODS_META_PIXEL_ID || '',
  },
  testimonials: [],
};

function ensureDirExists(filePath: string) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

export function normalizeProductPolicy(p: FoodProduct): FoodProduct {
  const enforcedMin =
    p.unitType === 'litre'
      ? Math.max(STRICT_MIN_LITRES_PER_PRODUCT, Number(p.minQuantity) || 3)
      : Math.max(1, Number(p.minQuantity) || 1);

  const increments =
    p.unitType === 'litre'
      ? (Array.isArray(p.litreIncrements) && p.litreIncrements.length > 0
          ? p.litreIncrements.filter((n) => Number(n) >= enforcedMin)
          : DEFAULT_LITRE_INCREMENTS)
      : undefined;

  return {
    ...p,
    minQuantity: enforcedMin,
    litreIncrements: increments && increments.length > 0 ? increments : p.unitType === 'litre' ? DEFAULT_LITRE_INCREMENTS : undefined,
  };
}

export function readFoodsStore(): FoodsStoreData {
  try {
    let sourcePath: string | null = null;
    if (fs.existsSync(RUNTIME_STORE_PATH)) {
      sourcePath = RUNTIME_STORE_PATH;
    } else if (fs.existsSync(BUNDLED_STORE_PATH)) {
      sourcePath = BUNDLED_STORE_PATH;
    }

    if (sourcePath) {
      const raw = fs.readFileSync(sourcePath, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<FoodsStoreData>;
      const existingProducts = Array.isArray(parsed.products) ? parsed.products : [];

      // Upgrade legacy catalog (e.g. old 1L/2.5L/small-chops retail catalog) to 3L-minimum bulk catalog
      const hasEfo = existingProducts.some((p) => p.id === 'efo-riro');
      const hasNewBundle = existingProducts.some((p) => p.id === 'family-egusi-afang');
      const needsBulkStreamlineUpgrade =
        existingProducts.length === 0 || !hasEfo || !hasNewBundle;

      const rawProducts: FoodProduct[] = needsBulkStreamlineUpgrade
        ? DEFAULT_PRODUCTS
        : existingProducts;

      const products: FoodProduct[] = rawProducts.map(normalizeProductPolicy);

      const existingProteins = Array.isArray(parsed.proteins) ? parsed.proteins : [];
      const proteins: ProteinOption[] =
        existingProteins.length === 2 && existingProteins.some((pr) => pr.id === 'standard')
          ? existingProteins
          : DEFAULT_PROTEINS;

      const parsedSettings = (parsed.settings || {}) as Partial<FoodsSettings>;
      const settings: FoodsSettings = {
        ...DEFAULT_SETTINGS,
        ...parsedSettings,
        tagline: DEFAULT_SETTINGS.tagline,
        minimumOrderValueNgn: 0,
        minimumSoupLitres: STRICT_MIN_LITRES_PER_PRODUCT,
        deliveryZones:
          Array.isArray(parsedSettings.deliveryZones) && parsedSettings.deliveryZones.length > 0
            ? parsedSettings.deliveryZones
            : DEFAULT_DELIVERY_ZONES,
        tracking: {
          ...DEFAULT_SETTINGS.tracking,
          ...(parsedSettings.tracking || {}),
        },
        testimonials: Array.isArray(parsedSettings.testimonials)
          ? parsedSettings.testimonials
          : [],
      };

      const orders = Array.isArray(parsed.orders) ? parsed.orders : [];
      const cateringEnquiries = Array.isArray(parsed.cateringEnquiries)
        ? parsed.cateringEnquiries
        : [];
      const auditLog = Array.isArray(parsed.auditLog) ? parsed.auditLog : [];

      return { products, proteins, settings, orders, cateringEnquiries, auditLog };
    }
  } catch {
    // Fall back to defaults cleanly
  }

  return {
    products: DEFAULT_PRODUCTS,
    proteins: DEFAULT_PROTEINS,
    settings: DEFAULT_SETTINGS,
    orders: [],
    cateringEnquiries: [],
    auditLog: [],
  };
}

export function writeFoodsStore(data: FoodsStoreData): void {
  ensureDirExists(RUNTIME_STORE_PATH);
  fs.writeFileSync(RUNTIME_STORE_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

export function appendFoodOrder(order: FoodOrder): void {
  const store = readFoodsStore();
  store.orders.unshift(order);
  writeFoodsStore(store);
}

export function appendCateringEnquiry(enquiry: CateringEnquiry): void {
  const store = readFoodsStore();
  const list = store.cateringEnquiries || [];
  list.unshift(enquiry);
  store.cateringEnquiries = list;
  writeFoodsStore(store);
}

export function appendFoodsAuditEntries(
  entries: Array<Omit<FoodsAuditEntry, 'id' | 'timestamp'>>
): void {
  if (entries.length === 0) return;
  const store = readFoodsStore();
  const existing = store.auditLog || [];
  const stamped: FoodsAuditEntry[] = entries.map((e, idx) => ({
    ...e,
    id: `AUD-${Date.now()}-${idx}-${Math.floor(100 + Math.random() * 900)}`,
    timestamp: new Date().toISOString(),
  }));
  store.auditLog = [...stamped, ...existing].slice(0, 250);
  writeFoodsStore(store);
}

/** Public storefront payload — strictly strips internal costBreakdown */
export function sanitizeFoodsStoreForPublic(store: FoodsStoreData) {
  return {
    products: store.products.map((p) => {
      const { costBreakdown: _internal, ...publicProduct } = p;
      return publicProduct;
    }),
    proteins: store.proteins,
    settings: store.settings,
  };
}
