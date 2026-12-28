"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ChevronLeft, MessageCircle, ShoppingCart } from "lucide-react";
import { STORE_INFO } from "../data/storeData";

const WHATSAPP_MESSAGE =
  "Hello YECARA, I need assistance with placing an order.";
const CART_COUNT_KEY = "yecara_cart_count";

export default function FloatingWhatsAppButton() {
  const router = useRouter();
  const [trayOpen, setTrayOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const saved = Number(localStorage.getItem(CART_COUNT_KEY) ?? "0");
    if (!Number.isNaN(saved) && saved > 0) {
      setCartCount(saved);
    }
  }, []);

  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE,
  )}`;

  function handleCartClick() {
    const nextCount = cartCount + 1;
    setCartCount(nextCount);
    localStorage.setItem(CART_COUNT_KEY, String(nextCount));
    router.push("/products");
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
        <div className="relative">
          <div className="flex flex-row items-center overflow-hidden rounded-full border border-border/70 bg-bg-primary/95 p-1 shadow-lg backdrop-blur-md">
            <AnimatePresence initial={false}>
              {trayOpen && (
                <motion.div
                  key="whatsapp-slot"
                  initial={{ width: 0, marginRight: 0 }}
                  animate={{ width: "auto", marginRight: 4 }}
                  exit={{ width: 0, marginRight: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 34,
                    mass: 0.7,
                  }}
                  className="overflow-hidden shrink-0"
                >
                  <motion.a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with YECARA on WhatsApp"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.92 }}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-whatsapp text-white shadow-sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </motion.a>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              type="button"
              onClick={handleCartClick}
              aria-label={`View cart (${cartCount} items) and go to products`}
              animate={{ scale: [1, 1.14, 1, 1] }}
              transition={{
                duration: 2.2,
                times: [0, 0.2, 0.42, 1],
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.92 }}
              className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-white shadow-sm transition-colors hover:bg-accent-hover"
            >
              <ShoppingCart className="h-4 w-4" />
            </motion.button>

            <motion.button
              type="button"
              onClick={() => setTrayOpen((prev) => !prev)}
              aria-expanded={trayOpen}
              aria-label={
                trayOpen
                  ? "Collapse quick actions tray"
                  : "Expand quick actions tray"
              }
              whileTap={{ scale: 0.9 }}
              className="ml-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text-primary"
            >
              <motion.span
                animate={{ rotate: trayOpen ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 450, damping: 28 }}
                className="flex items-center justify-center"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </motion.span>
            </motion.button>
          </div>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-800 px-1 text-[10px] font-bold leading-none text-white ring-1 ring-white tabular-nums"
          >
            {cartCount}
          </span>
        </div>
      </div>
    </MotionConfig>
  );
}
