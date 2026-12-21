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
        className="pointer-events-none absolute inset-x-0 -inset-y-16 transform-gpu will-change-transform"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/order.jpg"
          className="h-full w-full object-cover object-center"
        >
          <source src="/order2.mp4" type="video/mp4" />
        </video>
      </motion.div>

      <div aria-hidden="true" className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-between gap-8">
        <div className="max-w-xl flex flex-col text-center">
          <h2 className="text-2xl md:text-5xl font-bold tracking-tight">
            Ready to place an order <br /> from our collection?
          </h2>
          <p className="mt-3 text-white/80 text-xs md:text-sm leading-relaxed">
            Pick an item from our verified collection. For orders in Port
            Harcourt, pay 30% to lock in your slot, and the remaining 70% goes
            to the delivery rider on arrival.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3.5 shrink-0">
          <a
            href="#featured"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3.5 rounded-full bg-accent hover:bg-accent-hover text-white font-semibold text-xs sm:text-base transition-colors"
          >
            <span>Explore our Goods</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
