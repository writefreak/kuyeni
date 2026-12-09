"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  LayoutGrid,
  ClipboardCheck,
  PhoneCall,
  PackageCheck,
} from "lucide-react";

const STEPS = [
  {
    title: "Choose a Product",
    description:
      "Browse our products page and click the card to see the product's details including its price, description, and key features",
    icon: LayoutGrid,
  },
  {
    title: "Fill the Quick Order Form",
    description:
      "Choose your quantity, then enter your name, phone number, and delivery address. Port Harcourt only: 30% deposit and rider balance calculate automatically.",
    icon: ClipboardCheck,
  },
  {
    title: "Receive Immediate Confirmation Call",
    description:
      "As soon as you submit your order, we get notified and call your phone line to verify your delivery location.",
    icon: PhoneCall,
  },
  {
    title: "Inspect and Make Payment",
    description:
      "Your package arrives at your doorstep. Check your item's condition, then pay the remaining 70% to the rider (Port Harcourt orders only).",
    icon: PackageCheck,
  },
];

export default function HowItWorksSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="how-it-works"
      className="py-24 md:py-28 md:pb-32 px-4 md:px-14"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
            How to Order from KUYENI
          </h2>
          <p className="mt-3 text-text-secondary text-xs md:text-base leading-relaxed">
            KUYENI connects buyers with practical, tested products across home,
            tech, auto, and personal lifestyle without guesswork or hidden
            charges.
          </p>
        </div>

        <ol className="grid gap-6 lg:grid-cols-4">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const delay = reduceMotion ? 0 : index * 0.18;

            return (
              <motion.li
                key={step.title}
                initial={reduceMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                className="relative flex"
              >
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 48, scale: 0.96 },
                    show: { opacity: 1, y: 0, scale: 1 },
                  }}
                  transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                    delay,
                  }}
                  className="group flex-1 drop-shadow-[0_2px_2px_rgba(0,0,0,0.04)]"
                >
                  <div className="relative h-full transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="notch-card flex h-full min-h-56 flex-col justify-start rounded-3xl bg-[#FCFCFB] bg-linear-to-br from-accent/8 via-transparent to-accent/5 p-6 pt-16">
                      <h3 className="mb-2 text-base font-bold tracking-tight text-balance text-text-primary">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-text-secondary">
                        {step.description}
                      </p>
                    </div>

                    <motion.div
                      aria-hidden="true"
                      variants={{
                        hidden: { scale: 0, rotate: -45 },
                        show: { scale: 1, rotate: 0 },
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 18,
                        delay: delay + 0.3,
                      }}
                      className="absolute right-2 top-2 grid size-12 place-items-center rounded-2xl bg-accent text-white"
                    >
                      <Icon className="size-6" strokeWidth={1.75} />
                    </motion.div>
                  </div>
                </motion.div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
