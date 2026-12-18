"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { STORE_INFO } from "../data/storeData";

const WHATSAPP_MESSAGE =
  "Hello KUYENI, I need assistance with placing an order.";

export default function FloatingWhatsAppButton() {
  const [expanded, setExpanded] = useState(false);

  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE,
  )}`;

  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!expanded) {
      event.preventDefault();
      setExpanded(true);
    }
  }

  return (
    <motion.a
      layout
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with KUYENI on WhatsApp"
      onClick={handleClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.92 }}
      className={`fixed bottom-4 right-4 z-40 flex h-11 items-center overflow-hidden rounded-full bg-whatsapp text-white shadow-md sm:bottom-6 sm:right-6 sm:h-12 ${
        expanded ? "px-3.5" : "w-11 justify-center sm:w-12"
      }`}
    >
      <MessageCircle className="h-5 w-5 shrink-0" />

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.span
            key="label"
            initial={{ opacity: 0, width: 0, marginLeft: 0 }}
            animate={{ opacity: 1, width: "auto", marginLeft: 8 }}
            exit={{ opacity: 0, width: 0, marginLeft: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="whitespace-nowrap text-xs font-semibold sm:text-sm"
          >
            WhatsApp
          </motion.span>
        )}
      </AnimatePresence>
    </motion.a>
  );
}
