"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const SLIDE_INTERVAL = 6000;

const slides = [
  {
    desktopImage: "/hero.jpg",

    alt: "Customer unboxing verified everyday lifestyle and tech products from KUYENI",
  },
  {
    desktopImage: "/hero3.jpg",

    alt: "Customer unboxing verified everyday lifestyle and tech products from KUYENI",
  },
  {
    desktopImage: "/hero4.png",

    alt: "Customer unboxing verified everyday lifestyle and tech products from KUYENI",
  },
];

export default function TestHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [baseIndex, setBaseIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, SLIDE_INTERVAL);

    return () => clearInterval(timer);
  }, []);

  const baseSlide = slides[baseIndex];
  const activeSlide = slides[activeIndex];
  const isInitialSlide = activeIndex === baseIndex;

  return (
    <section className="bg-white">
      <div className="w-full max-w-6xl mx-auto px-6 md:px-12 pt-28 pb-12 md:pb-0 md:pt-25 2xl:pt-27 md:min-h-dvh grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 44, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md md:max-w-xl text-neutral-900"
        >
          <motion.h1
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.68,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-extrabold leading-[1.12] tracking-tight"
          >
            Premium Lifestyle Essentials Crafted for{" "}
            <br className="md:block hidden" /> Modern Living
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.64,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-4 text-xs md:text-base text-neutral-700 leading-relaxed max-w-xl md:max-w-md"
          >
            Shop kitchen blenders, wristwatches, gadgets and other daily
            essentials. Pay 30% to confirm your order and settle the remaining
            70% when the rider arrives.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-7 flex flex-wrap items-center gap-2 md:gap-3.5"
          >
            <a
              href="#featured"
              className="inline-flex items-center gap-2 md:px-6 px-4 py-2.5
               md:py-3.5 rounded-full bg-accent hover:bg-accent-hover text-white font-semibold text-xs sm:text-base transition-colors"
            >
              <span>Explore Our Goods</span>
              <ArrowRight className="md:w-4 md:h-4 h-3 w-3" />
            </a>
            <a
              href="#categories"
              className="inline-flex items-center gap-2  md:px-6 px-4 py-2.5
               md:py-3.5  rounded-full border border-neutral-900/20 text-neutral-900 font-medium text-xs sm:text-base hover:bg-neutral-900/5 transition-colors"
            >
              <span>View Categories</span>
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full aspect-[4/5] sm:aspect-[4/3] md:aspect-auto md:h-[min(640px,80dvh)] rounded-3xl overflow-hidden bg-neutral-200"
        >
          <Image
            src={baseSlide.desktopImage}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="50vw"
          />
          <motion.div
            key={activeIndex}
            initial={{
              clipPath: isInitialSlide
                ? "inset(0% 0% 0% 0%)"
                : "inset(50% 0% 50% 0%)",
            }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
            onAnimationComplete={() => setBaseIndex(activeIndex)}
            className="absolute inset-0"
          >
            <motion.div
              initial={{ scale: isInitialSlide ? 1 : 1.18 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={activeSlide.desktopImage}
                alt={activeSlide.alt}
                fill
                className="object-cover"
                sizes="50vw"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
