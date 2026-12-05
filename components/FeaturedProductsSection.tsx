"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Play, ShoppingBag } from "lucide-react";
import {
  FEATURED_PRODUCTS,
  ProductItem,
  STORE_INFO,
  formatNaira,
} from "../data/storeData";

interface FeaturedProductsSectionProps {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  onOrderProduct: (product: ProductItem) => void;
}

export default function FeaturedProductsSection({
  selectedCategory,
  onSelectCategory,
  onOrderProduct,
}: FeaturedProductsSectionProps) {
  const visibleProducts =
    selectedCategory === "all"
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((p) => p.categoryId === selectedCategory);

  const productsToDisplay =
    visibleProducts.length > 0 ? visibleProducts : FEATURED_PRODUCTS;

  return (
    <section
      id="featured"
      className="py-16 px-4 sm:px-6 lg:px-8 bg-bg-secondary border-y border-border"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
              Featured Goods
            </h2>
            <p className="mt-2 text-text-secondary text-base max-w-xl">
              Every listing shows the exact total price, the 30% upfront commitment deposit, and the 70% balance paid to the delivery rider.
            </p>
          </div>

          {selectedCategory !== "all" && (
            <button
              type="button"
              onClick={() => onSelectCategory("all")}
              className="self-start sm:self-auto px-4 py-2 rounded-full bg-surface border border-border text-sm font-medium text-text-primary hover:border-accent transition-colors cursor-pointer"
            >
              Reset Filter ({FEATURED_PRODUCTS.length} Products)
            </button>
          )}
        </div>

        {visibleProducts.length === 0 && selectedCategory !== "all" && (
          <div className="mb-8 p-4 rounded-xl bg-surface border border-border text-sm text-text-secondary flex items-center justify-between gap-4">
            <span>
              New stock for this category is being uploaded. Showing current in-stock featured items below.
            </span>
            <button
              type="button"
              onClick={() => onSelectCategory("all")}
              className="text-accent font-semibold shrink-0 cursor-pointer"
            >
              View All
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {productsToDisplay.map((product, index) => {
            const payNow = Math.round(
              product.price * STORE_INFO.depositPercentage
            );
            const payRider = product.price - payNow;

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="rounded-[var(--radius-md)] bg-surface border border-border overflow-hidden flex flex-col"
              >
                <div className="relative h-60 w-full bg-bg-primary overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <span className="absolute top-3 left-3 liquid-glass text-xs font-semibold text-text-primary px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                  {product.badge && (
                    <span className="absolute top-3 right-3 bg-text-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {product.badge}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onOrderProduct(product)}
                    aria-label={`Watch demo and order ${product.name}`}
                    className="absolute bottom-3 right-3 liquid-glass px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 text-xs font-semibold text-text-primary hover:bg-white transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-accent text-accent" />
                    <span>Demo & Details</span>
                  </button>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-text-primary">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                      {product.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {product.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-text-secondary"
                        >
                          <Check className="w-3.5 h-3.5 text-accent shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-border">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-medium text-text-muted">
                        Total Price
                      </span>
                      <span className="text-2xl font-extrabold font-heading text-text-primary">
                        {formatNaira(product.price)}
                      </span>
                    </div>

                    <div className="mt-2.5 p-3 rounded-xl bg-bg-primary border border-border text-xs space-y-1">
                      <div className="flex justify-between">
                        <span className="text-text-secondary">
                          Pay Now (30% Deposit):
                        </span>
                        <span className="font-bold text-accent">
                          {formatNaira(payNow)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">
                          Balance to Rider (70%):
                        </span>
                        <span className="font-semibold text-text-primary">
                          {formatNaira(payRider)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOrderProduct(product)}
                      className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold text-sm transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Order Now</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
