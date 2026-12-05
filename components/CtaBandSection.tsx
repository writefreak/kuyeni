"use client";

import { MessageCircle, ArrowRight } from "lucide-react";
import { STORE_INFO } from "../data/storeData";

export default function CtaBandSection() {
  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello KUYENI, I saw your store online and want to ask about an item.",
  )}`;

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto rounded-[var(--radius-lg)] bg-text-primary text-white p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-xl">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
            Ready to place your order or ask a quick question?
          </h2>
          <p className="mt-3 text-white/80 text-base leading-relaxed">
            Pick an item from our featured catalog to lock in your 30% order
            slot, or message our support line on WhatsApp for live product
            videos.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
          <a
            href="#featured"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-accent hover:bg-accent-hover text-white font-semibold text-sm sm:text-base transition-colors"
          >
            <span>Order Featured Goods</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-whatsapp hover:opacity-95 text-white font-semibold text-sm sm:text-base transition-opacity"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
