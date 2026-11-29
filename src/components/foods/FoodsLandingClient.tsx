'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  Utensils,
} from 'lucide-react';
import {
  FoodProduct,
  FoodsSettings,
  ProteinOption,
  ProteinTier,
} from '@/lib/foods-types';
import {
  calculateOrderTotals,
  CartSelection,
  DEFAULT_LITRE_INCREMENTS,
  formatNaira,
  formatUnitLabel,
  getEffectiveUnitPrice,
  getEnforcedMinQuantity,
  MINIMUM_ORDER_POLICY_MESSAGE,
  normalizeNigerianWhatsapp,
} from '@/lib/foods-pricing';
import { captureAndGetAttribution, trackFoodsEvent } from '@/lib/foods-tracking';
import FoodsGoogleTracking from './FoodsGoogleTracking';

interface Props {
  initialProducts: FoodProduct[];
  initialProteins: ProteinOption[];
  initialSettings: FoodsSettings;
}

type PrimaryCategoryTab = 'soup' | 'rice_family' | 'all';

interface SubmittedOrderFallback {
  orderId: string;
  whatsappUrl: string;
  secondaryWhatsappUrl: string;
  whatsappMessage: string;
}

interface SubmittedCateringFallback {
  enquiryId: string;
  whatsappUrl: string;
  whatsappMessage: string;
}

const EVENT_TYPES = [
  'Birthday Celebration',
  'Naming Ceremony',
  'Church Event / Fellowship',
  'Family Gathering',
  'Office Meeting / Corporate',
  'Small / Medium Celebration',
];

export default function FoodsLandingClient({
  initialProducts,
  initialProteins,
  initialSettings,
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

  const [activeTab, setActiveTab] = useState<PrimaryCategoryTab>('all');
  const [selectedQtyByProduct, setSelectedQtyByProduct] = useState<Record<string, number>>({});
  const [selectedProteinByProduct, setSelectedProteinByProduct] = useState<
    Record<string, ProteinTier>
  >({});
  const [cart, setCart] = useState<CartSelection[]>([]);

  // Checkout state
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [selectedZoneId, setSelectedZoneId] = useState<string>('ishasi-akute');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('14:00');
  const [additionalInstructions, setAdditionalInstructions] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrderFallback | null>(null);
  const [copiedMsg, setCopiedMsg] = useState(false);

  // Separate Category C: Bulk & Event Catering Quotation state
  const [catName, setCatName] = useState('');
  const [catPhone, setCatPhone] = useState('');
  const [catEventType, setCatEventType] = useState(EVENT_TYPES[0]);
  const [catEventDate, setCatEventDate] = useState('');
  const [catGuests, setCatGuests] = useState('35');
  const [catLocation, setCatLocation] = useState('');
  const [catDishes, setCatDishes] = useState('');
  const [catSmallChops, setCatSmallChops] = useState(false);
  const [catSmallChopsNotes, setCatSmallChopsNotes] = useState('');
  const [catBudget, setCatBudget] = useState('');
  const [catNotes, setCatNotes] = useState('');
  const [catSubmitting, setCatSubmitting] = useState(false);
  const [catError, setCatError] = useState('');
  const [submittedCatering, setSubmittedCatering] = useState<SubmittedCateringFallback | null>(
    null
  );

  const menuRef = useRef<HTMLElement | null>(null);
  const checkoutRef = useRef<HTMLElement | null>(null);
  const cateringRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const tomorrow = new Date(Date.now() + 86400_000).toISOString().slice(0, 10);
    queueMicrotask(() => {
      setDeliveryDate((prev) => prev || tomorrow);
      setCatEventDate((prev) => prev || tomorrow);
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
    () => calculateOrderTotals(cart, products, proteins, resolvedDeliveryFee),
    [cart, products, proteins, resolvedDeliveryFee]
  );

  const visibleProducts = useMemo(() => {
    if (activeTab === 'soup') return products.filter((p) => p.category === 'soup');
    if (activeTab === 'rice_family') {
      return products.filter((p) => p.category === 'rice' || p.category === 'bundle');
    }
    return products;
  }, [products, activeTab]);

  const getDraftQuantity = (product: FoodProduct): number => {
    const minQty = getEnforcedMinQuantity(product);
    const current = selectedQtyByProduct[product.id];
    if (!current || current < minQty) return minQty;
    return current;
  };

  const getDraftProtein = (productId: string): ProteinTier =>
    selectedProteinByProduct[productId] || 'standard';

  const addToCart = (product: FoodProduct) => {
    const qty = getDraftQuantity(product);
    const tier = getDraftProtein(product.id);
    const unitPrice = getEffectiveUnitPrice(product) || 0;
    const upgrade = tier === 'premium' ? Number(product.premiumProteinPrice) || 0 : 0;

    setCart((prev) => {
      const idx = prev.findIndex(
        (c) => c.productId === product.id && (c.proteinTier || 'standard') === tier
      );
      if (idx !== -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + qty };
        return copy;
      }
      return [...prev, { productId: product.id, quantity: qty, proteinTier: tier }];
    });

    trackFoodsEvent(
      'add_to_cart',
      {
        item_id: product.id,
        item_name: product.name,
        value: (unitPrice + upgrade) * qty,
      },
      { trackingConfig: settings.tracking }
    );
  };

  const updateCartItemQuantity = (index: number, delta: number) => {
    setCart((prev) => {
      const target = prev[index];
      if (!target) return prev;
      const product = products.find((p) => p.id === target.productId);
      const minQty = product ? getEnforcedMinQuantity(product) : 3;
      const nextQty = target.quantity + delta;
      if (nextQty < minQty) return prev;
      const copy = [...prev];
      copy[index] = { ...target, quantity: nextQty };
      return copy;
    });
  };

  const removeCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (!calculated.isOrderEligible) {
      setSubmitError(calculated.minimumOrderMessage || MINIMUM_ORDER_POLICY_MESSAGE);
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
          selections: cart,
          attribution,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || 'Could not submit your order. Please check your details.');
        return;
      }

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

  const handleSubmitCatering = async (e: React.FormEvent) => {
    e.preventDefault();
    setCatError('');
    setCatSubmitting(true);

    try {
      const res = await fetch('/api/foods/catering', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: catName,
          customerPhone: catPhone,
          eventType: catEventType,
          eventDate: catEventDate,
          guestCount: Number(catGuests) || 25,
          location: catLocation,
          preferredDishes: catDishes,
          includeSmallChops: catSmallChops,
          smallChopsNotes: catSmallChopsNotes,
          budgetRange: catBudget,
          additionalNotes: catNotes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCatError(data.error || 'Could not submit catering enquiry.');
        return;
      }

      trackFoodsEvent(
        'generate_lead',
        { source: 'catering_quote', enquiry_id: data.enquiry?.id },
        { trackingConfig: settings.tracking }
      );

      setSubmittedCatering({
        enquiryId: data.enquiry?.id || 'CAT-QUOTE',
        whatsappUrl: data.whatsappUrl,
        whatsappMessage: data.whatsappMessage,
      });

      if (data.whatsappUrl) {
        window.open(data.whatsappUrl, '_blank', 'noopener,noreferrer');
      }
    } catch {
      setCatError('Network error submitting catering request. Please try again.');
    } finally {
      setCatSubmitting(false);
    }
  };

  const primaryWaHref = `https://wa.me/${normalizeNigerianWhatsapp(
    settings.primaryWhatsapp
  )}?text=${encodeURIComponent(
    'Hello Bethelmind Foods & Catering Services, I would like to place a bulk order (minimum 3 litres per dish) or request a catering quote.'
  )}`;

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
                Ishasi, Denro-Ishasi Road • Lagos & Ogun Bulk Delivery
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => cateringRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-900 hover:bg-emerald-800 border border-emerald-700 text-emerald-100 text-xs font-semibold transition cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              Catering Quote
            </button>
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
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => checkoutRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-bold transition cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Cart ({cart.length})</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── HERO SECTION ────────────────────────────────────────────────── */}
      <section className="relative bg-[#062315] text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/50 text-amber-300 text-xs font-extrabold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Minimum order: 3 litres per food type.</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
              Fresh Nigerian Soups & Family Meals, Prepared for Your Home.
            </h1>

            <p className="text-emerald-100 text-base sm:text-lg max-w-2xl leading-relaxed">
              Order your favourite Nigerian soups and rice in bulk. Freshly prepared and delivered
              conveniently.
            </p>

            {/* 3 Primary Categories Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              <div className="rounded-xl bg-emerald-900/80 border border-emerald-700/60 p-3">
                <p className="text-[11px] text-amber-300 uppercase font-extrabold">
                  A. Nigerian Soups
                </p>
                <p className="text-sm font-bold text-white mt-0.5">From ₦20,000 / litre</p>
                <p className="text-[11px] text-emerald-200">Min 3L per soup (From ₦60,000)</p>
              </div>
              <div className="rounded-xl bg-emerald-900/80 border border-emerald-700/60 p-3">
                <p className="text-[11px] text-amber-300 uppercase font-extrabold">
                  B. Rice and Family Meals
                </p>
                <p className="text-sm font-bold text-white mt-0.5">From ₦12,000 / litre</p>
                <p className="text-[11px] text-emerald-200">Min 3L per rice (From ₦36,000)</p>
              </div>
              <div className="rounded-xl bg-emerald-900/80 border border-emerald-700/60 p-3">
                <p className="text-[11px] text-amber-300 uppercase font-extrabold">
                  C. Bulk and Event Catering
                </p>
                <p className="text-sm font-bold text-white mt-0.5">Custom Event Quotes</p>
                <p className="text-[11px] text-emerald-200">Birthdays, Naming, Church & Office</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => menuRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-sm sm:text-base shadow-lg transition cursor-pointer"
              >
                ORDER FOOD
              </button>
              <button
                type="button"
                onClick={() => cateringRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 border border-emerald-600 text-white font-bold text-sm sm:text-base transition cursor-pointer"
              >
                REQUEST CATERING QUOTE
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-emerald-200 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                Hygienically Packed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-amber-400" />
                Lagos & Ogun Delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4 text-amber-400" />
                WhatsApp: {settings.primaryWhatsapp} / {settings.secondaryWhatsapp}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border-2 border-amber-400/40 shadow-2xl bg-emerald-950">
              <img
                src="/foods/hero-feast.jpg"
                alt="Freshly prepared Nigerian soups and family rice meals"
                className="w-full h-72 sm:h-88 object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4">
                <p className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                  Minimum order: 3 litres per food type.
                </p>
                <p className="text-sm text-white font-medium mt-0.5">
                  Freshly cooked in our Ishasi kitchen and delivered to your doorstep.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAIN MENU (CATEGORIES A & B) ────────────────────────────────── */}
      <section ref={menuRef} id="menu" className="max-w-6xl mx-auto px-4 pt-10">
        {/* Clear Per-Product Minimum Policy Banner */}
        <div className="rounded-2xl bg-amber-50 border border-amber-300 px-4 py-3.5 mb-6 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-amber-950">
            <p className="font-extrabold">Strict Bulk Ordering Policy</p>
            <p className="mt-0.5">{MINIMUM_ORDER_POLICY_MESSAGE}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
              Bulk Menu — Order 3 Litres & Above
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              1. Pick your food category &rarr; 2. Choose quantity (from 3L) &rarr; 3. Choose Standard
              or Premium protein &rarr; 4. Add to Cart.
            </p>
          </div>
        </div>

        {/* ONLY 3 Primary Category Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
              activeTab === 'all'
                ? 'bg-emerald-900 text-amber-300 shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:border-emerald-400'
            }`}
          >
            All Bulk Menu
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('soup')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
              activeTab === 'soup'
                ? 'bg-emerald-900 text-amber-300 shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:border-emerald-400'
            }`}
          >
            Category A: Nigerian Soups
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('rice_family')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
              activeTab === 'rice_family'
                ? 'bg-emerald-900 text-amber-300 shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:border-emerald-400'
            }`}
          >
            Category B: Rice & Family Food
          </button>
          <button
            type="button"
            onClick={() => cateringRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-amber-100 text-emerald-950 border border-amber-300 hover:bg-amber-200 transition cursor-pointer"
          >
            Category C: Bulk & Event Catering &darr;
          </button>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleProducts.map((product) => {
            const minQty = getEnforcedMinQuantity(product);
            const qty = getDraftQuantity(product);
            const proteinTier = getDraftProtein(product.id);
            const baseUnitPrice = getEffectiveUnitPrice(product);
            const premiumPerUnit =
              product.supportsProteins && proteinTier === 'premium'
                ? Math.max(0, Number(product.premiumProteinPrice) || 0)
                : 0;
            const totalItemPreview =
              baseUnitPrice !== null ? (baseUnitPrice + premiumPerUnit) * qty : null;
            const increments =
              product.unitType === 'litre'
                ? (product.litreIncrements && product.litreIncrements.length > 0
                    ? product.litreIncrements
                    : DEFAULT_LITRE_INCREMENTS)
                : [1, 2, 3];

            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 bg-emerald-950">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-950/90 text-amber-300 text-[11px] font-bold uppercase">
                        {product.category === 'soup'
                          ? 'Nigerian Soup'
                          : product.category === 'rice'
                          ? 'Bulk Rice'
                          : 'Family Package'}
                      </span>
                      {product.unitType === 'litre' ? (
                        <span className="px-2.5 py-1 rounded-full bg-amber-400 text-emerald-950 text-[11px] font-extrabold uppercase">
                          Min {minQty}L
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
                          {formatNaira(baseUnitPrice)}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          per {product.unitType}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Family Bundle Contents */}
                    {product.packageContents && product.packageContents.length > 0 ? (
                      <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5 space-y-1">
                        <p className="text-[11px] font-bold uppercase text-amber-900">
                          Package Includes (Each &ge; 3L):
                        </p>
                        <ul className="space-y-1">
                          {product.packageContents.map((line, i) => (
                            <li
                              key={i}
                              className="text-xs text-slate-700 flex items-center gap-1.5"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {/* Quantity Selector (Starts at 3L for Litre Products) */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                          {product.unitType === 'litre'
                            ? `Select Litres (Min ${minQty}L)`
                            : 'Select Packages'}
                        </span>
                        <span className="text-xs font-extrabold text-emerald-800">
                          {formatUnitLabel(product.unitType, qty)}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {increments.slice(0, 6).map((inc) => (
                          <button
                            key={inc}
                            type="button"
                            onClick={() =>
                              setSelectedQtyByProduct((prev) => ({ ...prev, [product.id]: inc }))
                            }
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                              qty === inc
                                ? 'bg-emerald-900 border-emerald-900 text-amber-300'
                                : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-emerald-400'
                            }`}
                          >
                            {product.unitType === 'litre' ? `${inc}L` : `${inc}`}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          disabled={qty <= minQty}
                          onClick={() =>
                            setSelectedQtyByProduct((prev) => ({
                              ...prev,
                              [product.id]: Math.max(minQty, qty - 1),
                            }))
                          }
                          className="w-9 h-9 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 flex items-center justify-center cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <input
                          type="number"
                          min={minQty}
                          value={qty}
                          onChange={(e) => {
                            const val = Math.floor(Number(e.target.value) || minQty);
                            setSelectedQtyByProduct((prev) => ({
                              ...prev,
                              [product.id]: Math.max(minQty, val),
                            }));
                          }}
                          className="w-20 text-center rounded-lg border border-slate-300 py-1.5 text-sm font-bold"
                          aria-label={`Quantity for ${product.name}`}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedQtyByProduct((prev) => ({
                              ...prev,
                              [product.id]: qty + 1,
                            }))
                          }
                          className="w-9 h-9 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Simplified 2-Option Protein Selector: STANDARD vs PREMIUM */}
                    {product.supportsProteins ? (
                      <div className="space-y-1.5 pt-1 border-t border-slate-100">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                          Select Protein Option
                        </p>
                        <div className="grid grid-cols-1 gap-1.5">
                          <label
                            className={`flex items-start gap-2 p-2.5 rounded-xl border text-xs cursor-pointer ${
                              proteinTier === 'standard'
                                ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                                : 'bg-slate-50 border-slate-200 text-slate-700'
                            }`}
                          >
                            <input
                              type="radio"
                              name={`protein-${product.id}`}
                              checked={proteinTier === 'standard'}
                              onChange={() =>
                                setSelectedProteinByProduct((prev) => ({
                                  ...prev,
                                  [product.id]: 'standard',
                                }))
                              }
                              className="mt-0.5 accent-emerald-800"
                            />
                            <div className="flex-1">
                              <div className="flex justify-between font-bold">
                                <span>Standard Protein</span>
                                <span className="text-emerald-700">Included</span>
                              </div>
                              <p className="text-[11px] text-slate-600 mt-0.5">
                                {product.standardProteinDesc || 'Standard kitchen proteins included'}
                              </p>
                            </div>
                          </label>

                          <label
                            className={`flex items-start gap-2 p-2.5 rounded-xl border text-xs cursor-pointer ${
                              proteinTier === 'premium'
                                ? 'bg-amber-50 border-amber-500 text-emerald-950'
                                : 'bg-slate-50 border-slate-200 text-slate-700'
                            }`}
                          >
                            <input
                              type="radio"
                              name={`protein-${product.id}`}
                              checked={proteinTier === 'premium'}
                              onChange={() =>
                                setSelectedProteinByProduct((prev) => ({
                                  ...prev,
                                  [product.id]: 'premium',
                                }))
                              }
                              className="mt-0.5 accent-emerald-800"
                            />
                            <div className="flex-1">
                              <div className="flex justify-between font-bold">
                                <span>Premium Protein</span>
                                <span className="text-emerald-800">
                                  +{formatNaira(product.premiumProteinPrice || 0)}/{product.unitType}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-600 mt-0.5">
                                {product.premiumProteinDesc || 'Extra assorted premium proteins'}
                              </p>
                            </div>
                          </label>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* View Total & Add to Cart */}
                <div className="px-4 pb-4 pt-3 border-t border-slate-100 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600 font-medium">
                      Total ({formatUnitLabel(product.unitType, qty)})
                    </span>
                    <span className="text-base font-extrabold text-emerald-950">
                      {formatNaira(totalItemPreview)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="w-full py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-amber-300 text-sm font-extrabold transition cursor-pointer"
                  >
                    Add to Cart — {formatNaira(totalItemPreview)}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── CHECKOUT & WHATSAPP ORDER SUMMARY ───────────────────────────── */}
      <section ref={checkoutRef} id="checkout" className="max-w-6xl mx-auto px-4 pt-12">
        <div className="bg-white rounded-3xl border border-emerald-200 shadow-lg overflow-hidden">
          <div className="bg-emerald-950 text-white px-6 py-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold">
                Your Bulk Order Cart & WhatsApp Checkout
              </h2>
              <p className="text-xs sm:text-sm text-emerald-200">
                Every food item must independently meet the 3-litre minimum before checkout.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-400 text-emerald-950 text-xs font-extrabold">
              {cart.length} {cart.length === 1 ? 'Dish' : 'Dishes'} ({totalCartUnits} Units)
            </span>
          </div>

          <form onSubmit={handleSubmitOrder} className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Cart Items & Totals */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="font-extrabold text-base text-emerald-950">Order Summary</h3>

              {calculated.items.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 p-5 text-center text-sm text-slate-500">
                  Your cart is empty. Select a soup, rice bowl, or family package above (minimum 3
                  litres per food type).
                </div>
              ) : (
                <div className="space-y-2.5">
                  {calculated.items.map((item, idx) => (
                    <div
                      key={`${item.productId}-${item.proteinTier}-${idx}`}
                      className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1 text-xs sm:text-sm">
                        <p className="font-bold text-slate-900">
                          {item.productName} — {formatUnitLabel(item.unitType, item.quantity)}
                        </p>
                        <p className="text-[11px] text-emerald-800">{item.proteinSummary}</p>
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => updateCartItemQuantity(idx, -1)}
                            className="w-6 h-6 rounded border border-slate-300 bg-white flex items-center justify-center text-xs font-bold"
                          >
                            -
                          </button>
                          <span className="text-xs font-bold">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartItemQuantity(idx, 1)}
                            className="w-6 h-6 rounded border border-slate-300 bg-white flex items-center justify-center text-xs font-bold"
                          >
                            +
                          </button>
                          <span className="font-extrabold text-emerald-900 ml-2">
                            {formatNaira(item.lineTotal)}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeCartItem(idx)}
                        className="p-1.5 text-slate-400 hover:text-red-600"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Totals Breakdown */}
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-2 text-sm">
                <div className="flex justify-between text-slate-700">
                  <span>Food Subtotal</span>
                  <span className="font-bold">
                    {calculated.subtotal !== null ? formatNaira(calculated.subtotal) : '₦0'}
                  </span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Delivery Fee ({activeZone?.name || 'Select zone'})</span>
                  <span className="font-bold">
                    {resolvedDeliveryFee === 0
                      ? '₦0 (Self-Pickup)'
                      : resolvedDeliveryFee !== null
                      ? formatNaira(resolvedDeliveryFee)
                      : 'Confirm on WhatsApp'}
                  </span>
                </div>
                <div className="border-t border-emerald-200 pt-2 flex justify-between text-base font-extrabold text-emerald-950">
                  <span>Final Amount Payable</span>
                  <span>
                    {calculated.totalPayable !== null
                      ? formatNaira(calculated.totalPayable)
                      : 'Confirm on WhatsApp'}
                  </span>
                </div>
              </div>
            </div>

            {/* Delivery Details Form */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-extrabold text-base text-emerald-950">Delivery Information</h3>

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
                  Delivery Location / Zone *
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

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Special Notes (Optional)
                </label>
                <input
                  type="text"
                  value={additionalInstructions}
                  onChange={(e) => setAdditionalInstructions(e.target.value)}
                  placeholder="E.g. Medium pepper level, gate instructions"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                />
              </div>

              {submitError ? (
                <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{submitError}</span>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={submitting || !calculated.isOrderEligible}
                className="w-full py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 disabled:bg-slate-300 disabled:text-slate-600 text-white font-extrabold text-sm sm:text-base shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
                <span>
                  {submitting ? 'Preparing WhatsApp Order...' : 'COMPLETE ORDER ON WHATSAPP'}
                </span>
              </button>

              {submittedOrder ? (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                    <span>Order {submittedOrder.orderId} Logged!</span>
                  </div>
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

      {/* ── CATEGORY C: SEPARATE BULK & EVENT CATERING QUOTATION SERVICE ── */}
      <section ref={cateringRef} id="catering" className="max-w-6xl mx-auto px-4 pt-12">
        <div className="bg-emerald-950 text-white rounded-3xl border border-amber-400/30 shadow-xl overflow-hidden">
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-amber-400 text-emerald-950 text-xs font-extrabold uppercase">
                Category C: Bulk & Event Catering
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                Planning an Event? Request a Custom Catering Quotation.
              </h2>
              <p className="text-sm text-emerald-100 leading-relaxed">
                Separate from our 3-litre home bulk menu, our catering desk handles custom pots,
                food trays, and optional Small Chops platters for:
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-100">
                {EVENT_TYPES.map((ev) => (
                  <li key={ev} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{ev}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-2xl overflow-hidden border border-emerald-800 mt-4">
                <img
                  src="/foods/small-chops.jpg"
                  alt="Optional Small Chops catering platters"
                  className="w-full h-44 object-cover"
                />
                <p className="px-3 py-2 text-xs text-amber-300 font-semibold bg-emerald-900/70">
                  Small Chops available as an optional event catering add-on.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmitCatering}
              className="lg:col-span-7 bg-white text-slate-900 rounded-2xl p-5 sm:p-6 space-y-3"
            >
              <h3 className="text-lg font-extrabold text-emerald-950">
                Request Catering Quote
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={catName}
                    onChange={(e) => setCatName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    WhatsApp / Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={catPhone}
                    onChange={(e) => setCatPhone(e.target.value)}
                    placeholder="0803 123 4567"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Event Type *
                  </label>
                  <select
                    value={catEventType}
                    onChange={(e) => setCatEventType(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    {EVENT_TYPES.map((ev) => (
                      <option key={ev} value={ev}>
                        {ev}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Event Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={catEventDate}
                    onChange={(e) => setCatEventDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Estimated Guests *
                  </label>
                  <input
                    type="number"
                    min={10}
                    required
                    value={catGuests}
                    onChange={(e) => setCatGuests(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Event Location *
                </label>
                <input
                  type="text"
                  required
                  value={catLocation}
                  onChange={(e) => setCatLocation(e.target.value)}
                  placeholder="e.g. Ikeja, Akute, Surulere, Lekki..."
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Preferred Dishes & Quantities *
                </label>
                <textarea
                  rows={2}
                  required
                  value={catDishes}
                  onChange={(e) => setCatDishes(e.target.value)}
                  placeholder="e.g. Jollof Rice, Fried Rice, Egusi Soup, Assorted Meats..."
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 space-y-2">
                <label className="flex items-center gap-2 text-xs font-bold text-amber-950 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={catSmallChops}
                    onChange={(e) => setCatSmallChops(e.target.checked)}
                    className="accent-emerald-800"
                  />
                  <span>Add Optional Small Chops Platters to Catering Quote</span>
                </label>
                {catSmallChops ? (
                  <input
                    type="text"
                    value={catSmallChopsNotes}
                    onChange={(e) => setCatSmallChopsNotes(e.target.value)}
                    placeholder="e.g. 50 packs Standard or Luxury Small Chops"
                    className="w-full rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs"
                  />
                ) : null}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Estimated Budget (Optional)
                  </label>
                  <input
                    type="text"
                    value={catBudget}
                    onChange={(e) => setCatBudget(e.target.value)}
                    placeholder="e.g. ₦250,000 – ₦400,000"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Additional Notes (Optional)
                  </label>
                  <input
                    type="text"
                    value={catNotes}
                    onChange={(e) => setCatNotes(e.target.value)}
                    placeholder="Serving time or dietary notes"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {catError ? (
                <p className="text-xs text-red-600 font-semibold">{catError}</p>
              ) : null}

              <button
                type="submit"
                disabled={catSubmitting}
                className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-sm transition cursor-pointer"
              >
                {catSubmitting ? 'Sending Request...' : 'REQUEST CATERING QUOTE ON WHATSAPP'}
              </button>

              {submittedCatering ? (
                <div className="rounded-xl bg-emerald-50 border border-emerald-300 p-3 text-xs text-emerald-900 space-y-2">
                  <p className="font-bold">
                    Catering Enquiry {submittedCatering.enquiryId} received!
                  </p>
                  <a
                    href={submittedCatering.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 text-white font-bold"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open Catering Quote on WhatsApp
                  </a>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </section>

      {/* ── DELIVERY COVERAGE ───────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 pt-12">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center gap-2 text-emerald-900">
            <MapPin className="w-5 h-5 text-emerald-700" />
            <h2 className="text-xl font-extrabold">Delivery Locations & Fees</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            <strong>{settings.deliveryLeadTimeHours}-Hour Advance Order Policy:</strong>{' '}
            {settings.deliveryAvailability}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {enabledZones.map((zone) => (
              <div
                key={zone.id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm"
              >
                <span className="font-bold text-slate-800">{zone.name}</span>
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
      </section>

      {/* ── MOBILE-ONLY STICKY ORDER BAR ────────────────────────────────── */}
      <div className="md:hidden">
        <div className="fixed inset-x-0 bottom-0 z-30 bg-emerald-950/95 backdrop-blur border-t border-emerald-800 px-3 py-2.5 flex items-center justify-between gap-2 text-white">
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
            {cart.length > 0
              ? `CHECKOUT (${cart.length}) • ${formatNaira(calculated.totalPayable)}`
              : 'ORDER FOOD (MIN 3L)'}
          </button>
        </div>
      </div>
    </div>
  );
}
