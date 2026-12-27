"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const linkListVariants = {
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
  hidden: {
    transition: { staggerChildren: 0.04, staggerDirection: -1 },
  },
};

const linkItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", mobileLabel: "Home", href: "/" },
    { label: "Categories", mobileLabel: "Categories", href: "#categories" },
    { label: "Featured", mobileLabel: "Featured", href: "#featured" },
    {
      label: "How Buying Works",
      mobileLabel: "How to Buy",
      href: "#how-it-works",
    },
  ];

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="absolute top-12 inset-x-0 z-40 px-4 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl md:max-w-3xl md:border-none border border-gray-400 mx-auto liquid-glass rounded-full px-3 py-2 md:py-1 flex items-center justify-between"
      >
        <a
          href="/"
          className="flex items-center gap-2.5 text-text-primary font-heading font-extrabold text-xl tracking-tight"
        >
          <div className="h-10 md:h-14 w-full">
            <img
              src="/yehkara.png"
              alt="yehkara Logo"
              className="h-full w-full object-cover"
            />
          </div>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium font-display text-text-secondary hover:text-text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="/products"
            className="inline-flex items-center justify-center text-sm font-semibold px-5 py-2.5 rounded-full bg-accent text-white hover:bg-accent-hover transition-colors"
          >
            Shop Now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="md:hidden p-2 rounded-full text-text-primary hover:bg-bg-secondary transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="md:hidden fixed inset-0 z-50 w-screen h-screen bg-bg-primary flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 pt-6">
              <a
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 text-text-primary font-heading font-extrabold text-xl tracking-tight"
              >
                <div className="h-12 w-auto">
                  <img
                    src="/yehkara.png"
                    alt="yehkara Logo"
                    className="h-full w-auto object-contain"
                  />
                </div>
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="p-2.5 rounded-full text-text-primary hover:bg-bg-secondary transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center px-6 pb-12">
              <motion.nav
                aria-label="Mobile Navigation"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={linkListVariants}
                className="flex flex-col items-center gap-9"
              >
                {navLinks.map((link) => (
                  <motion.div
                    key={link.href}
                    variants={linkItemVariants}
                    transition={{ duration: 0.3 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-3xl font-heading font-semibold text-text-primary hover:text-accent transition-colors duration-200"
                    >
                      {link.mobileLabel}
                    </a>
                  </motion.div>
                ))}

                <motion.div
                  variants={linkItemVariants}
                  transition={{ duration: 0.3 }}
                  className="pt-2"
                >
                  <a
                    href="/products"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center justify-center text-base font-semibold px-8 py-3.5 rounded-full bg-accent text-white hover:bg-accent-hover hover:-translate-y-1 transition-all duration-500"
                  >
                    Shop Now
                  </a>
                </motion.div>
              </motion.nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
