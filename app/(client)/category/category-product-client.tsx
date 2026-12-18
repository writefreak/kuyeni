"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LayoutGrid, List, Search, X } from "lucide-react";
import ProductCard from "../../../components/home/product-card";
import { formatNaira, ProductItem } from "../../../data/storeData";

type ViewMode = "cards" | "list";

interface ViewToggleProps {
  viewMode: ViewMode;
  onChange: (mode: ViewMode) => void;
  className: string;
}

const viewOptions = [
  { mode: "cards", label: "Cards", Icon: LayoutGrid },
  { mode: "list", label: "List", Icon: List },
] as const;

function ViewToggle({ viewMode, onChange, className }: ViewToggleProps) {
  const indicatorId = useId();

  return (
    <div
      role="group"
      aria-label="Toggle product view"
      className={`shrink-0 items-center rounded-full border border-border bg-surface p-1 ${className}`}
    >
      {viewOptions.map(({ mode, label, Icon }) => {
        const active = viewMode === mode;

        return (
          <button
            key={mode}
            type="button"
            onClick={() => onChange(mode)}
            aria-pressed={active}
            aria-label={label}
            className={`relative inline-flex items-center rounded-full px-3 py-2.5 sm:px-3.5 sm:py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              active
                ? "text-white"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            {active && (
              <motion.span
                layoutId={indicatorId}
                className="absolute inset-0 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 500, damping: 36 }}
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

interface CategoryProductsClientProps {
  categoryName: string;
  categoryDescription: string | null;
  products: ProductItem[];
}

export default function CategoryProductsClient({
  categoryName,
  categoryDescription,
  products,
}: CategoryProductsClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("cards");

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();
    if (!normalizedSearch) return products;

    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch) ||
        product.description.toLowerCase().includes(normalizedSearch),
    );
  }, [products, searchQuery]);

  const resetSearch = () => {
    setSearchQuery("");
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="md:pb-10 pb-6 pt-10  max-w-2xl"
      >
        <h1 className="text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
          {categoryName}
        </h1>
        {categoryDescription && (
          <p className="mt-2 text-xs md:text-base text-text-secondary max-w-xl">
            {categoryDescription}
          </p>
        )}
      </motion.header>

      {products.length > 0 ? (
        <>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pt-2 md:pt-6 space-y-4"
          >
            <div className="flex items-center gap-2">
              <div className="relative min-w-0 flex-1">
                <Search className="w-4 h-4 text-text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products by name..."
                  aria-label="Search products by name"
                  className="w-full rounded-full border border-neutral-300 bg-surface pl-11 pr-10 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:bg-orange-50 focus:border-accent transition-colors [&::-webkit-search-cancel-button]:appearance-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={resetSearch}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-text-muted hover:text-text-primary transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <ViewToggle
                viewMode={viewMode}
                onChange={setViewMode}
                className="inline-flex"
              />
            </div>
          </motion.div>

          <section className="md:pt-8 pt-4">
            {filteredProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl border border-border bg-surface p-8 sm:p-12 text-center space-y-4"
              >
                <h2 className="text-sm md:text-lg font-bold text-text-primary">
                  No matching products found
                </h2>
                <p className="text-xs md:text-sm text-text-secondary max-w-md mx-auto">
                  Try another product name or clear your search filter.
                </p>
                <button
                  type="button"
                  onClick={resetSearch}
                  className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-xs md:text-sm font-semibold text-white hover:bg-accent-hover transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : viewMode === "cards" ? (
              <motion.div
                key={`cards-${searchQuery}`}
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.05 },
                  },
                }}
                className="grid grid-cols-1 gap-4 md:grid-cols-3"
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
                key={`list-${searchQuery}`}
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.04 },
                  },
                }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"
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
                    className="h-full"
                  >
                    <Link
                      href={`/products/${product.id}`}
                      className="group relative flex h-full items-start gap-3.5 shadow-xs overflow-hidden rounded-4xl border border-border bg-surface p-3 transition-colors"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-linear-to-br from-accent/8 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />

                      <div className="relative z-10 h-32 w-40 shrink-0 overflow-hidden rounded-2xl bg-bg-secondary">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />

                        <span className="liquid-glass-dark-overlay absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[10px] font-semibold text-white">
                          {product.category}
                        </span>

                        <span className="absolute bottom-2.5 right-2.5 rounded-full bg-white px-2.5 py-1 text-sm font-extrabold text-text-primary shadow-sm">
                          {formatNaira(product.price)}
                        </span>
                      </div>

                      <div className="relative z-10 flex min-w-0 flex-1 flex-col self-stretch">
                        <h2 className="line-clamp-1 text-sm font-bold text-text-primary transition-colors group-hover:text-accent sm:text-base">
                          {product.name}
                        </h2>

                        <p className="mt-1 line-clamp-2 text-xs text-text-secondary">
                          {product.description}
                        </p>

                        <div className="mt-auto flex justify-end pt-2">
                          <span className="inline-flex items-center rounded-full bg-accent px-3 py-2.5 text-xs font-medium text-white transition-colors group-hover:bg-accent-hover md:px-4">
                            View Product
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </section>
        </>
      ) : (
        <p className="rounded-lg border border-border bg-surface p-6 text-base leading-relaxed text-text-secondary">
          This category has no products yet, so check back later as new items
          are published.
        </p>
      )}
    </>
  );
}
