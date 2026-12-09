"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, CheckCircle2, Clock } from "lucide-react";
import OrderCard from "../../app/(admin)/admin/order-card";
import type {
  AdminOrder,
  DepositPaymentStatus,
} from "../../data/adminMockData";
import { formatNaira } from "../../data/storeData";
import EmptyState from "./EmptyState";

interface OrdersTableProps {
  orders: AdminOrder[];
  onTogglePaidStatus?: (
    orderId: string,
    nextStatus: DepositPaymentStatus,
  ) => void;
}

export default function OrdersTable({
  orders,
  onTogglePaidStatus,
}: OrdersTableProps) {
  const [localOrders, setLocalOrders] = useState<AdminOrder[]>(orders);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  useEffect(() => {
    setLocalOrders(orders);
  }, [orders]);

  useEffect(() => {
    if (!selectedOrderId) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedOrderId(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedOrderId]);

  const selectedOrder =
    localOrders.find((order) => order.id === selectedOrderId) ?? null;

  const handleUpdatePaymentStatus = (
    orderId: string,
    nextStatus: DepositPaymentStatus,
  ) => {
    setLocalOrders((prev) =>
      prev.map((item) =>
        item.id === orderId ? { ...item, depositStatus: nextStatus } : item,
      ),
    );
    onTogglePaidStatus?.(orderId, nextStatus);
  };

  if (localOrders.length === 0) {
    return (
      <EmptyState
        title="No orders found"
        description="Sorry, no orders found yet"
      />
    );
  }

  return (
    <>
      <div className="space-y-3 md:hidden pb-20">
        {localOrders.map((order) => (
          <div
            key={order.id}
            role="button"
            tabIndex={0}
            onClick={(event) => {
              event.preventDefault();
              setSelectedOrderId(order.id);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setSelectedOrderId(order.id);
              }
            }}
            className="cursor-pointer rounded-4xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <OrderCard order={order} />
          </div>
        ))}
      </div>

      <div className="hidden md:grid md:grid-cols-3 xl:grid-cols-3 gap-4">
        {localOrders.map((order) => {
          const isPaid = order.depositStatus === "paid";

          return (
            <article
              key={order.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedOrderId(order.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelectedOrderId(order.id);
                }
              }}
              className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-4xl border border-border bg-surface text-left transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="p-2.5 pb-4">
                <div className="relative aspect-3/2 overflow-hidden rounded-2xl bg-bg-secondary">
                  <Image
                    src={order.productImage}
                    alt={order.productName}
                    fill
                    sizes="(max-width: 1279px) 33vw, 294px"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />

                  <span className="liquid-glass absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-text-primary">
                    {order.categoryName}
                  </span>

                  <p className="absolute bottom-3 right-3 rounded-full bg-white px-3 py-1.5 font-heading text-base font-extrabold text-text-primary shadow-sm">
                    {formatNaira(order.totalAmount)}
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col px-4 pb-2 sm:pt-1">
                <p className="text-xs text-text-muted">{order.date}</p>

                <h3 className="mt-1 line-clamp-1 text-lg font-semibold leading-snug text-text-primary">
                  {order.customerName}
                </h3>

                <p className="mt-1 line-clamp-1 text-sm font-medium text-text-secondary">
                  {order.productName} x {order.quantity}
                </p>

                <p className="mt-2 line-clamp-1 text-xs text-text-secondary">
                  {order.phone}
                </p>

                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-text-muted">
                  {order.address}
                </p>
              </div>

              <div className="flex items-center justify-end p-3">
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-2 text-xs font-semibold ${
                    isPaid
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-amber-50 text-amber-800 border-amber-200"
                  }`}
                >
                  {isPaid ? "Paid" : "Unpaid"} {formatNaira(order.depositPaid)}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {selectedOrder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-sheet-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <div
            aria-hidden="true"
            onClick={() => setSelectedOrderId(null)}
            className="fixed inset-0 bg-black/45 backdrop-blur-[1px] transition-opacity"
          />

          <aside className="relative z-10 ml-auto flex h-full scrollbar-none w-full max-w-md flex-col border-l border-border bg-surface shadow-2xl animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                {/* <p className="text-xs font-medium text-text-muted">
                  Order {selectedOrder.id}
                </p> */}
                <h2
                  id="order-sheet-title"
                  className="text-lg font-bold text-text-primary"
                >
                  Order details
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close order details"
                onClick={() => setSelectedOrderId(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg-secondary text-text-secondary transition-colors hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              <div className="overflow-hidden rounded-3xl border border-border bg-bg-secondary/50">
                <div className="relative h-52 w-full bg-bg-secondary">
                  <Image
                    src={selectedOrder.productImage}
                    alt={selectedOrder.productName}
                    fill
                    sizes="(max-width: 448px) 100vw, 448px"
                    className="object-cover object-center"
                  />
                  <span className="liquid-glass-dark-overlay absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-white">
                    {selectedOrder.categoryName}
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="text-base font-bold text-text-primary">
                    {selectedOrder.productName}
                  </h3>
                  <p className="mt-1 text-xs text-text-secondary">
                    {formatNaira(selectedOrder.unitPrice)} x{" "}
                    {selectedOrder.quantity}
                  </p>
                </div>
              </div>

              <div className="space-y-3 rounded-3xl border border-border bg-surface p-4 text-sm">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                  Customer information
                </h4>

                <div className="flex justify-between gap-4">
                  <span className="text-text-secondary">Customer</span>
                  <span className="text-right font-semibold text-text-primary">
                    {selectedOrder.customerName}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-text-secondary">Phone</span>
                  <span className="text-right font-medium text-text-primary">
                    {selectedOrder.phone}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-text-secondary">Date</span>
                  <span className="text-right font-medium text-text-primary">
                    {selectedOrder.date}
                  </span>
                </div>

                <div className="space-y-1 border-t border-border pt-2.5">
                  <span className="block text-text-secondary">
                    Delivery address
                  </span>
                  <p className="font-medium text-text-primary line-clamp-1">
                    {selectedOrder.address}
                  </p>
                </div>
              </div>

              <div className="space-y-3 rounded-3xl border border-border bg-surface p-4 text-sm">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                  Payment summary
                </h4>

                <div className="flex justify-between gap-4">
                  <span className="text-text-secondary">Total amount</span>
                  <span className="font-extrabold text-text-primary">
                    {formatNaira(selectedOrder.totalAmount)}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-text-secondary">30% deposit</span>
                  <span className="font-bold text-text-primary">
                    {formatNaira(selectedOrder.depositPaid)}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-text-secondary">
                    Balance on delivery
                  </span>
                  <span className="font-semibold text-text-primary">
                    {formatNaira(
                      Math.max(
                        0,
                        selectedOrder.totalAmount - selectedOrder.depositPaid,
                      ),
                    )}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-border pt-2.5">
                  <span className="text-text-secondary">Deposit status</span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                      selectedOrder.depositStatus === "paid"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-amber-200 bg-amber-50 text-amber-800"
                    }`}
                  >
                    {selectedOrder.depositStatus === "paid" ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Paid
                      </>
                    ) : (
                      <>
                        <Clock className="h-3.5 w-3.5" />
                        Not paid
                      </>
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-border bg-surface p-4">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    handleUpdatePaymentStatus(selectedOrder.id, "paid")
                  }
                  className={`flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors ${
                    selectedOrder.depositStatus === "paid"
                      ? "bg-emerald-600 text-white"
                      : "border border-border bg-bg-secondary text-text-primary hover:bg-emerald-50 hover:text-emerald-700"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Mark as paid
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleUpdatePaymentStatus(selectedOrder.id, "pending")
                  }
                  className={`flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors ${
                    selectedOrder.depositStatus === "pending"
                      ? "bg-amber-600 text-white"
                      : "border border-border bg-bg-secondary text-text-primary hover:bg-amber-50 hover:text-amber-800"
                  }`}
                >
                  <Clock className="h-4 w-4" />
                  Mark as unpaid
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
