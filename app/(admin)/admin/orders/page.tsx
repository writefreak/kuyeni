"use client";

import { useMemo, useState } from "react";
import AdminShell from "../../../../components/admin/AdminShell";
import OrdersTable from "../../../../components/admin/OrdersTable";
import PageHeader from "../../../../components/admin/PageHeader";
import { MOCK_ORDERS } from "../../../../data/adminMockData";
import SearchBar from "../../../../components/shared/searchbar";

export default function AdminOrdersPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredOrders = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return MOCK_ORDERS;

    return MOCK_ORDERS.filter(
      (order) =>
        order.customerName.toLowerCase().includes(query) ||
        order.productName.toLowerCase().includes(query) ||
        order.id.toLowerCase().includes(query) ||
        order.phone.toLowerCase().includes(query) ||
        order.address.toLowerCase().includes(query) ||
        order.categoryName.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  return (
    <AdminShell>
      <PageHeader
        title="Customer Orders"
        description="Track customer orders, delivery addresses, total amounts, and deposit amounts paid here"
      />

      <div className="">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search orders by customer, product, phone, or address..."
          ariaLabel="Search customer orders"
        />
      </div>

      <OrdersTable orders={filteredOrders} />
    </AdminShell>
  );
}
