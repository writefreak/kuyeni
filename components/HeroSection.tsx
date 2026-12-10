"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

const SLIDE_INTERVAL = 6000;

const slides = [
  {
    desktopImage: "/hero4.png",
    mobileImage: "/mobile-hero.jpg",
    alt: "Customer unboxing verified everyday lifestyle and tech products from KUYENI",
  },
  {
    desktopImage: "/hero.jpg",
    mobileImage: "/mob1.jpg",
    alt: "Customer unboxing verified everyday lifestyle and tech products from KUYENI",
  },
  {
    desktopImage: "/hero3.jpg",
    mobileImage: "/mob2.jpg",
    alt: "Customer unboxing verified everyday lifestyle and tech products from KUYENI",
  },
];

export default function HeroSection() {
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
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, SLIDE_INTERVAL);

    return () => clearInterval(timer);
  }, []);

  const baseSlide = slides[baseIndex];
  const activeSlide = slides[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="md:block hidden relative pb-14 md:pb-0 "
    >
      <div className="relative min-h-[64svh] sm:min-h-[70svh] md:min-h-dvh flex flex-col md:overflow-hidden bg-[#fffff8]">
        {/* Clipped background wrapper so the parallax image never spills below the hero boundary while the overlapping card can */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            style={{ y: mediaY }}
            className="absolute -inset-y-12 inset-x-0 will-change-transform"
          >
            <Image
              src={baseSlide.mobileImage}
              alt=""
              fill
              priority
              quality={95}
              className="object-cover object-top md:hidden"
              sizes="100vw"
            />
            <Image
              src={baseSlide.desktopImage}
              alt=""
              fill
              priority
              quality={95}
              className="hidden md:block object-cover"
              sizes="100vw"
            />

            <motion.div
              key={activeIndex}
              initial={{ opacity: activeIndex === baseIndex ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              onAnimationComplete={() => setBaseIndex(activeIndex)}
              className="absolute inset-0"
            >
              <Image
                src={activeSlide.mobileImage}
                alt={activeSlide.alt}
                fill
                quality={95}
                className="object-cover object-top md:hidden"
                sizes="100vw"
              />
              <Image
                src={activeSlide.desktopImage}
                alt={activeSlide.alt}
                fill
                quality={95}
                className="hidden md:block object-cover"
                sizes="100vw"
              />
            </motion.div>
          </motion.div>

          {/* Mobile bottom-to-top gradient behind the lower area and card */}
          <div
            aria-hidden="true"
            className="md:hidden absolute inset-0 bg-linear-to-t from-[#fffff8] from-15% via-[#fffff8]/70 via-45% to-transparent to-75%"
          />

          {/* Desktop horizontal fade (untouched) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0 bg-linear-to-r from-[#fffff8] from-25% via-[#fffff8]/70 via-42% to-transparent to-62%"
          />
        </div>

        <motion.div
          style={{ y: contentY }}
          className="relative z-20 flex-1 flex flex-col justify-end md:block w-full max-w-6xl mx-auto px-5 sm:px-8 md:px-12 pb-0 md:py-6 pt-20 sm:pt-24 md:pt-32 2xl:pt-48 transform-gpu backface-hidden"
        >
          {/* <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pb-4 flex items-center gap-2 text-[13.5px] text-neutral-800"
          >
            <span className="bg-accent/15 p-2 px-3 rounded-full font-medium border-accent">
              Making Lifestyle an Aura
            </span>
          </motion.p> */}
          <motion.div
            initial={{ opacity: 0, y: 44, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4 md:block max-w-2xl text-neutral-900"
          >
            <motion.h1
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.68,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="md:text-[56px] text-3xl max-w-lg font-extrabold leading-[1.12] tracking-tight"
            >
              Premium Lifestyle Essentials Crafted for <br className="hidden" />{" "}
              Modern Living
            </motion.h1>

            {/* White card straddling the bottom edge on mobile only, transparent wrapper on desktop */}
            <div className="translate-y-1/2 md:translate-y-0 bg-white md:bg-transparent rounded-2xl md:rounded-none p-5 md:p-0 shadow-md border border-neutral-900/8 md:border-none md:shadow-none">
              <motion.p
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.64,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="md:mt-4 text-xs md:text-sm text-neutral-700 leading-relaxed max-w-sm md:max-w-md"
              >
                Shop gadgets, wristwatches, blenders and other daily essentials.
                Pay 30% for orders within Port Harcourt to confirm your order
                and settle the remaining 70% when the rider arrives.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.32,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-4 md:mt-7 flex flex-wrap md:flex-row items-center gap-2.5 md:gap-3.5"
              >
                <div>
                  <a
                    href="#featured"
                    className="inline-flex items-center gap-2 py-3 px-4 md:px-6 md:py-3.5 rounded-full bg-accent hover:bg-accent-hover text-white font-semibold text-base transition-colors"
                  >
                    <span className="md:text-sm text-xs">
                      Explore Our Goods
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
                <div>
                  <a
                    href="#categories"
                    className="inline-flex items-center gap-2 py-2.5 px-4 md:px-6 md:py-3.5 rounded-full border border-neutral-900/20 text-neutral-900 font-medium text-base hover:bg-neutral-900/5 transition-colors"
                  >
                    <span className="md:text-sm text-xs">View Categories</span>
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
