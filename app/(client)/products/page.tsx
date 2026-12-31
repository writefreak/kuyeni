import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  type CategoryItem,
  type ProductItem,
} from "../../../data/storeData";
import { supabase } from "../../../lib/supabase/server";
import ProductsCatalogClient from "./products-catalog";

export const dynamic = "force-dynamic";

export default async function ProductsCatalogPage() {
  const [productsQuery, categoriesQuery] = await Promise.all([
    supabase
      .from("products")
      .select("*")
      .or("is_hidden.is.null,is_hidden.eq.false"),
    supabase.from("categories").select("*"),
  ]);

  const mappedCategories: CategoryItem[] = categoriesQuery.error
    ? CATEGORIES
    : (categoriesQuery.data ?? []).map((cat: any) => ({
        id: String(cat.id),
        slug: cat.slug ?? "",
        summary: cat.summary ?? "",
        itemsSummary: cat.items_summary ?? cat.itemsSummary ?? "",
        image: cat.image_url || cat.image || "/blender.jpg",
        productCount: Number(cat.product_count ?? cat.productCount ?? 0),
      }));

  const categoryMap = new Map(mappedCategories.map((c) => [c.id, c.slug]));

  const mappedProducts: ProductItem[] = productsQuery.error
    ? PRODUCTS.filter((prod: any) => !prod.is_hidden && !prod.hidden)
    : (productsQuery.data ?? [])
        .filter((prod: any) => !prod.is_hidden && !prod.hidden)
        .map((prod: any) => ({
          id: String(prod.id),
          name: prod.name ?? "",
          category: categoryMap.get(String(prod.category_id)) ?? "",
          categoryId: String(prod.category_id ?? ""),
          price: Number(prod.price ?? 0),
          summary: prod.summary ?? "",
          description: prod.description ?? undefined,
          highlights: Array.isArray(prod.highlights) ? prod.highlights : [],
          image: prod.image_url || prod.image || "/blender.jpg",
          inStock: Boolean(prod.in_stock ?? true),
        }));

  return (
    <main className="min-h-screen bg-[#FCFCFB] bg-linear-to-br from-accent/8 via-transparent to-accent/5 text-text-primary pt-28 pb-20 px-4 sm:px-6 lg:px-14">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6 flex pt-5 items-center justify-between gap-4 text-xs sm:text-sm text-text-secondary">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-medium hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        <ProductsCatalogClient
          products={mappedProducts}
          categories={mappedCategories}
        />
      </div>
    </main>
  );
}
