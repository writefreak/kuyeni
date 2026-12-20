"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CATEGORIES, type CategoryItem } from "../data/storeData";
import CatCards from "./home/cat-cards";
import { getStorefrontCategories } from "../app/(admin)/admin/actions";

const UNCATEGORIZED_ID = "00000000-0000-4000-8000-000000000001";
const INITIAL_COUNT = 4;

function isVisibleCategory(category: CategoryItem): boolean {
  return (
    String(category.id) !== UNCATEGORIZED_ID &&
    category.name?.trim().toLowerCase() !== "uncategorized"
  );
}

interface CategoriesSectionProps {
  categories?: CategoryItem[];
}

export default function CategoriesSection({
  categories,
}: CategoriesSectionProps) {
  const router = useRouter();
  const [items, setItems] = useState<CategoryItem[]>(
    (categories ?? CATEGORIES).filter(isVisibleCategory),
  );
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (categories) {
      setItems(categories.filter(isVisibleCategory));
      return;
    }

    let active = true;

    async function loadCategories() {
      const res = await getStorefrontCategories();
      if (active && res.ok && res.data.length > 0) {
        const filtered = res.data.filter(isVisibleCategory);
        if (filtered.length > 0) {
          setItems(filtered);
        }
      }
    }

    loadCategories();
    return () => {
      active = false;
    };
  }, [categories]);

  const activeCategories =
    items.length > 0 ? items : CATEGORIES.filter(isVisibleCategory);
  const visibleCategories = activeCategories.slice(0, INITIAL_COUNT);
  const lastIndex = visibleCategories.length - 1;

  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 });
    setActiveIndex(0);
  }, [visibleCategories.length]);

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

  const handleAction = (categoryId: string) => {
    const target = visibleCategories.find((item) => item.id === categoryId);
    if (!target || !target.slug) return;
    router.push(`/category/${target.slug}`);
  };

  return (
    <section
      id="categories"
      className="pt-22 bg-bg-primary md:pt-28 px-4 md:px-12"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 flex justify-between">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
              Explore by Category
            </h2>
            <p className="mt-2 text-text-secondary text-sm md:text-base max-w-xl">
              Select a department to filter available products or explore our
              full catalog across our premium collections.
            </p>
          </div>
          <div className="mt-8 hidden md:flex justify-center">
            <Link
              href="/category"
              className="inline-flex items-center underline text-accent text-sm font-semibold"
            >
              View all categories
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex gap-3 overflow-x-auto overflow-y-hidden py-1 scrollbar-none [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-4 md:gap-4 md:overflow-visible md:py-0"
        >
          {visibleCategories.map((category) => (
            <div key={category.id} className="w-72 shrink-0 md:w-auto h-full">
              <CatCards
                id={category.id}
                title={category.slug ?? ""}
                description={category.itemsSummary}
                imageSrc={category.image}
                badgeText={`${category.productCount} items`}
                onAction={handleAction}
              />
            </div>
          ))}
        </div>

        {lastIndex > 0 && (
          <div className="mt-4 flex justify-center md:hidden">
            {visibleCategories.map((category, index) => (
              <button
                key={category.id}
                type="button"
                onClick={() => scrollToIndex(index)}
                aria-label={`Show ${category.name}`}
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

        <div className="mt-8 md:hidden flex justify-center">
          <Link
            href="/category"
            className="inline-flex items-center underline text-accent text-sm font-semibold"
          >
            Explore all categories
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
