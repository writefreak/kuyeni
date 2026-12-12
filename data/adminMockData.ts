import {
  STORE_INFO,
  type CategoryItem,
  type ProductItem,
} from "../data/storeData";

export type DepositPaymentStatus = "paid" | "pending";

export interface AdminOrder {
  id: string;
  date: string;
  isToday: boolean;
  isThisWeek: boolean;
  customerName: string;
  phone: string;
  address: string;
  productId: string;
  productName: string;
  productImage: string;
  categoryId: string;
  categoryName: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  depositPaid: number;
  depositStatus: DepositPaymentStatus;
}

export interface AdminProduct extends ProductItem {
  isHidden: boolean;
  isTrending?: boolean;
}

export interface TopProductMetric {
  productId: string;
  productName: string;
  productImage: string;
  categoryName: string;
  orderCount: number;
  unitsSold: number;
  totalRevenue: number;
}

export interface CategoryOrderMetric {
  categoryId: string;
  categoryName: string;
  categoryImage: string;
  orderCount: number;
  sharePercent: number;
}

export interface DashboardSummary {
  totalOrders: number;
  ordersToday: number;
  ordersThisWeek: number;
  totalOrderValue: number;
  depositsCollected: number;
  topProducts: TopProductMetric[];
  ordersPerCategory: CategoryOrderMetric[];
  recentOrders: AdminOrder[];
  totalProductsCount: number;
  hiddenProductsCount: number;
}

export function calculateDepositAmount(price: number): number {
  const safePrice = Number.isFinite(price) && price > 0 ? price : 0;
  return Math.round(safePrice * STORE_INFO.depositPercentage);
}

export function calculateBalanceAmount(price: number): number {
  const safePrice = Number.isFinite(price) && price > 0 ? price : 0;
  return Math.max(0, Math.round(safePrice - calculateDepositAmount(safePrice)));
}

export function getTotalOrdersCount(orders: AdminOrder[]): number {
  return orders.length;
}

export function getOrdersTodayCount(orders: AdminOrder[]): number {
  return orders.filter((order) => order.isToday).length;
}

export function getOrdersThisWeekCount(orders: AdminOrder[]): number {
  return orders.filter((order) => order.isThisWeek).length;
}

export function getTotalOrderValue(orders: AdminOrder[]): number {
  return orders.reduce((sum, order) => sum + order.totalAmount, 0);
}

export function getDepositsCollected(orders: AdminOrder[]): number {
  return orders
    .filter((order) => order.depositStatus === "paid")
    .reduce((sum, order) => sum + order.depositPaid, 0);
}

export function getTopProductsByOrders(
  orders: AdminOrder[],
): TopProductMetric[] {
  const map = new Map<string, TopProductMetric>();

  for (const order of orders) {
    const existing = map.get(order.productId);
    if (existing) {
      existing.orderCount += 1;
      existing.unitsSold += order.quantity;
      existing.totalRevenue += order.totalAmount;
    } else {
      map.set(order.productId, {
        productId: order.productId,
        productName: order.productName,
        productImage: order.productImage,
        categoryName: order.categoryName,
        orderCount: 1,
        unitsSold: order.quantity,
        totalRevenue: order.totalAmount,
      });
    }
  }

  return Array.from(map.values()).sort(
    (a, b) => b.orderCount - a.orderCount || b.totalRevenue - a.totalRevenue,
  );
}

export function getOrdersPerCategory(
  orders: AdminOrder[],
  categories: CategoryItem[],
): CategoryOrderMetric[] {
  const total = orders.length;
  const counts = new Map<string, number>();

  for (const order of orders) {
    counts.set(order.categoryId, (counts.get(order.categoryId) ?? 0) + 1);
  }

  return categories
    .map((category) => {
      const orderCount = counts.get(category.id) ?? 0;
      const sharePercent =
        total > 0 ? Math.round((orderCount / total) * 100) : 0;
      return {
        categoryId: category.id,
        categoryName: category.name,
        categoryImage: category.image,
        orderCount,
        sharePercent,
      };
    })
    .sort((a, b) => b.orderCount - a.orderCount);
}

export function getRecentOrders(orders: AdminOrder[], limit = 6): AdminOrder[] {
  return [...orders]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .slice(0, limit);
}

export function getProductVisibilityCounts(products: AdminProduct[] = []): {
  total: number;
  visible: number;
  hidden: number;
} {
  const safeProducts = Array.isArray(products) ? products : [];
  const hidden = safeProducts.filter((item) => item.isHidden).length;
  return {
    total: safeProducts.length,
    visible: safeProducts.length - hidden,
    hidden,
  };
}

export function buildDashboardSummary(
  orders: AdminOrder[] = [],
  products: AdminProduct[] = [],
  categories: CategoryItem[] = [],
): DashboardSummary {
  const safeOrders = Array.isArray(orders) ? orders : [];
  const safeProducts = Array.isArray(products) ? products : [];
  const safeCategories = Array.isArray(categories) ? categories : [];
  const visibility = getProductVisibilityCounts(safeProducts);

  return {
    totalOrders: getTotalOrdersCount(safeOrders),
    ordersToday: getOrdersTodayCount(safeOrders),
    ordersThisWeek: getOrdersThisWeekCount(safeOrders),
    totalOrderValue: getTotalOrderValue(safeOrders),
    depositsCollected: getDepositsCollected(safeOrders),
    topProducts: getTopProductsByOrders(safeOrders),
    ordersPerCategory: getOrdersPerCategory(safeOrders, safeCategories),
    recentOrders: getRecentOrders(safeOrders, 6),
    totalProductsCount: visibility.total,
    hiddenProductsCount: visibility.hidden,
  };
}
