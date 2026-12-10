"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const SLIDE_INTERVAL = 5500;

const slides = [
  {
    image: "/mob1.jpg",
    alt: "Customer unboxing verified everyday lifestyle and tech products from KUYENI",
  },
  {
    image: "/mob2.jpg",
    alt: "Customer unboxing verified everyday lifestyle and tech products from KUYENI",
  },
  {
    image: "/mobile-hero.jpg",
    alt: "Customer unboxing verified everyday lifestyle and tech products from KUYENI",
  },
];

export default function MobileHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, SLIDE_INTERVAL);

    return () => clearInterval(timer);
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      className="border border-gray-50 bg-white pt-32 pb-24 md:hidden"
    >
      <div className="mx-auto w-full max-w-md px-4">
        {/* <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-2 pb-5 text-xs text-neutral-800"
        >
          <span className="rounded-full bg-accent/15 p-1.5 px-2.5">
            Making Lifestyle an Aura
          </span>
        </motion.p> */}

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-3xl font-extrabold leading-[1.14] tracking-tight text-neutral-900"
        >
          Premium Lifestyle Essentials Crafted for Modern Living
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 max-w-sm text-xs leading-relaxed text-neutral-600 sm:text-sm"
        >
          Shop kitchen blenders, wristwatches, gadgets and other daily
          essentials. Pay 30% to confirm your order and settle the remaining 70%
          when the rider arrives.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5.5 flex flex-wrap items-center gap-2.5"
        >
          <a
            href="#featured"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-accent-hover sm:text-sm"
          >
            <span>Explore Our Goods</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href="#categories"
            className="inline-flex items-center justify-center rounded-full border border-neutral-900/20 px-5 py-3 text-xs font-medium text-neutral-900 transition-colors hover:bg-neutral-900/5 sm:text-sm"
          >
            View Categories
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
        className="relative isolate mt-3 aspect-4/5 max-h-105 w-full overflow-hidden rounded-b-2xl bg-white"
      >
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;

          return (
            <div
              key={slide.image}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-[opacity,transform,scale] duration-1600 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                isActive
                  ? "z-1 scale-100 opacity-100"
                  : "pointer-events-none z-0 scale-[1.03] opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover object-top"
              />
            </div>
          );
        })}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-2 h-32 bg-linear-to-b from-white via-white/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
