"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ExchangeRatesData } from "./rate-ticker";

const HOLD_DURATION = 18000;
const FADE_DURATION = 4;

const slides = [
  {
    image: "/mobile-hero.jpg",
    alt: "Customer unboxing verified everyday lifestyle and tech products from KUYENI",
  },
  {
    image: "/mob2.jpeg",
    alt: "Customer unboxing verified everyday lifestyle and tech products from KUYENI",
  },
  {
    image: "/mob3.jpeg",
    alt: "Customer unboxing verified everyday lifestyle and tech products from KUYENI",
  },
];

export default function MobileHero({ rates }: { rates: ExchangeRatesData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [baseIndex, setBaseIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.2,
  });

  const mediaY = useTransform(smoothProgress, [0, 1], ["0%", "14%"]);
  const contentY = useTransform(smoothProgress, [0, 1], ["0%", "-14%"]);

  useEffect(() => {
    const timer = setInterval(
      () => {
        setActiveIndex((current) => (current + 1) % slides.length);
      },
      HOLD_DURATION + FADE_DURATION * 1000,
    );

    return () => clearInterval(timer);
  }, []);

  const baseSlide = slides[baseIndex];
  const activeSlide = slides[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="relative flex flex-col border border-gray-50 bg-white pt-32 md:hidden"
    >
      <motion.div
        style={{ y: contentY }}
        className="mx-auto w-full max-w-md px-4"
      >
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
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
        className="relative isolate mt-3 aspect-4/5 max-h-105 w-full overflow-hidden bg-white"
      >
        <motion.div
          style={{ y: mediaY }}
          className="absolute -inset-y-12 inset-x-0 will-change-transform"
        >
          <Image
            src={baseSlide.image}
            alt=""
            fill
            priority
            quality={95}
            className="object-cover object-top"
            sizes="100vw"
          />

          <motion.div
            key={activeIndex}
            initial={{ opacity: activeIndex === baseIndex ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: FADE_DURATION, ease: "easeInOut" }}
            onAnimationComplete={() => setBaseIndex(activeIndex)}
            className="absolute inset-0"
          >
            <Image
              src={activeSlide.image}
              alt={activeSlide.alt}
              fill
              quality={95}
              className="object-cover object-top"
              sizes="100vw"
            />
          </motion.div>
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-32 bg-linear-to-b from-white via-white/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
