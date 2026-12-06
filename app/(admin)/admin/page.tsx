import Link from "next/link";
import { ShoppingBag, CalendarCheck, Banknote, Wallet } from "lucide-react";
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

export default function AdminDashboardPage() {
  const summary = buildDashboardSummary(
    MOCK_ORDERS,
    INITIAL_ADMIN_PRODUCTS,
    INITIAL_ADMIN_CATEGORIES,
  );

  const statCards = [
    {
      label: "Total orders",
      value: String(summary.totalOrders),
      supportingText: "All recorded customer orders",
      icon: <ShoppingBag className="w-5 h-5 stroke-[1.75]" />,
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
      icon: <Banknote className="w-5 h-5 stroke-[1.75]" />,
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
            trend={stat.trend}
          />
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-3xl bg-surface border border-border p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-text-primary">
              Top products by orders
            </h2>
            <span className="text-xs font-medium text-text-muted">
              Ranked by order count
            </span>
          </div>

          {summary.topProducts.length === 0 ? (
            <p className="text-sm text-text-secondary">
              No product orders have been recorded yet.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {summary.topProducts.map((item) => (
                <li
                  key={item.productId}
                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-text-primary truncate">
                      {item.productName}
                    </p>
                    <p className="text-xs text-text-secondary">
                      {item.categoryName} · {item.unitsSold} units sold
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold text-text-primary">
                      {item.orderCount}{" "}
                      {item.orderCount === 1 ? "order" : "orders"}
                    </p>
                    <p className="text-xs text-text-muted">
                      {formatNaira(item.totalRevenue)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-3xl bg-surface border border-border p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-text-primary">
              Orders per category
            </h2>
            <span className="text-xs font-medium text-text-muted">
              Share of total orders
            </span>
          </div>

          <div className="space-y-3.5">
            {summary.ordersPerCategory.map((category) => (
              <div key={category.categoryId} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-text-primary">
                    {category.categoryName}
                  </span>
                  <span className="text-xs font-semibold text-text-secondary">
                    {category.orderCount} ({category.sharePercent}%)
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-bg-secondary border border-border overflow-hidden">
                  <div
                    className="h-full rounded-full bg-accent transition-all duration-300"
                    style={{ width: `${category.sharePercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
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
