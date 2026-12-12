import type { CategoryItem } from "../../../data/storeData";
import type { AdminOrder, AdminProduct } from "../../../data/adminMockData";
import { getOrders } from "../../actions/order";
import { supabase } from "../../../lib/supabase/server";
import AdminDashboardClient from "../../../components/admin/dashboard-client";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [ordersRes, productsQuery, categoriesQuery] = await Promise.all([
    getOrders(),
    supabase.from("products").select("*"),
    supabase.from("categories").select("*"),
  ]);

  if (!ordersRes.ok) {
    return (
      <AdminDashboardClient
        orders={[]}
        products={[]}
        categories={[]}
        error={ordersRes.error}
      />
    );
  }

  if (productsQuery.error) {
    return (
      <AdminDashboardClient
        orders={[]}
        products={[]}
        categories={[]}
        error={productsQuery.error.message}
      />
    );
  }

  if (categoriesQuery.error) {
    return (
      <AdminDashboardClient
        orders={[]}
        products={[]}
        categories={[]}
        error={categoriesQuery.error.message}
      />
    );
  }

  const mappedCategories: CategoryItem[] = (categoriesQuery.data ?? []).map(
    (cat: any) => ({
      id: String(cat.id),
      name: cat.name ?? "",
      slug: cat.slug ?? "",
      summary: cat.summary ?? "",
      itemsSummary: cat.items_summary ?? cat.itemsSummary ?? "",
      image: cat.image_url ?? cat.image ?? "",
      productCount: Number(cat.product_count ?? cat.productCount ?? 0),
    }),
  );

  const categoryMap = new Map(mappedCategories.map((c) => [c.id, c.name]));

  const mappedProducts: AdminProduct[] = (productsQuery.data ?? []).map(
    (prod: any) => ({
      id: String(prod.id),
      name: prod.name ?? "",
      slug: prod.slug ?? "",
      category: categoryMap.get(String(prod.category_id)) ?? "",
      categoryId: String(prod.category_id ?? ""),
      price: Number(prod.price ?? 0),
      summary: prod.summary ?? "",
      description: prod.description ?? undefined,
      highlights: Array.isArray(prod.highlights) ? prod.highlights : [],
      image: prod.image_url ?? prod.image ?? "",
      inStock: Boolean(prod.in_stock ?? true),
      isTrending: Boolean(prod.is_trending),
      isHidden: Boolean(prod.is_hidden),
    }),
  );

  const orders: AdminOrder[] = ordersRes.data ?? [];

  return (
    <AdminDashboardClient
      orders={orders}
      products={mappedProducts}
      categories={mappedCategories}
    />
  );
}
