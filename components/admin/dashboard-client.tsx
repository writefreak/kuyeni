"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CalendarCheck,
  Wallet,
  PackageCheck,
  HandCoins,
  ArrowUpRight,
} from "lucide-react";
import { formatNaira, type CategoryItem } from "../../data/storeData";
import StatCard from "./StatCard";
import AdminShell from "./AdminShell";
import PageHeader from "./PageHeader";
import {
  buildDashboardSummary,
  type AdminOrder,
  type AdminProduct,
} from "../../data/adminMockData";
import { TopProductsChart } from "./top-products-chart";

interface AdminDashboardClientProps {
  orders: AdminOrder[];
  products: AdminProduct[];
  categories: CategoryItem[];
  error?: string | null;
}

export default function AdminDashboardClient({
  orders,
  products,
  categories,
  error = null,
}: AdminDashboardClientProps) {
  const [activeMobilePage, setActiveMobilePage] = useState(0);
  const mobileScrollRef = useRef<HTMLDivElement>(null);

  const summary = buildDashboardSummary(orders, products, categories);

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
    },
    {
      label: "Orders today",
      value: String(summary.ordersToday),
      supportingText: "Placed on the current day",
      icon: <CalendarCheck className="w-5 h-5 stroke-[1.75]" />,
    },
    {
      label: "Total order value",
      value: formatNaira(summary.totalOrderValue),
      supportingText: "Combined gross order value",
      icon: <HandCoins className="w-5 h-5 stroke-[1.75]" />,
    },
    {
      label: "Deposits collected",
      value: formatNaira(summary.depositsCollected),
      supportingText: "Confirmed 30% order deposits",
      icon: <Wallet className="w-5 h-5 stroke-[1.75]" />,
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
          src={order.productImage || "/blender.jpg"}
          alt={order.productName}
          fill
          sizes="160px"
          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />

        {order.categoryName && (
          <span className="liquid-glass-dark-overlay absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[10px] font-semibold text-white">
            {order.categoryName}
          </span>
        )}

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
            {order.depositStatus === "paid" ? "Paid" : "Unpaid"}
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

      {error ? (
        <div className="rounded-3xl border border-border bg-surface p-6 text-sm text-red-600">
          {error}
        </div>
      ) : (
        <>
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
            <TopProductsChart products={products} categories={categories} />
          </div>

          <div className="gap-6 pt-10 pb-20 md:pb-10">
            <section aria-label="Recent orders" className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl md:text-2xl font-bold text-text-primary">
                  Recent orders
                </h2>
                <Link
                  href="/admin/orders"
                  className="text-accent underline hover:text-accent-hover flex items-center text-xs md:text-sm"
                >
                  View orders
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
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
        </>
      )}
    </AdminShell>
  );
}
