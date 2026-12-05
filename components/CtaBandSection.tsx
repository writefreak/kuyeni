"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import { STORE_INFO } from "../data/storeData";

export default function CtaBandSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Oversized image (-12% to +12% travel) keeps edges covered on mobile and desktop
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello KUYENI, I saw your store online and want to ask about an item.",
  )}`;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-16 text-white"
    >
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: parallaxY }}
        className="pointer-events-none absolute -inset-x-0 -inset-y-16 will-change-transform transform-gpu"
      >
        <img
          src="/order.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      <div aria-hidden="true" className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col  lg:items-center justify-between gap-8">
        <div className="max-w-xl flex flex-col text-center">
          <h2 className="text-2xl md:text-5xl font-bold tracking-tight">
            Ready to place an order <br /> from our collection?
          </h2>
          <p className="mt-3 text-white/80 text-xs md:text-sm leading-relaxed">
            Pick an item from our to lock in your 30% order slot from our
            verified collection. The remaining 70% is paid to the delivery rider
            when your order arrives.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
          <a
            href="#featured"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-accent hover:bg-accent-hover text-white font-semibold text-sm sm:text-base transition-colors"
          >
            <span>Explore our Goods</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          {/* <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-whatsapp hover:opacity-95 text-white font-semibold text-sm sm:text-base transition-opacity"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Ask on WhatsApp</span>
          </a> */}
        </div>
      </div>
    </section>
  );
}
