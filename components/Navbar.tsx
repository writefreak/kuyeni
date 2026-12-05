"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const menuVariants = {
  hidden: {
    opacity: 0,
    y: -10,
    scale: 0.98,
    transition: {
      duration: 0.18,
      ease: [0.22, 1, 0.36, 1] as const,
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.24,
      ease: [0.22, 1, 0.36, 1] as const,
      staggerChildren: 0.05,
      delayChildren: 0.04,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: -6 },
  visible: { opacity: 1, y: 0 },
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const navLinks = [
    { label: "Categories", href: "#categories" },
    { label: "Featured", href: "#featured" },
    { label: "How Buying Works", href: "#how-it-works" },
  ];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6 lg:px-8"
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl md:max-w-3xl mx-auto liquid-glass rounded-full px-5 py-3 md:py-2 flex items-center justify-between"
      >
        <a
          href="/"
          className="flex items-center gap-2.5 text-text-primary font-heading font-extrabold text-xl tracking-tight"
        >
          <div className="h-10 md:h-12 w-full">
            <img
              src="/kuyeni.png"
              alt="Kuyeni Logo"
              className="h-full w-full object-cover"
            />
          </div>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#featured"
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
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={menuVariants}
            className="md:hidden mt-2.5 max-w-6xl mx-auto liquid-glass rounded-3xl p-4 shadow-lg border border-border/60 origin-top"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <motion.div key={link.href} variants={itemVariants}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-3 rounded-2xl text-base font-medium text-text-primary hover:bg-bg-secondary hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </motion.div>
              ))}

              <motion.div variants={itemVariants} className="pt-2">
                <a
                  href="#featured"
                  onClick={() => setMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center text-sm font-semibold px-5 py-3 rounded-full bg-accent text-white hover:bg-accent-hover transition-colors"
                >
                  Shop Now
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
