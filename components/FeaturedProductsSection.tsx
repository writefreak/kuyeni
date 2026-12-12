"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getStorefrontProducts } from "../app/(admin)/admin/actions";
import ProductCard from "./home/product-card";
import { ProductItem } from "../lib/db/types";

interface FeaturedProductsSectionProps {
  products?: ProductItem[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  onOrderProduct: (product: ProductItem) => void;
}

export default function FeaturedProductsSection({
  products,
  selectedCategory,
  onSelectCategory,
}: FeaturedProductsSectionProps) {
  const [items, setItems] = useState<ProductItem[]>(products ?? []);
  const [loading, setLoading] = useState(!products);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (products) {
      setItems(products);
      setLoading(false);
      return;
    }

    let active = true;

    async function loadProducts() {
      try {
        const res = await getStorefrontProducts();
        if (active && res.ok) {
          setItems(res.data);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProducts();
    return () => {
      active = false;
    };
  }, [products]);

  const productsToDisplay =
    selectedCategory === "all"
      ? items
      : items.filter((p) => p.categoryId === selectedCategory);

  const lastIndex = productsToDisplay.length - 1;

  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 });
    setActiveIndex(0);
  }, [selectedCategory]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || lastIndex <= 0) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) return;

    setActiveIndex(Math.round((track.scrollLeft / maxScroll) * lastIndex));
  };

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track || lastIndex <= 0) return;

    const maxScroll = track.scrollWidth - track.clientWidth;

    track.scrollTo({
      left: (index / lastIndex) * maxScroll,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="featured"
      className="py-24 md:py-28 px-4 md:px-14 bg-[#FCFCFB] bg-linear-to-br from-accent/8 via-transparent to-accent/5 border-y border-border"
    >
      <div>
        <div className="mb-10 flex justify-between">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
              Trending Now
            </h2>
            <p className="mt-2 text-text-secondary text-sm md:text-base max-w-xl">
              Tap any item to see its full details, including the total price,
              the 30% deposit, and the 70% balance you pay the delivery rider.
            </p>
          </div>
          {items.length > 0 && (
            <div className="mt-8 hidden md:flex justify-center">
              <Link
                href="/products"
                className="inline-flex items-center underline text-accent text-sm font-semibold"
              >
                Explore all goods
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="h-80 rounded-4xl border border-border bg-white/70 animate-pulse"
              />
            ))}
          </div>
        ) : productsToDisplay.length === 0 ? (
          <div className="rounded-4xl border border-border bg-white p-10 text-center">
            <h3 className="text-base font-bold font-heading text-text-primary">
              {selectedCategory === "all"
                ? "No products available yet"
                : "No products in this category"}
            </h3>
            <p className="mt-1.5 text-sm text-text-secondary max-w-md mx-auto">
              {selectedCategory === "all"
                ? "New items will appear here once added to the store catalog."
                : "There are currently no listed items in this department."}
            </p>
            {selectedCategory !== "all" && (
              <button
                type="button"
                onClick={() => onSelectCategory("all")}
                className="mt-4 inline-flex items-center justify-center rounded-full border border-border bg-bg-primary hover:bg-bg-secondary px-4 py-2 text-xs font-semibold text-text-primary transition-colors cursor-pointer"
              >
                Show all goods
              </button>
            )}
          </div>
        ) : (
          <>
            <div
              ref={trackRef}
              onScroll={handleScroll}
              className="flex gap-3 overflow-x-auto overflow-y-hidden py-1 scrollbar-none [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-3 md:gap-3 md:overflow-visible md:py-0"
            >
              {productsToDisplay.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="w-75 shrink-0 md:w-auto"
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>

            <div className="mt-8 md:hidden flex justify-center">
              <Link
                href="/products"
                className="inline-flex items-center underline text-accent text-sm font-semibold"
              >
                Explore all goods
                <ArrowUpRight className="size-4" />
              </Link>
            </div>

            {lastIndex > 0 && (
              <div className="mt-4 flex justify-center md:hidden">
                {productsToDisplay.map((product, index) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => scrollToIndex(index)}
                    aria-label={`Show ${product.name}`}
                    aria-current={index === activeIndex}
                    className="p-1 cursor-pointer"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        index === activeIndex
                          ? "w-5 bg-accent"
                          : "w-1.5 bg-text-muted/40"
                      }`}
                    />
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
