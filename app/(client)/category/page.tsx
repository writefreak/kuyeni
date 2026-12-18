import type { Metadata } from "next";

import CategoriesIndexClient from "./category-index-client";
import { getCategories } from "../../../lib/db/queries";

const CATEGORY_FALLBACK_IMAGE = "/images/placeholder-category.png";

export const metadata: Metadata = {
  title: "Categories",
  description:
    "Explore every product category available across the storefront catalog.",
};

export default async function CategoriesIndexPage() {
  const categories = await getCategories();
  const visibleCategories = categories.filter(
    (category) =>
      category.slug !== "uncategorized" &&
      category.name.toLowerCase() !== "uncategorized",
  );

  return (
    <section className="bg-[#FCFCFB] bg-linear-to-br from-accent/8 via-transparent to-accent/5 px-4 py-22 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <CategoriesIndexClient
          categories={visibleCategories.map((category) => ({
            ...category,
            image: category.image ?? CATEGORY_FALLBACK_IMAGE,
          }))}
        />
      </div>
    </section>
  );
}
