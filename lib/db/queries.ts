import "server-only";
import { CategoryRow, OrderRow, ProductImageRow, ProductRow } from "./types";
import { supabase } from "../supabase/server";
import { CATEGORIES, type ProductItem } from "../../data/storeData";

const DAY_MS = 24 * 60 * 60 * 1000;
const LAGOS_OFFSET_MS = 60 * 60 * 1000;
const PRODUCT_IMAGE_FALLBACK = "/images/placeholder-product.png";

const PRODUCT_SELECT =
  "*, categories(name), product_images(id, product_id, image_url, storage_path, sort_order)";

type ProductQueryRow = ProductRow & {
  categories: { name: string } | null;
  product_images: ProductImageRow[];
};

type CategoryQueryRow = CategoryRow & {
  products?: { count: number }[];
};

export type ProductView = {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  description: string | null;
  summary: string | null;
  badge: string | null;
  videoUrl: string | null;
  price: number;
  inStock: boolean;
  isTrending: boolean;
  isHidden: boolean;
  whatsInTheBox: string[];
  careNotes: string[];
  howToUse: string[];
  highlights: string[];
  specs: { label: string; value: string }[];
  images: {
    id: string;
    url: string;
    storagePath: string | null;
    sortOrder: number;
  }[];
  image: string | null;
};

export type CategoryView = {
  id: string;
  name: string;
  slug: string;
  summary: string | null;
  image: string | null;
  storagePath: string | null;
  productCount: number;
};

export type OrderView = {
  id: string;
  displayId: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  productId: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  totalAmount: number;
  isPaid: boolean;
  paidAt: string | null;
};

function toProductView(row: ProductQueryRow): ProductView {
  const images = [...row.product_images]
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((img) => ({
      id: img.id,
      url: img.image_url,
      storagePath: img.storage_path,
      sortOrder: img.sort_order,
    }));

  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    categoryId: row.category_id,
    categoryName: row.categories?.name ?? "Uncategorized",
    description: row.description,
    summary: row.summary,
    badge: row.badge,
    videoUrl: row.video_url,
    price: row.price,
    inStock: row.in_stock,
    isTrending: row.is_trending,
    isHidden: row.is_hidden,
    whatsInTheBox: row.whats_in_the_box,
    careNotes: row.care_notes,
    howToUse: row.how_to_use,
    highlights: row.highlights ?? [],
    specs: row.specs ?? [],
    images,
    image: images[0]?.url ?? null,
  };
}

// Shared helper so getCategories and getCategoryBySlug apply identical image
// fallback and product count defaults.
function toCategoryView(row: CategoryQueryRow): CategoryView {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    summary: row.summary,
    image:
      row.image_url ?? CATEGORIES.find((c) => c.id === row.slug)?.image ?? null,
    storagePath: row.storage_path,
    productCount: row.products?.[0]?.count ?? 0,
  };
}

export function toProductItem(view: ProductView): ProductItem {
  return {
    id: view.id,
    name: view.name,
    price: view.price,
    category: view.categoryName,
    categoryId: view.categoryId,
    summary: view.summary ?? "",
    description: view.description ?? "",
    image: view.image ?? PRODUCT_IMAGE_FALLBACK,
    highlights: view.highlights,
  };
}

export async function getProducts(
  filter: { visibleOnly?: boolean; trendingOnly?: boolean } = {},
): Promise<ProductView[]> {
  let query = supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .order("created_at", { ascending: false });

  if (filter.visibleOnly) query = query.eq("is_hidden", false);
  if (filter.trendingOnly) query = query.eq("is_trending", true);

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return ((data ?? []) as ProductQueryRow[]).map(toProductView);
}

export async function getProduct(id: string): Promise<ProductView | null> {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? toProductView(data as ProductQueryRow) : null;
}

export async function getCategories(): Promise<CategoryView[]> {
  const { data, error } = await supabase
    .from("categories")
    .select("*, products(count)")
    .order("name");
  if (error) throw new Error(error.message);

  return ((data ?? []) as CategoryQueryRow[]).map(toCategoryView);
}

export async function getCategoryBySlug(
  slug: string,
): Promise<CategoryView | null> {
  const { data, error } = await supabase
    .from("categories")
    .select("*, products(count)")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? toCategoryView(data as CategoryQueryRow) : null;
}

export async function getProductsByCategory(
  categoryId: string,
): Promise<ProductView[]> {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("category_id", categoryId)
    .eq("is_hidden", false)
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);

  return ((data ?? []) as ProductQueryRow[]).map(toProductView);
}

export async function getOrders(): Promise<OrderView[]> {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);

  return ((data ?? []) as OrderRow[]).map((row) => ({
    id: row.id,
    displayId: `ORD-${row.order_number}`,
    createdAt: row.created_at,
    customerName: row.customer_name,
    customerPhone: row.customer_phone,
    customerAddress: row.customer_address,
    productId: row.product_id,
    productName: row.product_name,
    unitPrice: row.unit_price,
    quantity: row.quantity,
    totalAmount: row.total_amount,
    isPaid: row.is_paid,
    paidAt: row.paid_at,
  }));
}

function startOfLagosDay(now: Date): number {
  const shifted = new Date(now.getTime() + LAGOS_OFFSET_MS);
  return (
    Date.UTC(
      shifted.getUTCFullYear(),
      shifted.getUTCMonth(),
      shifted.getUTCDate(),
    ) - LAGOS_OFFSET_MS
  );
}

export async function getDashboard() {
  const [orders, products, categories] = await Promise.all([
    getOrders(),
    getProducts(),
    getCategories(),
  ]);

  const now = new Date();
  const todayStart = startOfLagosDay(now);
  const weekStart = now.getTime() - 7 * DAY_MS;

  const productById = new Map(products.map((p) => [p.id, p]));
  const categoryCounts = new Map<string, number>();
  const topMap = new Map<
    string,
    {
      productId: string;
      productName: string;
      image: string | null;
      categoryName: string;
      orderCount: number;
      unitsSold: number;
      revenue: number;
    }
  >();

  let ordersToday = 0;
  let ordersThisWeek = 0;
  let paidRevenue = 0;
  let paidOrders = 0;
  let totalOrderValue = 0;

  for (const order of orders) {
    const createdAt = new Date(order.createdAt).getTime();
    if (createdAt >= todayStart) ordersToday += 1;
    if (createdAt >= weekStart) ordersThisWeek += 1;

    totalOrderValue += order.totalAmount;
    if (order.isPaid) {
      paidRevenue += order.totalAmount;
      paidOrders += 1;
    }

    const product = productById.get(order.productId);
    const entry = topMap.get(order.productId) ?? {
      productId: order.productId,
      productName: order.productName,
      image: product?.image ?? null,
      categoryName: product?.categoryName ?? "Uncategorized",
      orderCount: 0,
      unitsSold: 0,
      revenue: 0,
    };
    entry.orderCount += 1;
    entry.unitsSold += order.quantity;
    entry.revenue += order.totalAmount;
    topMap.set(order.productId, entry);

    if (product) {
      categoryCounts.set(
        product.categoryId,
        (categoryCounts.get(product.categoryId) ?? 0) + 1,
      );
    }
  }

  const totalOrders = orders.length;

  return {
    totalOrders,
    ordersToday,
    ordersThisWeek,
    totalOrderValue,
    paidRevenue,
    paidOrders,
    unpaidOrders: totalOrders - paidOrders,
    topProducts: [...topMap.values()].sort(
      (a, b) => b.orderCount - a.orderCount || b.revenue - a.revenue,
    ),
    ordersPerCategory: categories
      .map((category) => {
        const orderCount = categoryCounts.get(category.id) ?? 0;
        return {
          categoryId: category.id,
          categoryName: category.name,
          image: category.image,
          orderCount,
          sharePercent: totalOrders
            ? Math.round((orderCount / totalOrders) * 100)
            : 0,
        };
      })
      .sort((a, b) => b.orderCount - a.orderCount),
    recentOrders: orders.slice(0, 6),
    totalProducts: products.length,
    hiddenProducts: products.filter((p) => p.isHidden).length,
  };
}
