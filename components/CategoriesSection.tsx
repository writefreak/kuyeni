"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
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

  const handleAction = (categoryId: string) => {
    const target = visibleCategories.find((item) => item.id === categoryId);
    if (!target || !target.slug) return;
    router.push(`/category/${target.slug}`);
  };

  return (
    <section
      id="categories"
      className="py-22 bg-bg-primary md:py-28 px-4 md:px-12"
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

        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          {visibleCategories.map((category) => (
            <div key={category.id} className="h-full w-full">
              <CatCards
                id={category.id}
                title={category.name ?? ""}
                description={category.itemsSummary}
                imageSrc={category.image}
                badgeText={`${category.productCount} items`}
                onAction={handleAction}
              />
            </div>
          ))}
        </div>

        <div className="mt-8 md:hidden flex justify-center">
          <Link
            href="/category"
            className="inline-flex items-center underline text-accent text-sm font-semibold"
          >
            View all categories
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
