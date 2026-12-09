"use client";

import Link from "next/link";
import Image from "next/image";
import { formatNaira } from "../../../data/storeData";
import { AdminOrder } from "../../../data/adminMockData";

export interface OrderCardProps {
  order: AdminOrder;
  href?: string;
}

export default function OrderCard({
  order,
  href = "/admin/orders",
}: OrderCardProps) {
  return (
    <Link
      href={href}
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
}
