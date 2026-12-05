"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, CheckCircle2 } from "lucide-react";
import { STORE_INFO, formatNaira, type ProductItem } from "../data/storeData";

interface OrderModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

interface OrderDialogProps {
  product: ProductItem;
  onClose: () => void;
}

const MAX_QUANTITY = 10;
const DESKTOP_QUERY = "(min-width: 768px)";

const hiddenScrollbar =
  "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden overscroll-contain";

const fieldClass =
  "w-full px-4 py-3 rounded-xl bg-bg-primary border border-border text-base sm:text-sm text-text-primary focus:outline-none focus:border-accent";

const sliderClass =
  "relative w-full h-5 appearance-none bg-transparent cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-accent [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-accent";

function subscribeToViewport(onChange: () => void) {
  const media = window.matchMedia(DESKTOP_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useIsDesktop() {
  return useSyncExternalStore(
    subscribeToViewport,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false,
  );
}

export default function OrderModal({ product, onClose }: OrderModalProps) {
  return (
    <AnimatePresence>
      {product && (
        <OrderDialog key={product.id} product={product} onClose={onClose} />
      )}
    </AnimatePresence>
  );
}

function OrderDialog({ product, onClose }: OrderDialogProps) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const isDesktop = useIsDesktop();

  const total = product.price * quantity;
  const deposit = Math.round(total * STORE_INFO.depositPercentage);
  const balance = total - deposit;
  const progress = ((quantity - 1) / (MAX_QUANTITY - 1)) * 100;
  const hidden = isDesktop
    ? { opacity: 0, scale: 0.96 }
    : { opacity: 1, y: "100%" };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) return;
    setIsSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-6 bg-black/55 backdrop-blur-xs"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        initial={hidden}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={hidden}
        transition={{ duration: 0.25, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex flex-col w-full max-h-[92dvh] md:max-w-4xl md:h-[40rem] rounded-t-3xl md:rounded-3xl bg-surface overflow-hidden shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-20 flex items-center justify-center size-9 rounded-full liquid-glass text-text-primary cursor-pointer"
        >
          <X className="size-4" />
        </button>

        <div
          className={`flex-1 min-h-0 overflow-y-auto md:flex md:overflow-hidden ${hiddenScrollbar}`}
        >
          <div className="relative aspect-[4/3] md:aspect-auto md:w-1/2 shrink-0">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 767px) 100vw, 448px"
            />
            {product.badge && (
              <span className="absolute top-3 left-3 liquid-glass text-xs font-semibold text-text-primary px-3 py-1 rounded-full">
                {product.badge}
              </span>
            )}
          </div>

          <div className={`md:w-1/2 md:overflow-y-auto ${hiddenScrollbar}`}>
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center gap-4 p-8 text-center md:h-full">
                <CheckCircle2 className="size-12 text-whatsapp" />
                <h2 className="text-2xl font-bold text-text-primary">
                  Thank you, we will call you to confirm.
                </h2>
                <p className="text-sm text-text-secondary">
                  {quantity} × {product.name}. Your deposit is{" "}
                  {formatNaira(deposit)}.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  Back to Store
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="p-5 md:p-7 space-y-6">
                  <div className="md:pr-8">
                    <h2 className="text-xl md:text-2xl font-bold text-balance text-text-primary">
                      {product.name}
                    </h2>
                    <p className="mt-1 text-2xl font-extrabold font-heading text-text-primary">
                      {formatNaira(product.price)}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-pretty text-text-secondary">
                      {product.summary}
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {product.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-text-secondary"
                      >
                        <Check className="size-4 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div>
                    <div className="flex items-center justify-between text-sm font-semibold text-text-primary">
                      <label htmlFor="order-quantity">Quantity</label>
                      <span>{quantity}</span>
                    </div>
                    <div className="relative mt-3 flex items-center">
                      <div className="absolute inset-x-0 h-1.5 rounded-full bg-border overflow-hidden">
                        <div
                          className="h-full bg-accent"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <input
                        id="order-quantity"
                        type="range"
                        min={1}
                        max={MAX_QUANTITY}
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className={sliderClass}
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <input
                      type="text"
                      required
                      autoComplete="name"
                      aria-label="Full name"
                      placeholder="Full name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className={fieldClass}
                    />
                    <input
                      type="tel"
                      required
                      autoComplete="tel"
                      aria-label="Phone number"
                      placeholder="Phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={fieldClass}
                    />
                    <textarea
                      rows={2}
                      required
                      autoComplete="street-address"
                      aria-label="Delivery address and state"
                      placeholder="Delivery address and state"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className={`${fieldClass} resize-none`}
                    />
                  </div>
                </div>

                <div className="sticky bottom-0 p-4 md:px-7 border-t border-border bg-surface">
                  <div className="flex justify-between text-sm text-text-secondary">
                    <span>Total</span>
                    <span className="font-bold text-text-primary">
                      {formatNaira(total)}
                    </span>
                  </div>
                  <div className="mt-1 flex justify-between text-sm text-text-secondary">
                    <span>Pay rider on delivery</span>
                    <span>{formatNaira(balance)}</span>
                  </div>
                  <button
                    type="submit"
                    className="mt-3 w-full py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold text-sm transition-colors cursor-pointer"
                  >
                    Order with {formatNaira(deposit)} deposit
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
