"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "../data/storeData";

interface CategoriesSectionProps {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export default function CategoriesSection({
  selectedCategory,
  onSelectCategory,
}: CategoriesSectionProps) {
  const handleCategoryClick = (categoryId: string) => {
    onSelectCategory(categoryId);
    const featuredEl = document.getElementById("featured");
    if (featuredEl) {
      featuredEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="categories" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
              Shop by Category
            </h2>
            <p className="mt-2 text-text-secondary text-base max-w-xl">
              Select a department to filter available products or explore our
              full catalog across nine everyday collections.
            </p>
          </div>
          {selectedCategory !== "all" && (
            <button
              type="button"
              onClick={() => onSelectCategory("all")}
              className="self-start sm:self-auto text-sm font-semibold text-accent hover:text-accent-hover underline underline-offset-4"
            >
              Show All Categories
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((category, index) => {
            const isSelected = selectedCategory === category.id;
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className={`group rounded-[var(--radius-md)] bg-surface border transition-all overflow-hidden flex flex-col ${
                  isSelected
                    ? "border-accent ring-2 ring-accent/20"
                    : "border-border hover:border-text-muted"
                }`}
              >
                <div className="relative h-52 w-full bg-bg-secondary overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <span className="absolute top-3 right-3 liquid-glass text-xs font-semibold text-text-primary px-3 py-1 rounded-full">
                    {category.productCount} items
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-text-primary">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-sm text-text-secondary">
                      {category.itemsSummary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCategoryClick(category.id)}
                    className="mt-5 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Explore {category.name}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
