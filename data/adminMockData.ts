import {
  CATEGORIES,
  PRODUCTS,
  STORE_INFO,
  getProductById,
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

const FALLBACK_IMAGE = CATEGORIES[0]?.image ?? "";

function resolveProductImage(productId: string): string {
  return getProductById(productId)?.image ?? FALLBACK_IMAGE;
}

function resolveCategoryImage(categoryId: string): string {
  return (
    CATEGORIES.find((cat) => cat.id === categoryId)?.image ?? FALLBACK_IMAGE
  );
}

export const INITIAL_ADMIN_CATEGORIES: CategoryItem[] = CATEGORIES.map(
  (category) => ({ ...category }),
);

export const INITIAL_ADMIN_PRODUCTS: AdminProduct[] = PRODUCTS.map(
  (product, index) => ({
    ...product,
    isHidden: index === 3 || index === 9,
    isTrending: Boolean(product.isTrending),
  }),
);

export const MOCK_ORDERS: AdminOrder[] = [
  {
    id: "ORD-1042",
    date: "2026-12-06",
    isToday: true,
    isThisWeek: true,
    customerName: "Chidinma Okafor",
    phone: "+234 803 412 8890",
    address: "14 Tombia Extension, GRA Phase 2, Port Harcourt",
    productId: "pro-extract-blender",
    productName: "ProExtract Heavy-Duty Blender",
    productImage: resolveProductImage("pro-extract-blender"),
    categoryId: "luxe-home-living",
    categoryName: "Luxe Home & Living",
    quantity: 1,
    unitPrice: 50000,
    totalAmount: 50000,
    depositPaid: Math.round(50000 * STORE_INFO.depositPercentage),
    depositStatus: "paid",
  },
  {
    id: "ORD-1041",
    date: "2026-12-06",
    isToday: true,
    isThisWeek: true,
    customerName: "Tunde Adeyemi",
    phone: "+234 809 224 7712",
    address: "8 Woji Road, New GRA, Port Harcourt",
    productId: "aerostride-knit-sneakers",
    productName: "AeroStride Breathable Sneakers",
    productImage: resolveProductImage("aerostride-knit-sneakers"),
    categoryId: "kicks",
    categoryName: "Kicks",
    quantity: 2,
    unitPrice: 35000,
    totalAmount: 70000,
    depositPaid: Math.round(70000 * STORE_INFO.depositPercentage),
    depositStatus: "paid",
  },
  {
    id: "ORD-1040",
    date: "2026-12-05",
    isToday: false,
    isThisWeek: true,
    customerName: "Ngozi Eze",
    phone: "+234 706 519 3044",
    address: "22 Stadium Road, Rumuomasi, Port Harcourt",
    productId: "chronos-classic-watch",
    productName: "Chronos Classic Steel Wristwatch",
    productImage: resolveProductImage("chronos-classic-watch"),
    categoryId: "accessories",
    categoryName: "Accessories",
    quantity: 1,
    unitPrice: 30000,
    totalAmount: 30000,
    depositPaid: Math.round(30000 * STORE_INFO.depositPercentage),
    depositStatus: "paid",
  },
  {
    id: "ORD-1039",
    date: "2026-12-04",
    isToday: false,
    isThisWeek: true,
    customerName: "Ibrahim Musa",
    phone: "+234 812 780 6521",
    address: "5 Trans Amadi Industrial Layout, Port Harcourt",
    productId: "driveguard-dual-dashcam",
    productName: "DriveGuard 1080p Dual Dash Cam",
    productImage: resolveProductImage("driveguard-dual-dashcam"),
    categoryId: "car-tech",
    categoryName: "Car Tech",
    quantity: 1,
    unitPrice: 45000,
    totalAmount: 45000,
    depositPaid: Math.round(45000 * STORE_INFO.depositPercentage),
    depositStatus: "pending",
  },
  {
    id: "ORD-1038",
    date: "2026-12-03",
    isToday: false,
    isThisWeek: true,
    customerName: "Amaka Nwosu",
    phone: "+234 901 662 4198",
    address: "19 Peter Odili Road, Trans Amadi, Port Harcourt",
    productId: "velocity-running-sneakers",
    productName: "Velocity Cushion Running Shoes",
    productImage: resolveProductImage("velocity-running-sneakers"),
    categoryId: "kicks",
    categoryName: "Kicks",
    quantity: 1,
    unitPrice: 42000,
    totalAmount: 42000,
    depositPaid: Math.round(42000 * STORE_INFO.depositPercentage),
    depositStatus: "paid",
  },
  {
    id: "ORD-1037",
    date: "2026-12-01",
    isToday: false,
    isThisWeek: true,
    customerName: "Daniel Peters",
    phone: "+234 805 903 1127",
    address: "31 Rumuola Link Road, Rumuola, Port Harcourt",
    productId: "chronos-classic-watch",
    productName: "Chronos Classic Steel Wristwatch",
    productImage: resolveProductImage("chronos-classic-watch"),
    categoryId: "accessories",
    categoryName: "Accessories",
    quantity: 2,
    unitPrice: 30000,
    totalAmount: 60000,
    depositPaid: Math.round(60000 * STORE_INFO.depositPercentage),
    depositStatus: "paid",
  },
  {
    id: "ORD-1036",
    date: "2026-11-28",
    isToday: false,
    isThisWeek: false,
    customerName: "Zainab Bello",
    phone: "+234 802 338 9045",
    address: "11 Ada George Road, Port Harcourt",
    productId: "pro-extract-blender",
    productName: "ProExtract Heavy-Duty Blender",
    productImage: resolveProductImage("pro-extract-blender"),
    categoryId: "luxe-home-living",
    categoryName: "Luxe Home & Living",
    quantity: 1,
    unitPrice: 50000,
    totalAmount: 50000,
    depositPaid: Math.round(50000 * STORE_INFO.depositPercentage),
    depositStatus: "paid",
  },
  {
    id: "ORD-1035",
    date: "2026-11-25",
    isToday: false,
    isThisWeek: false,
    customerName: "Samuel Briggs",
    phone: "+234 703 841 5520",
    address: "27 Olu Obasanjo Way, Port Harcourt",
    productId: "voyage-ai-pocket-translator",
    productName: "Voyage Offline Voice Translator & Hub",
    productImage: resolveProductImage("voyage-ai-pocket-translator"),
    categoryId: "travel-essentials",
    categoryName: "Travel Essentials",
    quantity: 1,
    unitPrice: 55000,
    totalAmount: 55000,
    depositPaid: Math.round(55000 * STORE_INFO.depositPercentage),
    depositStatus: "pending",
  },
];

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
        productImage:
          order.productImage || resolveProductImage(order.productId),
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
        categoryImage: category.image || resolveCategoryImage(category.id),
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

export function getProductVisibilityCounts(products: AdminProduct[]): {
  total: number;
  visible: number;
  hidden: number;
} {
  const hidden = products.filter((item) => item.isHidden).length;
  return {
    total: products.length,
    visible: products.length - hidden,
    hidden,
  };
}

export function buildDashboardSummary(
  orders: AdminOrder[],
  products: AdminProduct[],
  categories: CategoryItem[],
): DashboardSummary {
  const visibility = getProductVisibilityCounts(products);
  return {
    totalOrders: getTotalOrdersCount(orders),
    ordersToday: getOrdersTodayCount(orders),
    ordersThisWeek: getOrdersThisWeekCount(orders),
    totalOrderValue: getTotalOrderValue(orders),
    depositsCollected: getDepositsCollected(orders),
    topProducts: getTopProductsByOrders(orders),
    ordersPerCategory: getOrdersPerCategory(orders, categories),
    recentOrders: getRecentOrders(orders, 6),
    totalProductsCount: visibility.total,
    hiddenProductsCount: visibility.hidden,
  };
}
