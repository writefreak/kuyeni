"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, MessageCircle, ArrowUpRight } from "lucide-react";
import { STORE_INFO } from "../data/storeData";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Categories", href: "#categories" },
    { label: "Featured", href: "#featured" },
    { label: "How Buying Works", href: "#how-it-works" },
  ];

  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello KUYENI, I would like to make an inquiry about a product.",
  )}`;

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl md:max-w-4xl mx-auto liquid-glass rounded-full px-5 py-3 md:py-2 flex items-center justify-between"
      >
        <a
          href="#"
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
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full border border-border bg-surface/80 text-text-primary hover:border-whatsapp hover:text-whatsapp transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-whatsapp" />
            <span>WhatsApp</span>
          </a>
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
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="md:hidden p-2 rounded-full text-text-primary hover:bg-bg-secondary transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="md:hidden fixed inset-0 z-50 bg-bg-primary flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between">
              <a
                href="#"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 text-text-primary font-heading font-extrabold text-xl tracking-tight"
              >
                <div className="h-10 w-auto">
                  <img
                    src="/kuyeni.png"
                    alt="Kuyeni Logo"
                    className="h-full w-auto object-contain"
                  />
                </div>
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="p-2.5 rounded-full bg-bg-secondary text-text-primary hover:bg-border transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-3.5 border-b border-border text-2xl font-heading font-bold text-text-primary hover:text-accent transition-colors"
                >
                  <span>
                    <span className="text-xs font-body font-semibold text-text-muted mr-3">
                      0{index + 1}
                    </span>
                    {link.label}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-text-muted" />
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 text-base font-medium px-5 py-3.5 rounded-full border border-border bg-surface text-text-primary hover:border-whatsapp hover:text-whatsapp transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-whatsapp" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href="#featured"
                onClick={() => setMenuOpen(false)}
                className="w-full inline-flex items-center justify-center text-base font-semibold px-5 py-3.5 rounded-full bg-accent text-white hover:bg-accent-hover transition-colors"
              >
                Browse Products
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
