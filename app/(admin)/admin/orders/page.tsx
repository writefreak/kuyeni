"use client";

import { useEffect, useMemo, useState } from "react";
import AdminShell from "../../../../components/admin/AdminShell";
import OrdersTable from "../../../../components/admin/OrdersTable";
import PageHeader from "../../../../components/admin/PageHeader";
import SearchBar from "../../../../components/shared/searchbar";
import type {
  AdminOrder,
  DepositPaymentStatus,
} from "../../../../data/adminMockData";
import { getOrders, setOrderPaidStatus } from "../../../actions/order";

function OrdersSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-20">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col overflow-hidden rounded-4xl border border-border bg-surface animate-pulse"
        >
          <div className="p-2.5 pb-4">
            <div className="aspect-3/2 w-full rounded-2xl bg-bg-secondary" />
          </div>
          <div className="space-y-2.5 px-4 pb-3">
            <div className="h-3 w-20 rounded-full bg-bg-secondary" />
            <div className="h-5 w-36 rounded-full bg-bg-secondary" />
            <div className="h-4 w-44 rounded-full bg-bg-secondary" />
            <div className="h-3 w-28 rounded-full bg-bg-secondary" />
            <div className="h-3 w-full rounded-full bg-bg-secondary" />
          </div>
          <div className="flex justify-end p-3">
            <div className="h-8 w-20 rounded-full bg-bg-secondary" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadOrders() {
      setLoading(true);
      setError(null);

      const res = await getOrders();
      if (cancelled) return;

      if (!res.ok) {
        setError(res.error);
        setOrders([]);
      } else {
        setOrders(res.data);
      }
      setLoading(false);
    }

    loadOrders();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredOrders = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return orders;

    return orders.filter(
      (order) =>
        order.customerName.toLowerCase().includes(query) ||
        order.productName.toLowerCase().includes(query) ||
        order.id.toLowerCase().includes(query) ||
        order.phone.toLowerCase().includes(query) ||
        order.address.toLowerCase().includes(query) ||
        order.categoryName.toLowerCase().includes(query),
    );
  }, [orders, searchQuery]);

  const handleTogglePaidStatus = async (
    orderId: string,
    nextStatus: DepositPaymentStatus,
  ) => {
    const previousOrders = orders;
    setOrders((prev) =>
      prev.map((item) =>
        item.id === orderId ? { ...item, depositStatus: nextStatus } : item,
      ),
    );

    const res = await setOrderPaidStatus(orderId, nextStatus);
    if (!res.ok) {
      setOrders(previousOrders);
    }
  };

  return (
    <AdminShell>
      <PageHeader
        title="Customer Orders"
        description="Track customer orders, delivery addresses, total amounts, and payment status here"
      />

      <div>
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search orders by customer, product, phone, or address..."
          ariaLabel="Search customer orders"
        />
      </div>

      {loading ? (
        <OrdersSkeleton />
      ) : error ? (
        <div className="rounded-3xl border border-border bg-surface p-8 text-center text-sm text-red-600">
          {error}
        </div>
      ) : (
        <OrdersTable
          orders={filteredOrders}
          onTogglePaidStatus={handleTogglePaidStatus}
        />
      )}
    </AdminShell>
  );
}
