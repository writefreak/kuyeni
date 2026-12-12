"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useAnimationFrame } from "framer-motion";
import { CATEGORIES, type CategoryItem } from "../data/storeData";
import CatCards from "./home/cat-cards";
import { getStorefrontCategories } from "../app/(admin)/admin/actions";

interface CategoriesSectionProps {
  categories?: CategoryItem[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  durationSeconds?: number;
}

export default function CategoriesSection({
  categories,
  selectedCategory,
  onSelectCategory,
  durationSeconds = 36,
}: CategoriesSectionProps) {
  const [items, setItems] = useState<CategoryItem[]>(categories ?? CATEGORIES);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const x = useMotionValue(0);

  useEffect(() => {
    if (categories) {
      setItems(categories);
      return;
    }

    let active = true;

    async function loadCategories() {
      const res = await getStorefrontCategories();
      if (active && res.ok && res.data.length > 0) {
        setItems(res.data);
      }
    }

    loadCategories();
    return () => {
      active = false;
    };
  }, [categories]);

  const activeCategories = items.length > 0 ? items : CATEGORIES;
  const loopItems = [...activeCategories, ...activeCategories];

  const moveTo = (value: number) => {
    if (!trackRef.current) return;

    const halfWidth = trackRef.current.scrollWidth / 2;
    if (!halfWidth) return;

    x.set(((value % halfWidth) - halfWidth) % halfWidth);
  };

  useAnimationFrame((_, delta) => {
    if (paused || !trackRef.current) return;

    const halfWidth = trackRef.current.scrollWidth / 2;
    if (!halfWidth) return;

    const pixelsPerMs = halfWidth / (durationSeconds * 1000);
    moveTo(x.get() - pixelsPerMs * delta);
  });

  const handleAction = (categoryId: string) => {
    onSelectCategory(categoryId);
    const featuredEl = document.getElementById("featured");
    if (featuredEl) {
      featuredEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="categories"
      className="py-22 bg-bg-primary md:py-28 px-4 md:px-12"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
              Explore by Category
            </h2>
            <p className="mt-2 text-text-secondary text-sm md:text-base max-w-xl">
              Select a department to filter available products or explore our
              full catalog across {activeCategories.length} everyday
              collections.
            </p>
          </div>
        </div>

        <div
          className="relative overflow-hidden py-2"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          onTouchCancel={() => setPaused(false)}
        >
          <motion.div
            ref={trackRef}
            style={{ x }}
            onPointerDownCapture={() => {
              dragged.current = false;
            }}
            onPan={(_, info) => {
              if (Math.abs(info.offset.x) > 5) dragged.current = true;
              moveTo(x.get() + info.delta.x);
            }}
            onClickCapture={(e) => {
              if (dragged.current) e.stopPropagation();
            }}
            onDragStart={(e) => e.preventDefault()}
            className="flex w-max gap-3 transform-gpu will-change-transform touch-pan-y select-none cursor-grab active:cursor-grabbing"
          >
            {loopItems.map((category, idx) => (
              <CatCards
                key={`${category.id}-${idx}`}
                id={category.id}
                title={category.name}
                description={category.itemsSummary}
                imageSrc={category.image}
                badgeText={`${category.productCount} items`}
                isSelected={selectedCategory === category.id}
                onAction={handleAction}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
