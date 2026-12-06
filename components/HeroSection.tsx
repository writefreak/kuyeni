"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight, PlayCircle, ShieldCheck, Truck } from "lucide-react";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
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

  return (
    <section ref={sectionRef} className="">
      <div className="relative min-h-[520px] md:min-h-dvh overflow-hidden ">
        <motion.div
          style={{ y: mediaY }}
          className="absolute -inset-y-12 inset-x-0 transform-gpu backface-hidden"
        >
          <Image
            src="/hero2.jpg"
            alt="Customer unboxing verified everyday lifestyle and tech products from KUYENI"
            fill
            priority
            className="object-cover object-top md:hidden brightness-75 opacity-80"
            sizes="100vw"
          />
          <Image
            src="/hero.jpg"
            alt="Customer unboxing verified everyday lifestyle and tech products from KUYENI"
            fill
            priority
            className="object-cover hidden md:block "
            sizes="100vw"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="absolute inset-0 hidden md:block md:bg-linear-to-r from-black/85 via-black/60 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute md:hidden inset-0 bg-black/60 md:bg-linear-to-r from-black/85 via-black/60 to-transparent"
        />

        <motion.div
          style={{ y: contentY }}
          className="relative z-10 w-full max-w-6xl mx-auto p-6 md:px-12 flex flex-col pt-32 2xl:pt-48 transform-gpu backface-hidden"
        >
          <motion.div
            initial={{ opacity: 0, y: 44, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="md:max-w-2xl max-w-md text-white"
          >
            <motion.h1
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.68,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-3xl md:text-[58px] md:max-w-full max-w-sm font-extrabold leading-[1.12] tracking-tight"
            >
              Premium Lifestyle Essentials for <br className="" /> Modern Living
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.64,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 text-xs md:text-sm text-white/90 leading-relaxed md:max-w-md max-w-xl"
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
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#featured"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-accent hover:bg-accent-hover text-white font-semibold text-sm sm:text-base transition-colors"
              >
                <span>Explore Our Goods</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#categories"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full liquid-glass-dark-overlay text-white font-medium text-sm sm:text-base hover:bg-white/20 transition-colors"
              >
                <span>View Categories</span>
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
