"use client";

import Link from "next/link";
import {
  CalendarCheck,
  Wallet,
  PackageCheck,
  HandCoins,
  TrendingUp,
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

  return (
    <AdminShell>
      <PageHeader
        title="Store dashboard"
        description="View your recent activity here"
      />
      <section
        aria-label="Key store metrics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 rounded-3xl bg-surface border border-border p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-text-primary">
              Five most recent orders
            </h2>
            <Link
              href="/admin/orders"
              className="text-sm font-semibold text-accent-hover hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary rounded"
            >
              View all orders
            </Link>
          </div>

          {summary.recentOrders.length === 0 ? (
            <p className="text-sm text-text-secondary">
              No recent orders available.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {summary.recentOrders.map((order) => (
                <li
                  key={order.id}
                  className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                >
                  <div>
                    <p className="text-sm font-semibold text-text-primary">
                      {order.customerName} ·{" "}
                      <span className="font-normal text-text-secondary">
                        {order.productName}
                      </span>
                    </p>
                    <p className="text-xs text-text-muted">
                      {order.id} · {order.date} · Qty {order.quantity}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 sm:text-right">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold border ${
                        order.depositStatus === "paid"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-amber-50 text-amber-800 border-amber-200"
                      }`}
                    >
                      Paid now: {formatNaira(order.depositPaid)}
                    </span>
                    <span className="text-sm font-bold text-text-primary">
                      {formatNaira(order.totalAmount)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-3xl bg-surface border border-border p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-text-primary">
              Catalog summary
            </h2>
            <p className="text-sm text-text-secondary">
              Current product count across your catalog and how many listings
              are hidden from shoppers.
            </p>
          </div>

          <div className="rounded-2xl bg-bg-secondary border border-border p-4 space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-text-secondary">
                Total products
              </span>
              <span className="text-2xl font-bold text-text-primary font-heading">
                {summary.totalProductsCount}
              </span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border">
              <span className="text-sm font-medium text-text-secondary">
                Hidden products
              </span>
              <span className="inline-flex items-center rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                {summary.hiddenProductsCount} hidden
              </span>
            </div>
          </div>

          <Link
            href="/admin/products"
            className="text-sm font-semibold text-text-primary hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary rounded"
          >
            Manage products
          </Link>
        </section>
      </div>
    </AdminShell>
  );
}
