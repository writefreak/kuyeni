"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, PhoneCall, ShieldCheck } from "lucide-react";
import { ProductItem, STORE_INFO, formatNaira } from "../data/storeData";

interface OrderModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export default function OrderModal({ product, onClose }: OrderModalProps) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [quantity, setQuantity] = useState<1 | 2>(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!product) return null;

  const totalAmount = product.price * quantity;
  const payNowAmount = Math.round(totalAmount * STORE_INFO.depositPercentage);
  const riderBalanceAmount = totalAmount - payNowAmount;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) return;
    setIsSubmitted(true);
  };

  const resetAndClose = () => {
    setCustomerName("");
    setPhone("");
    setAddress("");
    setQuantity(1);
    setIsSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.22 }}
          className="relative w-full max-w-lg rounded-[var(--radius-lg)] bg-surface border border-border shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-bg-primary">
            <h3
              id="order-modal-title"
              className="text-lg font-bold text-text-primary"
            >
              {isSubmitted ? "Order Confirmation" : "Complete Your Order"}
            </h3>
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close order modal"
              className="p-1.5 rounded-full text-text-secondary hover:bg-border transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">
            {isSubmitted ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-whatsapp/15 text-whatsapp flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-extrabold text-text-primary">
                  Thank you, we will call you to confirm.
                </h4>
                <p className="text-sm text-text-secondary max-w-sm mx-auto leading-relaxed">
                  Your order for{" "}
                  <span className="font-semibold text-text-primary">
                    {quantity}x {product.name}
                  </span>{" "}
                  has been recorded. Keep your line{" "}
                  <span className="font-semibold text-text-primary">
                    {phone}
                  </span>{" "}
                  reachable for immediate dispatch confirmation.
                </p>

                <div className="p-4 rounded-xl bg-bg-primary border border-border text-left text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Order Total:</span>
                    <span className="font-bold text-text-primary">
                      {formatNaira(totalAmount)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">
                      Deposit to Pay Now (30%):
                    </span>
                    <span className="font-bold text-accent">
                      {formatNaira(payNowAmount)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">
                      Balance to Rider (70%):
                    </span>
                    <span className="font-semibold text-text-primary">
                      {formatNaira(riderBalanceAmount)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={resetAndClose}
                  className="w-full py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  Back to Store
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="p-4 rounded-xl bg-bg-primary border border-border">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-accent">
                        {product.category}
                      </p>
                      <h4 className="text-base font-bold text-text-primary">
                        {product.name}
                      </h4>
                    </div>
                    <span className="text-base font-extrabold font-heading text-text-primary">
                      {formatNaira(product.price)} / unit
                    </span>
                  </div>

                  <div className="mt-3 pt-3 border-t border-border text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-text-secondary">
                        Total ({quantity} {quantity === 1 ? "unit" : "units"}):
                      </span>
                      <span className="font-bold text-text-primary">
                        {formatNaira(totalAmount)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">
                        Pay Now (30% Deposit):
                      </span>
                      <span className="font-bold text-accent">
                        {formatNaira(payNowAmount)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">
                        Balance to Rider (70%):
                      </span>
                      <span className="font-semibold text-text-primary">
                        {formatNaira(riderBalanceAmount)}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-text-secondary mb-1.5">
                    Select Quantity
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {([1, 2] as const).map((qty) => (
                      <button
                        key={qty}
                        type="button"
                        onClick={() => setQuantity(qty)}
                        className={`py-2.5 px-4 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                          quantity === qty
                            ? "border-accent bg-accent-soft text-accent"
                            : "border-border bg-bg-primary text-text-primary hover:border-text-muted"
                        }`}
                      >
                        {qty} {qty === 1 ? "Unit" : "Units"}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-name"
                    className="block text-xs font-semibold text-text-secondary mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-xl bg-bg-primary border border-border text-sm text-text-primary focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-phone"
                    className="block text-xs font-semibold text-text-secondary mb-1.5"
                  >
                    Phone Number (For Call Confirmation)
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0803 123 4567"
                    className="w-full px-4 py-3 rounded-xl bg-bg-primary border border-border text-sm text-text-primary focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-address"
                    className="block text-xs font-semibold text-text-secondary mb-1.5"
                  >
                    Full Delivery Address & State
                  </label>
                  <textarea
                    id="order-address"
                    rows={2}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street address, landmark, city, and state"
                    className="w-full px-4 py-3 rounded-xl bg-bg-primary border border-border text-sm text-text-primary focus:outline-none focus:border-accent resize-none"
                  />
                </div>

                <div className="flex items-center gap-2 text-xs text-text-secondary bg-bg-primary p-3 rounded-xl border border-border">
                  <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                  <span>
                    Instant SMS & email notification dispatched to KUYENI upon
                    submission.
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>
                    Confirm Order ({formatNaira(payNowAmount)} Deposit)
                  </span>
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
