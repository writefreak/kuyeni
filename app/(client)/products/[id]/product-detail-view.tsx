"use client";
import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useSpring } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Check,
  Loader2,
  Package,
  PackageSearch,
  Rocket,
  SquarePen,
  SquarePlay,
  X,
} from "lucide-react";
import {
  formatNaira,
  ProductItem,
  STORE_INFO,
} from "../../../../data/storeData";
import RelatedProductsCarousel from "../../../../components/products/related-products";
import { createOrder } from "../../../actions/order";

interface ProductDetailViewProps {
  product: ProductItem;
  relatedProducts: ProductItem[];
}

export default function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedOption, setSelectedOption] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const [activeStep, setActiveStep] = useState(0);

  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [submittingOrder, setSubmittingOrder] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: number;
    name: string;
    whatsappUrl: string;
  } | null>(null);

  const minQuantity = 1;
  const maxQuantity = 10;
  const normalizedProgress =
    (quantity - minQuantity) / (maxQuantity - minQuantity);

  const smoothProgress = useSpring(normalizedProgress, {
    stiffness: 600,
    damping: 38,
    mass: 0.25,
  });

  useEffect(() => {
    smoothProgress.set(normalizedProgress);
  }, [normalizedProgress, smoothProgress]);

  useEffect(() => {
    if (!orderModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !submittingOrder) {
        setConfirmedOrder(null);
        setOrderModalOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [orderModalOpen, submittingOrder]);

  useEffect(() => {
    if (!confirmedOrder) return;
    const timer = window.setTimeout(() => {
      const opened = window.open(
        confirmedOrder.whatsappUrl,
        "_blank",
        "noopener,noreferrer",
      );
      if (!opened) {
        window.location.assign(confirmedOrder.whatsappUrl);
      }
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [confirmedOrder]);

  const rawGallery =
    product.images && product.images.length > 0
      ? product.images
      : [product.image];
  const gallery = Array.from(
    new Set([product.image, ...rawGallery].filter(Boolean)),
  );
  const totalSlides = gallery.length;
  const activeIndex = selectedImage < totalSlides ? selectedImage : 0;

  const goToPrevSlide = () => {
    setSelectedImage((prev) => (prev <= 0 ? totalSlides - 1 : prev - 1));
  };

  const goToNextSlide = () => {
    setSelectedImage((prev) => (prev >= totalSlides - 1 ? 0 : prev + 1));
  };

  const chosenOption = product.options?.[selectedOption];
  const unitPrice = product.price;
  const totalPrice = unitPrice * quantity;
  const depositAmount = Math.round(totalPrice * STORE_INFO.depositPercentage);
  const balanceAmount = totalPrice - depositAmount;

  const usageSteps =
    product.howToUse && product.howToUse.length > 0
      ? product.howToUse
      : [
          `Unpack ${product.name} carefully and check that all included parts and accessories are intact before first use.`,
          `Set up or fit ${product.name}${chosenOption ? ` (${chosenOption})` : ""} as intended for ${product.category.toLowerCase()} use, following the included instructions.`,
          "Start on a gentle or standard setting first to confirm smooth operation before moving to heavier or longer sessions.",
          "Clean, power down, or store it in a dry spot after use so it stays in good working condition.",
        ];

  const currentStep = Math.min(activeStep, usageSteps.length - 1);
  const boxItems =
    product.whatsInTheBox && product.whatsInTheBox.length > 0
      ? product.whatsInTheBox
      : [
          `1 x ${product.name}${chosenOption ? ` (${chosenOption})` : ""}`,
          ...product.highlights.slice(0, 2),
          "Standard packaging & seller dispatch confirmation",
        ];

  const careItems =
    product.careNotes && product.careNotes.length > 0
      ? product.careNotes
      : [
          "Keep away from water, moisture, and direct heat unless explicitly rated for it.",
          "Inspect within 3 minutes at delivery in Port Harcourt before paying the 70% rider balance.",
          "Record an unboxing video at delivery if you ever need to support a return or defect claim.",
        ];

  function buildWhatsappUrl(
    orderNumber: number,
    details: {
      name: string;
      phone: string;
      address: string;
    },
  ) {
    const whatsappMessage = [
      `Hello ${STORE_INFO.name}, I want to confirm Order `,
      `Product: ${product.name}`,
      chosenOption
        ? `${product.optionsLabel ?? "Option"}: ${chosenOption}`
        : null,
      `Quantity: ${quantity}`,
      `Total: ${formatNaira(totalPrice)} (30% Deposit: ${formatNaira(depositAmount)} | 70% Balance: ${formatNaira(balanceAmount)})`,
      `Name: ${details.name}`,
      `Phone: ${details.phone}`,
      `Address / LGA: ${details.address}`,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage,
    )}`;
  }

  async function handleOrderSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submittingOrder) return;

    const trimmedName = customerName.trim();
    const trimmedPhone = customerPhone.trim();
    const trimmedAddress = customerAddress.trim();

    if (!trimmedName || !trimmedPhone || !trimmedAddress) {
      setOrderError("Name, phone and address/LGA are required.");
      return;
    }

    setSubmittingOrder(true);
    setOrderError(null);

    try {
      const res = await createOrder({
        customerName: trimmedName,
        customerPhone: trimmedPhone,
        customerAddress: trimmedAddress,
        productId: product.id,
        quantity,
      });

      if (!res.ok) {
        setOrderError(res.error);
        setSubmittingOrder(false);
        return;
      }

      const url = buildWhatsappUrl(res.data.orderNumber, {
        name: trimmedName,
        phone: trimmedPhone,
        address: trimmedAddress,
      });

      setConfirmedOrder({
        orderNumber: res.data.orderNumber,
        name: trimmedName,
        whatsappUrl: url,
      });
      setCustomerName("");
      setCustomerPhone("");
      setCustomerAddress("");
      setSubmittingOrder(false);
    } catch {
      setOrderError("Could not submit order. Please try again.");
      setSubmittingOrder(false);
    }
  }

  const cardGlowClass =
    "bg-[#FCFCFB] bg-linear-to-br from-accent/8 via-transparent to-accent/5";

  const titlePriceOverview = (
    <div className="space-y-4">
      <div>
        <h1 className="mt-1.5 text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
          {product.name}
        </h1>
        <p className="mt-3 text-xl sm:text-2xl font-bold text-text-primary">
          {formatNaira(unitPrice)}
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-xs md:text-sm leading-relaxed text-text-secondary">
          {product.description ?? product.summary}
        </p>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-bg-primary text-text-primary pt-24 pb-20 px-4 sm:px-6 lg:px-14">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6 flex items-center justify-between gap-4 text-xs sm:text-sm text-text-secondary">
          <Link
            href="/products"
            className="inline-flex items-center pt-4 gap-2 font-medium hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to products</span>
          </Link>
        </div>

        {/* Mobile only: title, price, and overview directly below back button, above image */}
        <div className="mb-6 lg:hidden">{titlePriceOverview}</div>

        {/* Top Grid: Image Slider + Ordering & Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Image Slider & Thumbnails */}
          <div className="space-y-3">
            <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-border bg-surface">
              {product.category && (
                <span className="absolute left-4 top-4 z-10 rounded-full liquid-glass-dark-overlay px-3 py-1 text-xs font-semibold text-white">
                  {product.category}
                </span>
              )}

              <div
                className="flex h-full w-full transition-transform duration-300 ease-out"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {gallery.map((imgUrl, idx) => (
                  <div
                    key={`${imgUrl}-${idx}`}
                    className="h-full w-full shrink-0"
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} image ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>

              {totalSlides > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goToPrevSlide}
                    aria-label="Previous product image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-sm hover:bg-black/70 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goToNextSlide}
                    aria-label="Next product image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-sm hover:bg-black/70 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <div className="absolute bottom-3 inset-x-0 z-10 flex items-center justify-center gap-1.5">
                    {gallery.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedImage(idx)}
                        aria-label={`View image ${idx + 1}`}
                        aria-current={idx === activeIndex}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === activeIndex
                            ? "w-5 bg-white"
                            : "w-2 bg-white/50 hover:bg-white/80"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {totalSlides > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-thumb-${idx}`}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    aria-label={`Select thumbnail ${idx + 1}`}
                    className={`h-16 w-16 shrink-0 overflow-hidden rounded-2xl border transition-colors cursor-pointer ${
                      activeIndex === idx
                        ? "border-accent"
                        : "border-border opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Overview, Options, Pricing & Order Controls */}
          <div className="space-y-6">
            {/* Desktop: title, price, and overview above quantity */}
            <div className="hidden lg:block">{titlePriceOverview}</div>

            {/* Smooth Framer Motion Quantity Slider */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="product-quantity-slider"
                  className="text-xs font-bold uppercase text-text-primary"
                >
                  Quantity
                </label>
                <motion.span
                  key={quantity}
                  initial={{ scale: 0.92, opacity: 0.7 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.12 }}
                  className="text-sm font-bold text-black tabular-nums"
                >
                  {quantity} {quantity === 1 ? "unit" : "units"}
                </motion.span>
              </div>

              <div className="relative flex items-center h-7 select-none">
                {/* Track + Framer Motion spring fill */}
                <div className="w-full h-1 rounded-full bg-border overflow-hidden pointer-events-none">
                  <motion.div
                    style={{
                      scaleX: smoothProgress,
                      transformOrigin: "0% 50%",
                    }}
                    className="h-full w-full bg-gray-400 via-10% will-change-transform"
                  />
                </div>

                {/* Native range input handles smooth pointer/keyboard/touch dragging */}
                <input
                  id="product-quantity-slider"
                  type="range"
                  min={minQuantity}
                  max={maxQuantity}
                  step={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  aria-label="Quantity"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />

                {/* Framer Motion animated thumb */}
                <motion.div
                  aria-hidden="true"
                  animate={{ left: `${normalizedProgress * 100}%` }}
                  transition={{
                    type: "spring",
                    stiffness: 600,
                    damping: 36,
                    mass: 0.25,
                  }}
                  className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-1.5 rounded-full bg-gray-700 border border-white shadow-md will-change-transform"
                />
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5 space-y-2 text-xs sm:text-sm">
              <div className="flex items-center justify-between text-text-secondary">
                <span className="text-sm">Item Subtotal ({quantity})</span>
                <span className="font-semibold text-shadow-neutral-400">
                  {formatNaira(totalPrice)}
                </span>
              </div>
              <div className="flex items-center justify-between text-text-secondary">
                <span className="text-sm">
                  30% Commitment Fee (Port Harcourt Orders)
                </span>
                <span className="font-semibold text-text-primary">
                  {formatNaira(depositAmount)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-border text-text-secondary">
                <span className="text-sm">
                  70% Balance on Delivery (Port Harcourt Only)
                </span>
                <span className="font-semibold text-accent">
                  {formatNaira(balanceAmount)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setOrderError(null);
                  setConfirmedOrder(null);
                  setOrderModalOpen(true);
                }}
                className="flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-xs md:text-sm font-semibold text-white hover:bg-accent-hover transition-colors cursor-pointer"
              >
                <span>Place an Order</span>
              </button>
              <Link
                href="#"
                className="inline-flex gap-1 items-center justify-center rounded-full border border-border bg-surface px-5 py-3.5 text-xs md:text-sm font-semibold text-text-primary hover:border-accent hover:text-accent transition-colors"
              >
                See Video
                <SquarePlay className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Full Product Details, How to Use & Specifications */}
        <section className="pt-12 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch">
            {product.description && product.description.length > 0 && (
              <div
                className={`rounded-3xl border border-border p-6 sm:p-7 ${cardGlowClass}`}
              >
                <div className="flex items-center justify-end gap-2">
                  <div className="flex h-12 w-12 md:h-14 md:w-14 bg-accent items-center justify-center rounded-full border border-border text-white">
                    <PackageSearch className="h-6 w-6" />
                  </div>
                </div>
                <h2 className="mt-3 md:text-lg text-base font-bold tracking-tight text-text-primary">
                  About The Product
                </h2>

                <p className="mt-4 text-xs md:text-sm leading-relaxed text-text-secondary">
                  {product.description ?? product.summary}
                </p>
              </div>
            )}
            <div
              className={`flex flex-col rounded-3xl border border-border p-6 sm:p-7 ${cardGlowClass}`}
            >
              <div className="flex items-center justify-end gap-2">
                <div className="flex h-12 w-12 md:h-14 md:w-14 bg-accent items-center justify-center rounded-full border border-border text-white">
                  <Rocket className="h-6 w-6" />
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between gap-4">
                <h2 className="min-w-0 text-base md:text-lg font-bold tracking-tight text-text-primary">
                  How to Use The Product
                </h2>
              </div>

              <div className="grid flex-1 items-center">
                {usageSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={false}
                    animate={{
                      opacity: index === currentStep ? 1 : 0,
                      y: index === currentStep ? 0 : 8,
                    }}
                    transition={{ duration: 0.18 }}
                    aria-hidden={index !== currentStep}
                    className={`col-start-1 row-start-1 ${
                      index === currentStep
                        ? ""
                        : "pointer-events-none select-none"
                    }`}
                  >
                    <p className="pt-1 text-xs md:text-sm leading-relaxed text-text-secondary">
                      {step}
                    </p>
                  </motion.div>
                ))}
              </div>
              <div className="flex justify-end shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveStep(currentStep - 1)}
                  disabled={currentStep === 0}
                  aria-label="Previous step"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-primary transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:text-text-primary cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStep(currentStep + 1)}
                  disabled={currentStep === usageSteps.length - 1}
                  aria-label="Next step"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-accent transition-colors disabled:cursor-not-allowed border border-border disabled:opacity-40 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch">
            <div
              className={`rounded-3xl border border-border p-6 sm:p-7 ${cardGlowClass}`}
            >
              <div className="flex items-center justify-end gap-2">
                <div className="flex h-12 w-12 md:h-14 md:w-14 bg-accent items-center justify-center rounded-full border border-border text-white">
                  <Package className="h-6 w-6" />
                </div>
              </div>
              <h2 className="mt-3 text-base md:text-lg font-bold tracking-tight text-text-primary">
                What Comes With It
              </h2>
              <ul className="mt-4 space-y-2.5 text-xs md:text-sm text-text-secondary leading-relaxed">
                {boxItems.map((entry) => (
                  <li key={entry} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-black shrink-0 mt-0.5" />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`rounded-3xl border border-border p-6 sm:p-7 ${cardGlowClass}`}
            >
              <div className="flex items-center justify-end gap-2">
                <div className="flex h-12 w-12 md:h-14 md:w-14 bg-accent items-center justify-center rounded-full border border-border text-white">
                  <SquarePen className="h-6 w-6" />
                </div>
              </div>
              <h2 className="mt-3 text-base md:text-lg font-bold tracking-tight text-text-primary">
                Care &amp; Delivery Notes
              </h2>
              <ul className="mt-4 space-y-2.5 text-xs md:text-sm text-text-secondary leading-relaxed">
                {careItems.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-black shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* More Products Section using ProductCard */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 pt-12">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary mb-6">
              Other Items You Might Like
            </h2>
            <RelatedProductsCarousel products={relatedProducts} />
          </section>
        )}
      </div>

      <AnimatePresence>
        {orderModalOpen && (
          <motion.div
            key="order-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
            onClick={() => {
              if (!submittingOrder) {
                setConfirmedOrder(null);
                setOrderModalOpen(false);
              }
            }}
          >
            <motion.div
              key="order-dialog"
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ type: "spring", stiffness: 460, damping: 32 }}
              className="w-full max-w-md rounded-3xl border border-border bg-surface p-6 text-text-primary shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                {confirmedOrder ? (
                  <motion.div
                    key="thank-you-view"
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -8 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="space-y-4 text-center py-2"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -25 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 520,
                        damping: 24,
                        delay: 0.08,
                      }}
                      className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white"
                    >
                      <Check className="h-6 w-6" />
                    </motion.div>

                    <div className="space-y-1">
                      <h2
                        id="order-modal-title"
                        className="text-lg font-bold tracking-tight text-text-primary"
                      >
                        Thank you, {confirmedOrder.name}!
                      </h2>
                      <p className="text-xs text-text-secondary">
                        Order #{confirmedOrder.orderNumber} is saved. Opening
                        WhatsApp...
                      </p>
                    </div>

                    <div className="flex items-center justify-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmedOrder(null);
                          setOrderModalOpen(false);
                        }}
                        className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-bg-primary px-4 text-xs font-semibold text-text-primary hover:bg-bg-secondary transition-colors cursor-pointer"
                      >
                        Close
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="order-form-view"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2
                          id="order-modal-title"
                          className="text-lg font-bold tracking-tight"
                        >
                          Complete Your Order
                        </h2>
                        <p className="mt-1 text-xs text-text-secondary">
                          {product.name} ({quantity}{" "}
                          {quantity === 1 ? "unit" : "units"}) -{" "}
                          <span className="font-semibold text-text-primary">
                            {formatNaira(totalPrice)}
                          </span>
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={submittingOrder}
                        onClick={() => {
                          setConfirmedOrder(null);
                          setOrderModalOpen(false);
                        }}
                        aria-label="Close order modal"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-text-secondary hover:text-text-primary transition-colors cursor-pointer disabled:opacity-50"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <form onSubmit={handleOrderSubmit} className="space-y-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="order-customer-name"
                          className="block text-xs font-semibold text-text-primary"
                        >
                          Full name
                        </label>
                        <input
                          id="order-customer-name"
                          type="text"
                          required
                          value={customerName}
                          disabled={submittingOrder}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Enter your name"
                          className="h-11 w-full rounded-xl border border-border bg-bg-primary px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-text-primary focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="order-customer-phone"
                          className="block text-xs font-semibold text-text-primary"
                        >
                          Phone number
                        </label>
                        <input
                          id="order-customer-phone"
                          type="tel"
                          required
                          value={customerPhone}
                          disabled={submittingOrder}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="e.g. 08012345678"
                          className="h-11 w-full rounded-xl border border-border bg-bg-primary px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-text-primary focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="order-customer-address"
                          className="block text-xs font-semibold text-text-primary"
                        >
                          Delivery address / LGA
                        </label>
                        <textarea
                          id="order-customer-address"
                          rows={3}
                          required
                          value={customerAddress}
                          disabled={submittingOrder}
                          onChange={(e) => setCustomerAddress(e.target.value)}
                          placeholder="Street, landmark, and LGA (e.g. Obio-Akpor / Port Harcourt)"
                          className="w-full rounded-xl border border-border bg-bg-primary p-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-text-primary focus:outline-none resize-none"
                        />
                      </div>

                      {orderError && (
                        <p className="text-xs font-medium text-red-600">
                          {orderError}
                        </p>
                      )}

                      <div className="flex items-center justify-end gap-2 pt-2">
                        <button
                          type="button"
                          disabled={submittingOrder}
                          onClick={() => {
                            setConfirmedOrder(null);
                            setOrderModalOpen(false);
                          }}
                          className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-bg-primary px-4 text-xs font-semibold text-text-primary hover:bg-bg-secondary transition-colors cursor-pointer disabled:opacity-50"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={submittingOrder}
                          className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-accent px-5 text-xs font-semibold text-white hover:bg-accent-hover transition-colors cursor-pointer disabled:opacity-60"
                        >
                          {submittingOrder && (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          )}
                          <span>
                            {submittingOrder ? "Saving..." : "Submit Order"}
                          </span>
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
