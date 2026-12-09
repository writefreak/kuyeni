"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  Wallet,
  PackageCheck,
  HandCoins,
  TrendingUp,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  Sector,
  XAxis,
} from "recharts";
import type { PieSectorShapeProps } from "recharts/types/polar/Pie";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { formatNaira } from "../../../data/storeData";
import StatCard from "../../../components/admin/StatCard";
import AdminShell from "../../../components/admin/AdminShell";
import PageHeader from "../../../components/admin/PageHeader";
import {
  buildDashboardSummary,
  INITIAL_ADMIN_PRODUCTS,
  MOCK_ORDERS,
  INITIAL_ADMIN_CATEGORIES,
} from "../../../data/adminMockData";
import { TopProductsChart } from "../../../components/admin/top-products-chart";
import Image from "next/image";

const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

const ACTIVE_INDEX = 0;

const ordersPerCategoryChartConfig = {
  orderCount: {
    label: "Orders",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export default function AdminDashboardPage() {
  const [activeMobilePage, setActiveMobilePage] = useState(0);
  const mobileScrollRef = useRef<HTMLDivElement>(null);

  const summary = buildDashboardSummary(
    MOCK_ORDERS,
    INITIAL_ADMIN_PRODUCTS,
    INITIAL_ADMIN_CATEGORIES,
  );

  const topProductsRaw = Array.isArray(summary?.topProducts)
    ? summary.topProducts
    : [];

  const ordersPerCategoryRaw = Array.isArray(summary?.ordersPerCategory)
    ? summary.ordersPerCategory
    : [];

  const topProductsChartData = topProductsRaw.map((item, idx) => ({
    ...item,
    productKey: item.productId || `product-${idx}`,
    fill: CHART_COLORS[idx % CHART_COLORS.length],
  }));

  const topProductsChartConfig = topProductsChartData.reduce<ChartConfig>(
    (acc, item) => {
      acc[item.productKey] = {
        label: item.productName,
        color: item.fill,
      };
      return acc;
    },
    {
      orderCount: {
        label: "Orders",
      },
    },
  );

  const mobileOrderPages: (typeof summary.recentOrders)[] = [];
  for (let i = 0; i < summary.recentOrders.length; i += 2) {
    mobileOrderPages.push(summary.recentOrders.slice(i, i + 2));
  }

  const handleMobileScroll = () => {
    const el = mobileScrollRef.current;
    if (!el || el.clientWidth === 0) return;
    const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
    setActiveMobilePage(Math.min(Math.max(nextIdx, 0), 1));
  };

  const scrollToMobilePage = (pageIdx: number) => {
    const el = mobileScrollRef.current;
    if (!el) return;
    el.scrollTo({
      left: pageIdx * el.clientWidth,
      behavior: "smooth",
    });
    setActiveMobilePage(pageIdx);
  };

  const statCards = [
    {
      label: "Total orders",
      value: String(summary.totalOrders),
      supportingText: "All recorded customer orders",
      icon: <PackageCheck className="w-5 h-5 stroke-[1.75]" />,
      trend: {
        percentage: "4.2%",
        direction: "up" as const,
        sentiment: "positive" as const,
      },
    },
    {
      label: "Orders today",
      value: String(summary.ordersToday),
      supportingText: "Placed on the current day",
      icon: <CalendarCheck className="w-5 h-5 stroke-[1.75]" />,
      trend: {
        percentage: "1.8%",
        direction: "up" as const,
        sentiment: "positive" as const,
      },
    },
    {
      label: "Total order value",
      value: formatNaira(summary.totalOrderValue),
      supportingText: "Combined gross order value",
      icon: <HandCoins className="w-5 h-5 stroke-[1.75]" />,
      trend: {
        percentage: "6.5%",
        direction: "up" as const,
        sentiment: "positive" as const,
      },
    },
    {
      label: "Deposits collected",
      value: formatNaira(summary.depositsCollected),
      supportingText: "Confirmed 30% order deposits",
      icon: <Wallet className="w-5 h-5 stroke-[1.75]" />,
      trend: {
        percentage: "3.1%",
        direction: "up" as const,
        sentiment: "positive" as const,
      },
    },
  ];

  const renderOrderCard = (order: (typeof summary.recentOrders)[number]) => (
    <Link
      href="/admin/orders"
      className="group relative flex h-full items-start gap-3.5 overflow-hidden rounded-4xl border border-border bg-surface p-3 shadow-xs transition-colors"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-br from-accent/8 via-transparent to-accent/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative z-10 h-32 w-40 shrink-0 overflow-hidden rounded-2xl bg-bg-secondary">
        <Image
          src={order.productImage}
          alt={order.productName}
          fill
          sizes="160px"
          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />

        <span className="liquid-glass-dark-overlay absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[10px] font-semibold text-white">
          {order.categoryName}
        </span>

        <span className="absolute bottom-2.5 right-2.5 rounded-full bg-white px-2.5 py-1 text-sm font-extrabold text-text-primary shadow-sm">
          {formatNaira(order.totalAmount)}
        </span>
      </div>

      <div className="relative z-10 flex min-w-0 flex-1 flex-col self-stretch">
        <h3 className="line-clamp-1 text-sm font-bold text-text-primary transition-colors group-hover:text-accent sm:text-base">
          {order.customerName}
        </h3>

        <p className="mt-1 line-clamp-1 text-xs text-text-secondary">
          {order.productName} x {order.quantity}
        </p>

        <p className="mt-0.5 line-clamp-1 text-xs text-text-muted">
          {order.date}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
          <span
            className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-semibold sm:text-xs ${
              order.depositStatus === "paid"
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-amber-200 bg-amber-50 text-amber-800"
            }`}
          >
            Paid {formatNaira(order.depositPaid)}
          </span>
        </div>
      </div>
    </Link>
  );

  return (
    <AdminShell>
      <PageHeader
        title="Store dashboard"
        description="View your recent activity here"
      />
      <section
        aria-label="Key store metrics"
        className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3"
      >
        {statCards.map((stat) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            supportingText={stat.supportingText}
            icon={stat.icon}
          />
        ))}
      </section>
      <div className="grid grid-cols-1 gap-6">
        <TopProductsChart
          products={INITIAL_ADMIN_PRODUCTS}
          categories={INITIAL_ADMIN_CATEGORIES}
        />
      </div>

      <div className=" gap-6 pt-10 pb-20 md:pb-10">
        <section aria-label="Recent orders" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl md:text-2xl font-bold text-text-primary">
              Recent orders
            </h2>
            <a
              href="/admin/orders"
              className="text-accent underline hover:text-accent-hover flex items-center text-xs md:text-sm"
            >
              View orders
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {summary.recentOrders.length === 0 ? (
            <p className="rounded-3xl bg-surface border border-border p-5 sm:p-6 text-sm text-text-secondary">
              No recent orders available.
            </p>
          ) : (
            <>
              <div
                ref={mobileScrollRef}
                onScroll={handleMobileScroll}
                className="flex overflow-x-auto snap-x snap-mandatory gap-3 scrollbar-none [&::-webkit-scrollbar]:hidden md:hidden"
              >
                {mobileOrderPages.map((pair, pageIdx) => (
                  <ul
                    key={pageIdx}
                    className="flex w-full shrink-0 snap-start flex-col gap-3"
                  >
                    {pair.map((order) => (
                      <li key={order.id} className="h-full">
                        {renderOrderCard(order)}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>

              <div
                aria-label="Mobile order pages"
                className="flex items-center justify-center gap-2 pt-1 md:hidden"
              >
                {[0, 1].map((pillIdx) => (
                  <button
                    key={pillIdx}
                    type="button"
                    aria-label={`Page ${pillIdx + 1}`}
                    onClick={() => scrollToMobilePage(pillIdx)}
                    className={`h-2 rounded-full transition-all ${
                      activeMobilePage === pillIdx
                        ? "w-6 bg-accent"
                        : "w-2 bg-border"
                    }`}
                  />
                ))}
              </div>

              <ul className="hidden md:grid md:grid-cols-3 md:gap-3">
                {summary.recentOrders.map((order) => (
                  <li key={order.id} className="h-full">
                    {renderOrderCard(order)}
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </div>
    </AdminShell>
  );
}
