import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CategoryProductsClient from "../category-product-client";
import {
  getCategoryBySlug,
  getProductsByCategory,
  toProductItem,
} from "../../../../lib/db/queries";

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const category = await getCategoryBySlug(slug);

    if (!category) {
      return {
        title: "Category Not Found",
        description:
          "The requested product category could not be found in the catalog.",
      };
    }

    return {
      title: category.slug,
      description:
        category.summary && category.summary.trim().length > 0
          ? category.summary
          : `Browse visible products listed under ${category.slug}.`,
    };
  } catch {
    return {
      title: "Category Catalog",
      description: "Browse products organized by category.",
    };
  }
}

export default async function CategoryDetailPage({
  params,
}: CategoryPageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const products = await getProductsByCategory(category.id);
  const productItems = products.map(toProductItem);

  return (
    <section className="bg-[#FCFCFB] bg-linear-to-br from-accent/8 via-transparent to-accent/5 px-4 py-22 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <CategoryProductsClient
          categoryName={category.name}
          categoryDescription={category.summary}
          products={productItems}
        />
      </div>
    </section>
  );
}
