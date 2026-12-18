"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LayoutGrid, List, Search, X } from "lucide-react";
import CatCards from "../../../components/home/cat-cards";

type ViewMode = "cards" | "list";

export interface CategoryIndexEntry {
  id: string;
  name: string;
  slug: string;
  summary: string | null;
  image: string;
  storagePath: string | null;
  productCount: number;
}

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
      aria-label="Toggle category view"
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

interface CategoriesIndexClientProps {
  categories: CategoryIndexEntry[];
}

export default function CategoriesIndexClient({
  categories,
}: CategoriesIndexClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("cards");

  const filteredCategories = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();
    if (!normalizedSearch) return categories;

    return categories.filter(
      (category) =>
        category.name.toLowerCase().includes(normalizedSearch) ||
        (category.summary ?? "").toLowerCase().includes(normalizedSearch),
    );
  }, [categories, searchQuery]);

  const resetSearch = () => {
    setSearchQuery("");
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10 max-w-2xl"
      >
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
          Categories
        </h1>
        <p
          // className="mt-3 text-base leading-relaxed text-text-secondary"
          className="mt-2 text-xs md:text-base text-text-secondary max-w-xl"
        >
          Select a category below to view all visible products grouped under
          that collection in the catalog.
        </p>
      </motion.header>

      {categories.length > 0 ? (
        <>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pt-4 md:pt-6 space-y-4"
          >
            <div className="flex items-center gap-2">
              <div className="relative min-w-0 flex-1">
                <Search className="w-4 h-4 text-text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search categories by name..."
                  aria-label="Search categories by name"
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

          <section className="mt-8">
            {filteredCategories.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl border border-border bg-surface p-8 sm:p-12 text-center space-y-4"
              >
                <h2 className="text-sm md:text-lg font-bold text-text-primary">
                  No matching categories found
                </h2>
                <p className="text-xs md:text-sm text-text-secondary max-w-md mx-auto">
                  Try another category name or clear your search filter.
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
                {filteredCategories.map((category) => (
                  <motion.div
                    key={category.id}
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
                    <Link
                      href={`/category/${category.slug}`}
                      className="block rounded-4xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <CatCards
                        id={category.id}
                        title={category.name}
                        description={category.summary ?? ""}
                        imageSrc={category.image}
                        className="w-full md:w-full"
                      />
                    </Link>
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
                {filteredCategories.map((category) => (
                  <motion.div
                    key={category.id}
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
                      href={`/category/${category.slug}`}
                      className="group relative flex h-full items-start gap-3.5 shadow-xs overflow-hidden rounded-4xl border border-border bg-surface p-3 transition-colors"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-linear-to-br from-accent/8 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />

                      <div className="relative z-10 h-32 w-40 shrink-0 overflow-hidden rounded-2xl bg-bg-secondary">
                        <img
                          src={category.image}
                          alt={category.name}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      <div className="relative z-10 flex min-w-0 flex-1 flex-col self-stretch">
                        <h2 className="line-clamp-1 text-sm font-bold text-text-primary transition-colors group-hover:text-accent sm:text-base">
                          {category.name}
                        </h2>

                        <p className="mt-1 line-clamp-2 text-xs text-text-secondary">
                          {category.summary ?? ""}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </section>
        </>
      ) : (
        <div className="flex items-center justify-center rounded-lg border border-border bg-surface p-6 text-base leading-relaxed text-text-secondary">
          <p>
            There are no categories available to display right now, so please
            check back again shortly.
          </p>
        </div>
      )}
    </>
  );
}
