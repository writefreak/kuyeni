"use client";

import { useState } from "react";
import { Menu, X, MessageCircle, ShoppingBag } from "lucide-react";
import { STORE_INFO } from "../data/storeData";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Categories", href: "#categories" },
    { label: "Featured Goods", href: "#featured" },
    { label: "How Buying Works", href: "#how-it-works" },
    { label: "Contact", href: "#contact" },
  ];

  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello KUYENI, I would like to make an inquiry about a product.",
  )}`;

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto liquid-glass rounded-full px-5 py-3 md:py-2 flex items-center justify-between"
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
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden max-w-6xl mx-auto mt-2 liquid-glass rounded-2xl p-5 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-base font-medium text-text-primary py-1"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-border flex flex-col sm:flex-row gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-sm font-medium px-4 py-3 rounded-xl border border-border bg-surface text-text-primary"
            >
              <MessageCircle className="w-4 h-4 text-whatsapp" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="#featured"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center text-sm font-semibold px-5 py-3 rounded-xl bg-accent text-white"
            >
              Browse Products
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
