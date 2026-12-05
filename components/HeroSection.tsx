"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, ShieldCheck, Truck } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="relative min-h-[560px] sm:min-h-[620px] rounded-[var(--radius-lg)] overflow-hidden flex items-end">
          <Image
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1800&q=85"
            alt="Customer unboxing verified everyday lifestyle and tech products from KUYENI"
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/45"
          />

          <div className="relative z-10 w-full p-6 sm:p-10 lg:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="max-w-2xl text-white"
            >
              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.12] tracking-tight">
                Practical everyday products tested on video before you pay.
              </h1>
              <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
                Shop kitchen blenders, wristwatches, car gadgets, wellness tools, kicks, and daily essentials on KUYENI.COM. Pay 30% to confirm your order and settle the remaining 70% when the rider arrives.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#featured"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-accent hover:bg-accent-hover text-white font-semibold text-sm sm:text-base transition-colors"
                >
                  <span>Explore Featured Goods</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#categories"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full liquid-glass-dark-overlay text-white font-medium text-sm sm:text-base hover:bg-white/20 transition-colors"
                >
                  <span>View All 9 Categories</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
              className="liquid-glass rounded-2xl p-5 max-w-sm w-full text-text-primary"
            >
              <div className="flex flex-col gap-3.5">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-accent-soft text-accent flex items-center justify-center shrink-0">
                    <PlayCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Real Video Demos</p>
                    <p className="text-xs text-text-secondary mt-0.5">
                      Watch how every item works before placing an order.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-accent-soft text-accent flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">30% Deposit Structure</p>
                    <p className="text-xs text-text-secondary mt-0.5">
                      Confirm dispatch with 30% now and pay 70% to the rider.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-accent-soft text-accent flex items-center justify-center shrink-0">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Instant Call Confirmation</p>
                    <p className="text-xs text-text-secondary mt-0.5">
                      Our team calls immediately after your order is logged.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
