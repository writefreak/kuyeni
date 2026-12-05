"use client";

import { motion } from "framer-motion";
import { PlaySquare, ClipboardCheck, PhoneCall, PackageCheck } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Pick a Category and Watch the Video",
    description:
      "Browse any of our 9 departments, open the product you want, and watch a real demonstration showing how it works.",
    icon: PlaySquare,
  },
  {
    step: "02",
    title: "Fill the Quick Order Form",
    description:
      "Enter your name, phone number, delivery address, and choose quantity 1 or 2. Your 30% deposit and rider balance calculate automatically.",
    icon: ClipboardCheck,
  },
  {
    step: "03",
    title: "Receive Immediate Confirmation Call",
    description:
      "As soon as you submit your order, our dispatch desk gets notified and calls your phone line to verify your delivery location.",
    icon: PhoneCall,
  },
  {
    step: "04",
    title: "Inspect and Pay 70% to Rider",
    description:
      "Your package arrives at your doorstep. Confirm your item in good condition and pay the remaining 70% balance to the rider.",
    icon: PackageCheck,
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
            What We Do and How You Order
          </h2>
          <p className="mt-3 text-text-secondary text-base leading-relaxed">
            KUYENI connects buyers with practical, tested products across home, tech, auto, and personal lifestyle without guesswork or hidden charges.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="p-6 rounded-[var(--radius-md)] bg-surface border border-border flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-accent-soft text-accent flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-bold font-heading text-text-muted">
                      Step {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
