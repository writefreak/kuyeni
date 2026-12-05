"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FEATURED_PRODUCTS, type ProductItem } from "../data/storeData";
import ProductCard from "./home/product-card";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
interface FeaturedProductsSectionProps {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  onOrderProduct: (product: ProductItem) => void;
}

export default function FeaturedProductsSection({
  selectedCategory,
  onOrderProduct,
}: FeaturedProductsSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleProducts =
    selectedCategory === "all"
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((p) => p.categoryId === selectedCategory);

  const productsToDisplay = (
    visibleProducts.length > 0 ? visibleProducts : FEATURED_PRODUCTS
  ).slice(0, 8);

  const lastIndex = productsToDisplay.length - 1;

  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 });
    setActiveIndex(0);
  }, [selectedCategory]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) return;

    setActiveIndex(Math.round((track.scrollLeft / maxScroll) * lastIndex));
  };

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;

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
      <div className="">
        <div className="mb-10 hidden md:flex justify-between ">
          <div className="">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
              Featured Goods
            </h2>
            <p className="mt-2 text-text-secondary text-xs md:text-sm max-w-xl">
              Tap any item to see its full details, including the total price,
              the 30% deposit, and the 70% balance you pay the delivery rider.
            </p>
          </div>
          <div className="mt-8 hidden md:flex justify-center ">
            <Link
              href="#"
              className="inline-flex items-center underline text-accent text-sm font-semibold "
            >
              Explore all goods
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-4 md:gap-5 md:overflow-visible"
        >
          {productsToDisplay.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="w-60 shrink-0 md:w-auto"
            >
              <ProductCard product={product} onSelect={onOrderProduct} />
            </motion.div>
          ))}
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
        <div className="mt-8 flex justify-center md:hidden">
          <Link
            href="#"
            className="inline-flex items-center gap-2 py-3 px-6 rounded-full bg-accent hover:bg-accent-hover text-white text-sm font-semibold transition-colors"
          >
            <span>Explore all goods</span>
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
