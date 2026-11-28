'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  ExternalLink,
  Gift,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  Truck,
  Utensils,
} from 'lucide-react';
import {
  FoodCategory,
  FoodProduct,
  FoodsSettings,
  ProteinOption,
} from '@/lib/foods-types';
import {
  calculateOrderTotals,
  CartSelection,
  formatNaira,
  formatUnitLabel,
  getEffectiveUnitPrice,
  getEnabledVariants,
  getStartingPrice,
  normalizeNigerianWhatsapp,
} from '@/lib/foods-pricing';
import { captureAndGetAttribution, trackFoodsEvent } from '@/lib/foods-tracking';
import FoodsGoogleTracking from './FoodsGoogleTracking';

interface Props {
  initialProducts: FoodProduct[];
  initialProteins: ProteinOption[];
  initialSettings: FoodsSettings;
  hideHero?: boolean;
}

interface SubmittedOrderFallback {
  orderId: string;
  whatsappUrl: string;
  secondaryWhatsappUrl: string;
  whatsappMessage: string;
}

interface SavedRepeatOrder {
  savedAt: string;
  selections: CartSelection[];
  customerName?: string;
  customerPhone?: string;
  deliveryAddress?: string;
  selectedZoneId?: string;
}

const LAST_ORDER_STORAGE_KEY = 'bm_foods_last_order_v1';

const CATEGORY_TABS: Array<{ id: 'all' | FoodCategory; label: string }> = [
  { id: 'all', label: 'All Menu' },
  { id: 'soup', label: 'Nigerian Soups (Litres)' },
  { id: 'rice', label: 'Jollof & Rice' },
  { id: 'small_chops', label: 'Small Chops & Catering' },
  { id: 'bundle', label: 'Family & Event Packages' },
];

const FAQ_ITEMS = [
  {
    q: 'Are your soups and rice prepared fresh for each order?',
    a: 'Yes. Every pot of soup, rice, and small chops platter is cooked fresh to order in our hygienic Denro-Ishasi kitchen using quality market ingredients—never reheated leftover stock.',
  },
  {
    q: 'What comes inside each litre of soup vs paid protein upgrades?',
    a: 'Every soup litre already includes its listed base proteins (such as Assorted Beef, Ponmo, Dry Fish, or Stockfish). You can also add optional extra proteins like Goat Meat, Catfish, Croaker, Turkey, or Giant Snail per litre.',
  },
  {
    q: 'How are delivery charges calculated?',
    a: 'Delivery is charged separately based on your Lagos or Ogun zone (Self-Pickup at Ishasi is ₦0; Ishasi/Akute is ₦1,500; Berger/Ikeja is ₦2,500; Mainland is ₦3,500; Island is ₦5,000). You see the exact delivery fee before submitting.',
  },
  {
    q: 'Can I request a custom family bundle or small event catering quote?',
    a: 'Yes! You can add any of our editable packages or tick "Request Custom Package / Event Catering" in the order summary below to specify your guest count, dishes, and budget.',
  },
];

export default function FoodsLandingClient({
  initialProducts,
  initialProteins,
  initialSettings,
  hideHero = false,
}: Props) {
  const products = useMemo(
    () => initialProducts.filter((p) => p.enabled),
    [initialProducts]
  );
  const proteins = useMemo(
    () => initialProteins.filter((p) => p.enabled),
    [initialProteins]
  );
  const settings = initialSettings;

  const [activeCategory, setActiveCategory] = useState<'all' | FoodCategory>('all');
  const [cart, setCart] = useState<CartSelection[]>([]);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [expandedProteins, setExpandedProteins] = useState<Record<string, boolean>>({});
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [lastSavedOrder, setLastSavedOrder] = useState<SavedRepeatOrder | null>(null);

  // Checkout state
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [selectedZoneId, setSelectedZoneId] = useState<string>('ishasi-akute');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('14:00');
  const [additionalInstructions, setAdditionalInstructions] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [isCustomPackage, setIsCustomPackage] = useState(false);
  const [customPackageNotes, setCustomPackageNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrderFallback | null>(null);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const menuRef = useRef<HTMLElement | null>(null);
  const checkoutRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const tomorrow = new Date(Date.now() + 86400_000).toISOString().slice(0, 10);
    queueMicrotask(() => {
      setDeliveryDate((prev) => prev || tomorrow);
      try {
        const raw = localStorage.getItem(LAST_ORDER_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as SavedRepeatOrder;
          if (Array.isArray(parsed.selections) && parsed.selections.length > 0) {
            setLastSavedOrder(parsed);
          }
        }
      } catch {
        // ignore storage errors
      }
    });
  }, []);

  const enabledZones = useMemo(
    () => (settings.deliveryZones || []).filter((z) => z.enabled),
    [settings.deliveryZones]
  );

  const activeZone = useMemo(
    () => enabledZones.find((z) => z.id === selectedZoneId) || enabledZones[0],
    [enabledZones, selectedZoneId]
  );

  const resolvedDeliveryFee: number | null = useMemo(() => {
    if (!activeZone) return settings.deliveryFee;
    if (activeZone.isFreePromo) return 0;
    if (activeZone.requiresConfirmation) return null;
    return activeZone.feeNgn;
  }, [activeZone, settings.deliveryFee]);

  const calculated = useMemo(
    () =>
      calculateOrderTotals(cart, products, proteins, resolvedDeliveryFee, {
        minimumOrderValueNgn: settings.minimumOrderValueNgn,
        minimumSoupLitres: settings.minimumSoupLitres,
      }),
    [cart, products, proteins, resolvedDeliveryFee, settings.minimumOrderValueNgn, settings.minimumSoupLitres]
  );

  const bestSellers = useMemo(
    () => products.filter((p) => p.isBestSeller),
    [products]
  );

  const visibleProducts = useMemo(
    () =>
      activeCategory === 'all'
        ? products
        : products.filter((p) => p.category === activeCategory),
    [products, activeCategory]
  );

  const getProductVariantId = (product: FoodProduct): string | undefined => {
    const variants = getEnabledVariants(product);
    if (variants.length === 0) return undefined;
    return selectedVariants[product.id] || variants[0].id;
  };

  const getCartItem = (productId: string, sizeVariantId?: string) =>
    cart.find(
      (c) =>
        c.productId === productId &&
        (c.sizeVariantId || '') === (sizeVariantId || '')
    );

  const updateCartQuantity = (product: FoodProduct, delta: number, explicitVariantId?: string) => {
    const variantId = explicitVariantId ?? getProductVariantId(product);
    setCart((prev) => {
      const idx = prev.findIndex(
        (c) =>
          c.productId === product.id &&
          (c.sizeVariantId || '') === (variantId || '')
      );
      if (idx === -1) {
        if (delta <= 0) return prev;
        const nextQty = Math.max(product.minQuantity || 1, delta);
        const unitPrice = getEffectiveUnitPrice(product, variantId) || 0;
        trackFoodsEvent(
          'add_to_cart',
          {
            item_id: product.id,
            item_name: product.name,
            value: unitPrice * nextQty,
          },
          { trackingConfig: settings.tracking }
        );
        return [...prev, { productId: product.id, sizeVariantId: variantId, quantity: nextQty, proteinIds: [] }];
      }

      const nextQty = prev[idx].quantity + delta;
      if (nextQty <= 0) {
        return prev.filter((_, i) => i !== idx);
      }
      const copy = [...prev];
      copy[idx] = { ...copy[idx], quantity: nextQty };
      return copy;
    });
  };

  const toggleProteinForItem = (product: FoodProduct, proteinId: string) => {
    const variantId = getProductVariantId(product);
    setCart((prev) => {
      const idx = prev.findIndex(
        (c) =>
          c.productId === product.id &&
          (c.sizeVariantId || '') === (variantId || '')
      );
      if (idx === -1) {
        return [
          ...prev,
          {
            productId: product.id,
            sizeVariantId: variantId,
            quantity: product.minQuantity || 1,
            proteinIds: [proteinId],
          },
        ];
      }
      const existing = prev[idx];
      const hasProtein = existing.proteinIds.includes(proteinId);
      const nextProteins = hasProtein
        ? existing.proteinIds.filter((id) => id !== proteinId)
        : [...existing.proteinIds, proteinId];
      const copy = [...prev];
      copy[idx] = { ...existing, proteinIds: nextProteins };
      return copy;
    });
  };

  const removeCartIndex = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleRepeatLastOrder = () => {
    if (!lastSavedOrder) return;
    setCart(lastSavedOrder.selections);
    if (lastSavedOrder.customerName) setCustomerName(lastSavedOrder.customerName);
    if (lastSavedOrder.customerPhone) setCustomerPhone(lastSavedOrder.customerPhone);
    if (lastSavedOrder.deliveryAddress) setDeliveryAddress(lastSavedOrder.deliveryAddress);
    if (lastSavedOrder.selectedZoneId) setSelectedZoneId(lastSavedOrder.selectedZoneId);
    checkoutRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (cart.length === 0 && !isCustomPackage) {
      setSubmitError('Please select at least one meal or enable Custom Package Request.');
      return;
    }
    if (!calculated.isOrderEligible && !isCustomPackage) {
      setSubmitError(calculated.minimumOrderMessage);
      return;
    }

    setSubmitting(true);
    try {
      const attribution = captureAndGetAttribution();
      trackFoodsEvent(
        'begin_checkout',
        { value: calculated.totalPayable || 0, items_count: calculated.items.length },
        { trackingConfig: settings.tracking }
      );

      const res = await fetch('/api/foods/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerPhone,
          deliveryAddress,
          deliveryZoneId: selectedZoneId,
          deliveryDate,
          deliveryTime,
          additionalInstructions,
          referralCode: referralCode.trim() || undefined,
          isCustomPackage,
          customPackageNotes: customPackageNotes.trim() || undefined,
          selections: cart,
          attribution,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || 'Could not submit your order. Please check your details.');
        return;
      }

      // Save for Repeat-Order convenience
      try {
        const repeatPayload: SavedRepeatOrder = {
          savedAt: new Date().toISOString(),
          selections: cart,
          customerName,
          customerPhone,
          deliveryAddress,
          selectedZoneId,
        };
        localStorage.setItem(LAST_ORDER_STORAGE_KEY, JSON.stringify(repeatPayload));
        setLastSavedOrder(repeatPayload);
      } catch {
        // ignore
      }

      // Fire Lead + WhatsApp click (NEVER fire Purchase on WhatsApp click)
      trackFoodsEvent(
        'generate_lead',
        { value: calculated.totalPayable || 0, order_id: data.order?.id },
        { trackingConfig: settings.tracking }
      );
      trackFoodsEvent(
        'click_whatsapp',
        { source: 'order_submit', order_id: data.order?.id },
        { trackingConfig: settings.tracking }
      );

      setSubmittedOrder({
        orderId: data.order?.id || 'BMF-ORDER',
        whatsappUrl: data.whatsappUrl,
        secondaryWhatsappUrl: data.secondaryWhatsappUrl,
        whatsappMessage: data.whatsappMessage,
      });

      if (data.whatsappUrl) {
        window.open(data.whatsappUrl, '_blank', 'noopener,noreferrer');
      }
    } catch {
      setSubmitError('Network error submitting your order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const primaryWaHref = `https://wa.me/${normalizeNigerianWhatsapp(
    settings.primaryWhatsapp
  )}?text=${encodeURIComponent(
    'Hello Bethelmind Foods & Catering Services, I would like to place an order or ask about your menu.'
  )}`;

  const verifiedTestimonials = useMemo(
    () => (settings.testimonials || []).filter((t) => t.quote && t.customerName),
    [settings.testimonials]
  );

  const totalCartUnits = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#f9faf7] text-slate-900 pb-24 md:pb-12">
      <FoodsGoogleTracking config={settings.tracking} />

      {/* ── TOP HEADER ──────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 bg-[#062315]/95 backdrop-blur border-b border-emerald-800/70 text-white">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center font-extrabold shadow-sm">
              <Utensils className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm sm:text-base leading-tight text-white">
                {settings.businessName}
              </p>
              <p className="text-[11px] text-emerald-200 leading-tight">
                Ishasi, Denro-Ishasi Road • Lagos & Ogun Delivery
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {lastSavedOrder ? (
              <button
                type="button"
                onClick={handleRepeatLastOrder}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-amber-300 text-xs font-semibold transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reorder Last Meal
              </button>
            ) : null}
            <a
              href={primaryWaHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackFoodsEvent('click_whatsapp', { source: 'header' }, { trackingConfig: settings.tracking })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp Desk</span>
              <span className="sm:hidden">Chat</span>
            </a>
            <button
              type="button"
              onClick={() => checkoutRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-bold transition"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Order ({totalCartUnits})</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── HERO SECTION ────────────────────────────────────────────────── */}
      {!hideHero ? (
      <section className="relative bg-[#062315] text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/90 border border-amber-400/40 text-amber-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Freshly Cooked to Order • Hygienic Litre Bowls & Catering</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
              Fresh Nigerian Soups & Delicious Meals, Delivered to Your Door.
            </h1>

            <p className="text-emerald-100 text-base sm:text-lg max-w-2xl leading-relaxed">
              Enjoy freshly prepared Egusi, Afang, Edikangikong, Jollof Rice and more. Perfect for
              your family, visitors and special occasions.
            </p>

            {/* Prominent Starting Prices */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              <div className="rounded-xl bg-emerald-900/80 border border-emerald-700/60 p-3">
                <p className="text-[11px] text-emerald-200 uppercase font-semibold">Fresh Soups</p>
                <p className="text-base font-extrabold text-amber-300">From ₦20,000</p>
                <p className="text-[11px] text-emerald-300">1L • 2.5L • 5L Bowls</p>
              </div>
              <div className="rounded-xl bg-emerald-900/80 border border-emerald-700/60 p-3">
                <p className="text-[11px] text-emerald-200 uppercase font-semibold">Party Rice</p>
                <p className="text-base font-extrabold text-amber-300">From ₦12,000</p>
                <p className="text-[11px] text-emerald-300">Jollof • Fried • Native</p>
              </div>
              <div className="rounded-xl bg-emerald-900/80 border border-emerald-700/60 p-3">
                <p className="text-[11px] text-emerald-200 uppercase font-semibold">Small Chops</p>
                <p className="text-base font-extrabold text-amber-300">From ₦2,500</p>
                <p className="text-[11px] text-emerald-300">Basic to Luxury Packs</p>
              </div>
              <div className="rounded-xl bg-emerald-900/80 border border-emerald-700/60 p-3">
                <p className="text-[11px] text-emerald-200 uppercase font-semibold">Family Packs</p>
                <p className="text-base font-extrabold text-amber-300">From ₦72,000</p>
                <p className="text-[11px] text-emerald-300">Home & Event Combos</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => menuRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-sm sm:text-base shadow-lg transition cursor-pointer"
              >
                ORDER YOUR FOOD NOW
              </button>
              <button
                type="button"
                onClick={() => menuRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 border border-emerald-600 text-white font-bold text-sm sm:text-base transition cursor-pointer"
              >
                VIEW OUR MENU
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-emerald-200 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                Hygienically Packed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-amber-400" />
                Ogun & Lagos Dispatch
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-amber-400" />
                WhatsApp: {settings.primaryWhatsapp} / {settings.secondaryWhatsapp}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border-2 border-amber-400/40 shadow-2xl bg-emerald-950">
              <img
                src="/foods/hero-feast.jpg"
                alt="Freshly prepared Nigerian Egusi Soup, Afang, and Smoky Party Jollof Rice"
                className="w-full h-72 sm:h-88 object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4">
                <p className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                  Ishasi • Denro-Ishasi • Akute • Lagos
                </p>
                <p className="text-sm text-white font-medium mt-0.5">
                  Select your litre size, customize proteins, and confirm directly on WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      ) : null}

      {/* ── BEST SELLERS STRIP ──────────────────────────────────────────── */}
      {bestSellers.length > 0 ? (
        <section className="max-w-6xl mx-auto px-4 pt-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-emerald-950">
                Customer Best Sellers
              </h2>
              <p className="text-sm text-slate-600">
                Most-ordered soups, rice bowls, small chops & family packs
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {bestSellers.map((item) => {
              const startPrice = getStartingPrice(item);
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-emerald-100 p-3 shadow-sm flex flex-col justify-between gap-2.5"
                >
                  <div>
                    <div className="relative rounded-lg overflow-hidden h-28 mb-2.5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-amber-400 text-emerald-950 text-[10px] font-extrabold uppercase">
                        Best Seller
                      </span>
                    </div>
                    <h3 className="font-bold text-sm text-slate-900 leading-snug">{item.name}</h3>
                    <p className="text-xs font-bold text-emerald-700 mt-1">
                      {startPrice !== null ? `From ${formatNaira(startPrice)}` : 'Confirm on WhatsApp'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      updateCartQuantity(item, 1);
                      checkoutRef.current?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full py-2 rounded-lg bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold transition"
                  >
                    + Quick Add
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* ── MAIN MENU & ORDER BUILDER ───────────────────────────────────── */}
      <section ref={menuRef} id="menu" className="max-w-6xl mx-auto px-4 pt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Transparent Launch Menu Pricing
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 mt-1">
              Build Your Fresh Food Order
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Pick a dish, select your litre size or pack, customize extra proteins, and review your
              total before submitting.
            </p>
          </div>
          {lastSavedOrder ? (
            <button
              type="button"
              onClick={handleRepeatLastOrder}
              className="inline-flex items-center gap-1.5 self-start px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-emerald-950 text-xs font-bold border border-amber-300 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Repeat Previous Order
            </button>
          ) : null}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  isActive
                    ? 'bg-emerald-900 text-amber-300 shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-emerald-400'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleProducts.map((product) => {
            const variants = getEnabledVariants(product);
            const activeVariantId = getProductVariantId(product);
            const activeVariant = variants.find((v) => v.id === activeVariantId);
            const currentUnitPrice = getEffectiveUnitPrice(product, activeVariantId);
            const cartEntry = getCartItem(product.id, activeVariantId);
            const showProteins = Boolean(expandedProteins[product.id]);

            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 bg-emerald-950">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-950/90 text-amber-300 text-[11px] font-bold uppercase">
                        {product.category === 'soup'
                          ? 'Fresh Soup'
                          : product.category === 'rice'
                          ? 'Rice Bowl'
                          : product.category === 'small_chops'
                          ? 'Small Chops'
                          : 'Family & Event Pack'}
                      </span>
                      {product.isBestSeller ? (
                        <span className="px-2.5 py-1 rounded-full bg-amber-400 text-emerald-950 text-[11px] font-extrabold uppercase">
                          Popular
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-extrabold text-emerald-950 leading-snug">
                        {product.name}
                      </h3>
                      <div className="text-right shrink-0">
                        <p className="text-base font-extrabold text-emerald-800">
                          {formatNaira(currentUnitPrice)}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {activeVariant ? activeVariant.label : `per ${product.unitType}`}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Tiered Size Variants (1L / 2.5L / 5L) */}
                    {variants.length > 0 ? (
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Select Bowl Size
                        </p>
                        <div className="grid grid-cols-3 gap-1.5">
                          {variants.map((v) => {
                            const selected = v.id === activeVariantId;
                            return (
                              <button
                                key={v.id}
                                type="button"
                                onClick={() =>
                                  setSelectedVariants((prev) => ({ ...prev, [product.id]: v.id }))
                                }
                                className={`p-2 rounded-xl border text-center transition cursor-pointer ${
                                  selected
                                    ? 'bg-emerald-900 border-emerald-900 text-white shadow-sm'
                                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-emerald-400'
                                }`}
                              >
                                <span className="block text-xs font-bold">{v.label}</span>
                                <span
                                  className={`block text-[11px] font-extrabold ${
                                    selected ? 'text-amber-300' : 'text-emerald-700'
                                  }`}
                                >
                                  {formatNaira(v.price)}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ) : null}

                    {/* Package Contents (Editable from Admin) */}
                    {product.packageContents && product.packageContents.length > 0 ? (
                      <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-2.5 space-y-1">
                        <p className="text-[11px] font-bold uppercase text-amber-900">
                          Package Includes:
                        </p>
                        <ul className="space-y-1">
                          {product.packageContents.map((line, i) => (
                            <li
                              key={i}
                              className="text-xs text-slate-700 flex items-start gap-1.5"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {/* Included Proteins vs Paid Upgrades */}
                    {Array.isArray(product.includedProteins) && product.includedProteins.length > 0 ? (
                      <div className="rounded-xl bg-emerald-50/80 border border-emerald-100 p-2.5">
                        <p className="text-[11px] font-bold text-emerald-900">
                          Included at No Extra Cost:
                        </p>
                        <p className="text-xs text-emerald-800 mt-0.5">
                          {product.includedProteins.join(' • ')}
                        </p>
                      </div>
                    ) : null}

                    {/* Paid Protein Upgrades */}
                    {product.supportsProteins && proteins.length > 0 ? (
                      <div className="border-t border-slate-100 pt-2">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedProteins((prev) => ({
                              ...prev,
                              [product.id]: !prev[product.id],
                            }))
                          }
                          className="w-full flex items-center justify-between text-xs font-bold text-emerald-800 hover:text-emerald-950 py-1 cursor-pointer"
                        >
                          <span>
                            Optional Paid Protein Upgrades{' '}
                            {cartEntry && cartEntry.proteinIds.length > 0
                              ? `(${cartEntry.proteinIds.length} selected)`
                              : ''}
                          </span>
                          {showProteins ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>
                        {showProteins ? (
                          <div className="mt-2 grid grid-cols-1 gap-1.5 max-h-44 overflow-y-auto pr-1">
                            {proteins.map((pr) => {
                              const checked = Boolean(cartEntry?.proteinIds.includes(pr.id));
                              return (
                                <label
                                  key={pr.id}
                                  className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer ${
                                    checked
                                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold'
                                      : 'bg-slate-50 border-slate-200 text-slate-700'
                                  }`}
                                >
                                  <span className="flex items-center gap-2">
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => toggleProteinForItem(product, pr.id)}
                                      className="accent-emerald-700"
                                    />
                                    <span>{pr.name}</span>
                                  </span>
                                  <span className="text-emerald-800 font-bold shrink-0">
                                    +{formatNaira(pr.price)}
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Add / Quantity Controls */}
                <div className="px-4 pb-4 pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                  {cartEntry ? (
                    <div className="w-full flex items-center justify-between gap-2 bg-emerald-900 text-white rounded-xl px-3 py-2">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(product, -1, activeVariantId)}
                        className="w-8 h-8 rounded-lg bg-emerald-800 hover:bg-emerald-700 flex items-center justify-center"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-sm font-extrabold">
                        {cartEntry.quantity}x{' '}
                        {activeVariant ? activeVariant.label : product.unitType}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(product, 1, activeVariantId)}
                        className="w-8 h-8 rounded-lg bg-amber-400 text-emerald-950 hover:bg-amber-300 flex items-center justify-center"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(product, 1, activeVariantId)}
                      className="w-full py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-sm font-bold transition cursor-pointer"
                    >
                      Add to Order — {formatNaira(currentUnitPrice)}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── CHECKOUT & LIVE ORDER SUMMARY ───────────────────────────────── */}
      <section ref={checkoutRef} id="checkout" className="max-w-6xl mx-auto px-4 pt-12">
        <div className="bg-white rounded-3xl border border-emerald-200 shadow-lg overflow-hidden">
          <div className="bg-emerald-950 text-white px-6 py-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold">
                Your Order Summary & WhatsApp Checkout
              </h2>
              <p className="text-xs sm:text-sm text-emerald-200">
                Review your dishes, delivery charge, and total before sending to our kitchen on
                WhatsApp.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-400 text-emerald-950 text-xs font-extrabold">
              {totalCartUnits} {totalCartUnits === 1 ? 'Item' : 'Items'} Selected
            </span>
          </div>

          <form onSubmit={handleSubmitOrder} className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Cart & Custom Package */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="font-extrabold text-base text-emerald-950">Selected Items</h3>

              {calculated.items.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 p-5 text-center text-sm text-slate-500">
                  No items selected yet. Choose any soup, rice bowl, small chops, or package above.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {calculated.items.map((item, idx) => (
                    <div
                      key={`${item.productId}-${item.sizeVariantId || 'std'}-${idx}`}
                      className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-0.5 text-xs sm:text-sm">
                        <p className="font-bold text-slate-900">
                          {item.productName} ({item.quantity}x{' '}
                          {item.sizeVariantLabel || formatUnitLabel(item.unitType, 1)})
                        </p>
                        {Array.isArray(item.includedProteins) && item.includedProteins.length > 0 ? (
                          <p className="text-[11px] text-emerald-700">
                            Included: {item.includedProteins.join(', ')}
                          </p>
                        ) : null}
                        {item.proteins.length > 0 ? (
                          <p className="text-[11px] text-slate-600">
                            Upgrades:{' '}
                            {item.proteins
                              .map((p) => `${p.name} (+${formatNaira(p.price)})`)
                              .join(', ')}
                          </p>
                        ) : null}
                        <p className="font-extrabold text-emerald-800 pt-0.5">
                          {formatNaira(item.lineTotal)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeCartIndex(idx)}
                        className="p-1.5 text-slate-400 hover:text-red-600"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Custom Package / Catering Request Toggle */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5 space-y-2">
                <label className="flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-950 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isCustomPackage}
                    onChange={(e) => setIsCustomPackage(e.target.checked)}
                    className="accent-emerald-800"
                  />
                  <span>Request a Customised Package / Event Catering Quote</span>
                </label>
                {isCustomPackage ? (
                  <textarea
                    rows={3}
                    value={customPackageNotes}
                    onChange={(e) => setCustomPackageNotes(e.target.value)}
                    placeholder="E.g. 50 guests birthday catering: 10L Jollof, 5L Egusi, 50 packs Small Chops..."
                    className="w-full rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs text-slate-800"
                  />
                ) : null}
              </div>

              {/* Price Breakdown (Delivery Displayed Separately) */}
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-2 text-sm">
                <div className="flex justify-between text-slate-700">
                  <span>Food Subtotal</span>
                  <span className="font-bold">
                    {calculated.subtotal !== null ? formatNaira(calculated.subtotal) : '₦0'}
                  </span>
                </div>
                {calculated.bulkDiscountNgn > 0 ? (
                  <div className="flex justify-between text-emerald-700 text-xs font-semibold">
                    <span>Bulk Discount ({calculated.bulkDiscountPercent}%)</span>
                    <span>-{formatNaira(calculated.bulkDiscountNgn)}</span>
                  </div>
                ) : null}
                <div className="flex justify-between text-slate-700">
                  <span>Delivery Charge ({activeZone?.name || 'Select zone'})</span>
                  <span className="font-bold">
                    {resolvedDeliveryFee === 0
                      ? '₦0 (Self-Pickup)'
                      : resolvedDeliveryFee !== null
                      ? formatNaira(resolvedDeliveryFee)
                      : 'Confirm on WhatsApp'}
                  </span>
                </div>
                <div className="border-t border-emerald-200 pt-2 flex justify-between text-base font-extrabold text-emerald-950">
                  <span>Total Payable</span>
                  <span>
                    {calculated.totalPayable !== null
                      ? formatNaira(calculated.totalPayable)
                      : 'Confirm on WhatsApp'}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Customer Details Form */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-extrabold text-base text-emerald-950">
                Delivery & Contact Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Mrs. Adeola Johnson"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    WhatsApp / Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="e.g. 0803 123 4567"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Delivery Zone *
                </label>
                <select
                  value={selectedZoneId}
                  onChange={(e) => setSelectedZoneId(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white"
                >
                  {enabledZones.map((zone) => (
                    <option key={zone.id} value={zone.id}>
                      {zone.name} —{' '}
                      {zone.isFreePromo || zone.feeNgn === 0
                        ? '₦0'
                        : zone.feeNgn !== null
                        ? formatNaira(zone.feeNgn)
                        : 'Confirm Fee on WhatsApp'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Delivery Address *
                </label>
                <input
                  type="text"
                  required
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="House number, street name, nearest bus stop"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Preferred Delivery Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Preferred Delivery Time *
                  </label>
                  <input
                    type="time"
                    required
                    value={deliveryTime}
                    onChange={(e) => setDeliveryTime(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Special Notes / Pepper Level
                  </label>
                  <input
                    type="text"
                    value={additionalInstructions}
                    onChange={(e) => setAdditionalInstructions(e.target.value)}
                    placeholder="E.g. Medium pepper, no crayfish..."
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>
                {settings.referralCampaign?.enabled ? (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Referral Code (Optional)
                    </label>
                    <input
                      type="text"
                      value={referralCode}
                      onChange={(e) => setReferralCode(e.target.value)}
                      placeholder="Friend's phone or code"
                      className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                    />
                  </div>
                ) : null}
              </div>

              {submitError ? (
                <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{submitError}</span>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={submitting || (cart.length === 0 && !isCustomPackage)}
                className="w-full py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 disabled:bg-slate-300 disabled:text-slate-600 text-white font-extrabold text-sm sm:text-base shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
                <span>
                  {submitting
                    ? 'Preparing Your WhatsApp Order...'
                    : 'SUBMIT ORDER TO WHATSAPP'}
                </span>
              </button>

              {submittedOrder ? (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                    <span>Order {submittedOrder.orderId} Logged!</span>
                  </div>
                  <p className="text-xs text-emerald-800">
                    If WhatsApp did not open automatically, tap either line below or copy your order
                    summary:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={submittedOrder.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-700 text-white text-xs font-bold"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open WhatsApp ({settings.primaryWhatsapp})
                    </a>
                    <a
                      href={submittedOrder.secondaryWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-900 text-white text-xs font-bold"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Backup Line ({settings.secondaryWhatsapp})
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(submittedOrder.whatsappMessage);
                        setCopiedMsg(true);
                        setTimeout(() => setCopiedMsg(false), 2500);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-emerald-300 text-emerald-900 text-xs font-bold"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      {copiedMsg ? 'Copied!' : 'Copy Order Text'}
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          </form>
        </div>
      </section>

      {/* ── FOOD PREPARATION GALLERY ────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 pt-12">
        <div className="mb-5">
          <h2 className="text-2xl font-extrabold text-emerald-950">
            Inside Our Hygienic Denro-Ishasi Kitchen
          </h2>
          <p className="text-sm text-slate-600">
            Fresh market ingredients, clean preparation, and food-grade sealed packaging.
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { src: '/foods/kitchen-prep.jpg', label: 'Airtight Soup Bowls' },
            { src: '/foods/egusi-soup.jpg', label: 'Fresh Egusi & Ugwu' },
            { src: '/foods/jollof-rice.jpg', label: 'Smoky Party Jollof' },
            { src: '/foods/small-chops.jpg', label: 'Golden Small Chops' },
          ].map((photo) => (
            <div
              key={photo.src}
              className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm"
            >
              <img src={photo.src} alt={photo.label} className="w-full h-40 object-cover" />
              <p className="px-3 py-2 text-xs font-bold text-slate-800">{photo.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── DELIVERY COVERAGE & REFERRAL ────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 pt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center gap-2 text-emerald-900">
            <MapPin className="w-5 h-5 text-emerald-700" />
            <h2 className="text-xl font-extrabold">Delivery Coverage & Charges</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">{settings.deliveryAvailability}</p>
          <div className="space-y-2">
            {enabledZones.map((zone) => (
              <div
                key={zone.id}
                className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 last:border-0 text-xs sm:text-sm"
              >
                <div>
                  <p className="font-bold text-slate-800">{zone.name}</p>
                  {zone.estimatedWindow ? (
                    <p className="text-[11px] text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {zone.estimatedWindow}
                    </p>
                  ) : null}
                </div>
                <span className="font-extrabold text-emerald-800 shrink-0">
                  {zone.isFreePromo || zone.feeNgn === 0
                    ? '₦0'
                    : zone.feeNgn !== null
                    ? formatNaira(zone.feeNgn)
                    : 'Confirm on WhatsApp'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Referral & Verified Customer Reviews */}
        <div className="space-y-6">
          {settings.referralCampaign?.enabled ? (
            <div className="rounded-2xl bg-emerald-950 text-white p-6 space-y-3 border border-amber-400/30">
              <div className="flex items-center gap-2 text-amber-300">
                <Gift className="w-5 h-5" />
                <h2 className="text-lg font-extrabold">{settings.referralCampaign.headline}</h2>
              </div>
              <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                {settings.referralCampaign.rewardDescription}
              </p>
            </div>
          ) : null}

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <div className="flex items-center gap-2 text-emerald-900">
              <Star className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-extrabold">Verified Customer Reviews</h2>
            </div>
            {verifiedTestimonials.length > 0 ? (
              <div className="space-y-3">
                {verifiedTestimonials.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1.5"
                  >
                    <p className="text-xs sm:text-sm text-slate-700 italic">&ldquo;{rev.quote}&rdquo;</p>
                    <p className="text-[11px] font-bold text-emerald-800">
                      — {rev.customerName} ({rev.location}) • {rev.date}
                    </p>
                    {rev.photoUrl && rev.permissionGranted ? (
                      <img
                        src={rev.photoUrl}
                        alt={`Customer meal photo from ${rev.customerName}`}
                        className="w-24 h-24 rounded-lg object-cover mt-1"
                      />
                    ) : null}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-slate-600">
                We publish only verified customer reviews with permission. Ordered from us recently?
                Share your feedback or food photo on WhatsApp ({settings.primaryWhatsapp})!
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ── FREQUENTLY ASKED QUESTIONS ──────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 pt-12">
        <h2 className="text-2xl font-extrabold text-emerald-950 mb-4">
          Frequently Asked Questions
        </h2>
        <div className="space-y-2.5">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={faq.q}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 text-sm font-bold text-emerald-950 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" />
                  )}
                </button>
                {isOpen ? (
                  <p className="px-4 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {faq.a}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* ── MOBILE-ONLY STICKY ORDER BAR (hidden on md+ so zero desktop overlap) ── */}
      <div className="md:hidden fixed inset-x-0 bottom-0 z-30 bg-emerald-950/95 backdrop-blur border-t border-emerald-800 px-3 py-2.5 flex items-center justify-between gap-2 text-white">
        <a
          href={primaryWaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3.5 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => checkoutRef.current?.scrollIntoView({ behavior: 'smooth' })}
          className="flex-1 py-2.5 px-4 rounded-xl bg-amber-400 text-emerald-950 text-xs font-extrabold flex items-center justify-center gap-1.5"
        >
          <ShoppingBag className="w-4 h-4" />
          {totalCartUnits > 0
            ? `PLACE ORDER (${totalCartUnits}) • ${formatNaira(calculated.totalPayable)}`
            : 'ORDER YOUR FOOD NOW'}
        </button>
      </div>
    </div>
  );
}
