"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LayoutGrid, List, Search, X, ArrowUpRight } from "lucide-react";
import {
  CategoryItem,
  formatNaira,
  ProductItem,
} from "../../../data/storeData";
import ProductCard from "../../../components/home/product-card";

type ViewMode = "cards" | "list";

interface ProductsCatalogClientProps {
  products: ProductItem[];
  categories: CategoryItem[];
}

export default function ProductsCatalogClient({
  products,
  categories,
}: ProductsCatalogClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("cards");

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.categoryId === selectedCategory;

      if (!matchesCategory) return false;
      if (!normalizedSearch) return true;

      return (
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch) ||
        product.summary.toLowerCase().includes(normalizedSearch)
      );
    });
  }, [products, searchQuery, selectedCategory]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
      >
        <div className="pt-8">
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
            All Products
          </h1>
          <p className="mt-2 text-xs md:text-sm text-text-secondary max-w-xl">
            Browse available stock across KUYENI categories, filter by name or
            category, and switch between card and list views.
          </p>
        </div>

        <div
          role="group"
          aria-label="Toggle product view"
          className="inline-flex self-start sm:self-auto items-center rounded-full border border-border bg-surface p-1"
        >
          <button
            type="button"
            onClick={() => setViewMode("cards")}
            aria-pressed={viewMode === "cards"}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              viewMode === "cards"
                ? "bg-accent text-white"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span>Cards</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("list")}
            aria-pressed={viewMode === "list"}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              viewMode === "list"
                ? "bg-accent text-white"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            <List className="w-4 h-4" />
            <span>List</span>
          </button>
        </div>
      </motion.header>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 space-y-4"
      >
        <div className="relative">
          <Search className="w-4 h-4 text-text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products by name..."
            aria-label="Search products by name"
            className="w-full rounded-full border border-neutral-300 bg-surface pl-11 pr-10 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-text-muted hover:text-text-primary transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Filter by category"
          className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none [&::-webkit-scrollbar]:hidden"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-display sm:text-sm font-semibold border transition-colors cursor-pointer ${
              selectedCategory === "all"
                ? "border-accent bg-accent text-white"
                : "border-border bg-surface text-text-secondary hover:text-text-primary hover:border-accent"
            }`}
          >
            All
          </button>

          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2 font-display text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  active
                    ? "border-accent bg-accent text-white"
                    : "border-border bg-surface text-text-secondary hover:text-text-primary hover:border-accent"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </motion.div>

      <section className="mt-8">
        {filteredProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl border border-border bg-surface p-8 sm:p-12 text-center space-y-4"
          >
            <h2 className="text-lg sm:text-xl font-bold text-text-primary">
              No matching products found
            </h2>
            <p className="text-sm text-text-secondary max-w-md mx-auto">
              Try another product name or switch to another category.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </motion.div>
        ) : viewMode === "cards" ? (
          <motion.div
            key={`cards-${selectedCategory}-${searchQuery}`}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.05 },
              },
            }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5"
          >
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key={`list-${selectedCategory}-${searchQuery}`}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.04 },
              },
            }}
            className="space-y-3"
          >
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
              >
                <Link
                  href={`/products/${product.id}`}
                  className="group flex items-center gap-3.5 sm:gap-5 rounded-2xl border border-border bg-surface p-3 sm:p-4 hover:border-accent transition-colors"
                >
                  <div className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-xl bg-bg-secondary">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                        {product.category}
                      </span>
                      {product.badge && (
                        <span className="rounded-full border border-border bg-bg-primary px-2.5 py-0.5 text-[11px] font-medium text-text-secondary">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-1 text-sm sm:text-lg font-bold text-text-primary group-hover:text-accent transition-colors truncate">
                      {product.name}
                    </h2>

                    <p className="mt-1 text-xs sm:text-sm text-text-secondary line-clamp-2">
                      {product.summary}
                    </p>
                  </div>

                  <div className="shrink-0 flex flex-col items-end justify-between gap-2 pl-2">
                    <span className="text-sm sm:text-lg font-extrabold text-text-primary">
                      {formatNaira(product.price)}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-bg-primary text-text-primary group-hover:border-accent group-hover:text-accent transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>
    </>
  );
}
