"use client";

import { useState, useEffect, useRef, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import {
  SearchProductResult,
  searchProductsAction,
} from "../app/actions/search-products-action";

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
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchProductResult[]>([]);
  const [isPending, startTransition] = useTransition();
  const inputRef = useRef<HTMLInputElement>(null);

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
    document.body.style.overflow = menuOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    inputRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen]);

  useEffect(() => {
    const trimmed = query.trim();
    if (!searchOpen || !trimmed) {
      setResults([]);
      return;
    }

    let cancelled = false;
    const timer = setTimeout(() => {
      startTransition(async () => {
        const rows = await searchProductsAction(trimmed);
        if (!cancelled) setResults(rows);
      });
    }, 250);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, searchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setSearchOpen(false);
    window.location.href = `/products?q=${encodeURIComponent(trimmed)}`;
  };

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
          <div className="h-12 md:h-14 w-full">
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

        <div className="hidden md:flex items-center gap-1">
          <a
            href="/products"
            className="inline-flex items-center justify-center text-sm font-semibold px-5 py-2.5 rounded-full bg-accent text-white hover:bg-accent-hover transition-colors"
          >
            Shop Now
          </a>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search products"
            className="p-2.5 rounded-full bg-accent text-white transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>

        <div className="flex md:hidden items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search products"
            className="p-2 rounded-full text-text-primary border border-gray-100 bg-bg-secondary transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="p-2 rounded-full text-text-primary border border-gray-100 bg-bg-secondary transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 backdrop-blur-sm px-4 pt-24 sm:pt-32"
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl flex flex-col gap-3"
            >
              <form
                onSubmit={handleSearchSubmit}
                role="search"
                aria-label="Site search"
                className="relative w-full flex items-center gap-3 rounded-full bg-bg-primary px-5 py-3.5 shadow-2xl"
              >
                <Search className="w-5 h-5 shrink-0 text-text-secondary" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full bg-transparent text-xs placeholder:text-xs text-text-primary placeholder:text-text-secondary focus:outline-none [&::-webkit-search-cancel-button]:hidden"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1.5 rounded-full text-text-secondary hover:text-text-primary hover:bg-bg-secondary transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </form>

              {query.trim().length > 0 && (
                <div className="w-full overflow-hidden rounded-3xl bg-bg-primary shadow-2xl border border-border">
                  {isPending ? (
                    <p className="px-5 py-4 text-sm text-text-secondary">
                      Searching...
                    </p>
                  ) : results.length > 0 ? (
                    <ul className="divide-y divide-border">
                      {results.map((item) => (
                        <li key={item.id}>
                          <a
                            href={`/products/${item.id}`}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center gap-3.5 px-4 py-3 hover:bg-bg-secondary transition-colors"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-12 w-12 rounded-xl object-cover shrink-0 bg-bg-secondary"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-semibold text-text-primary">
                                {item.name}
                              </p>
                              <p className="text-xs text-text-secondary">
                                ₦{item.price.toLocaleString()}
                              </p>
                            </div>
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="px-5 py-4 text-sm text-text-secondary">
                      No products found for &ldquo;{query.trim()}&rdquo;.
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
