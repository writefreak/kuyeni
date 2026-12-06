import type { AdminOrder } from "../../data/adminMockData";
import { formatNaira } from "../../data/storeData";
import OrderCard from "./OrderCard";
import EmptyState from "./EmptyState";

interface OrdersTableProps {
  orders: AdminOrder[];
}

export default function OrdersTable({ orders }: OrdersTableProps) {
  if (orders.length === 0) {
    return (
      <EmptyState
        title="No orders found"
        description="Customer orders placed for KUYENI products will appear here once available."
      />
    );
  }

  return (
    <>
      <div className="space-y-3 md:hidden">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>

      <div className="hidden md:block rounded-3xl bg-surface border border-border overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-bg-secondary text-xs font-semibold text-text-secondary">
              <th scope="col" className="py-3.5 px-4">
                Date
              </th>
              <th scope="col" className="py-3.5 px-4">
                Customer
              </th>
              <th scope="col" className="py-3.5 px-4">
                Phone
              </th>
              <th scope="col" className="py-3.5 px-4">
                Address
              </th>
              <th scope="col" className="py-3.5 px-4">
                Product
              </th>
              <th scope="col" className="py-3.5 px-4">
                Quantity
              </th>
              <th scope="col" className="py-3.5 px-4">
                Total
              </th>
              <th scope="col" className="py-3.5 px-4">
                Paid now
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-sm">
            {orders.map((order) => {
              const isPaid = order.depositStatus === "paid";

              return (
                <tr
                  key={order.id}
                  className="hover:bg-bg-secondary/70 transition-colors"
                >
                  <td className="py-3.5 px-4 text-text-secondary whitespace-nowrap">
                    {order.date}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-text-primary whitespace-nowrap">
                    {order.customerName}
                  </td>
                  <td className="py-3.5 px-4 text-text-secondary whitespace-nowrap">
                    {order.phone}
                  </td>
                  <td className="py-3.5 px-4 text-text-secondary max-w-xs">
                    {order.address}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-text-primary">
                    {order.productName}
                  </td>
                  <td className="py-3.5 px-4 text-text-primary">
                    {order.quantity}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-text-primary whitespace-nowrap">
                    {formatNaira(order.totalAmount)}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold border ${
                        isPaid
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-amber-50 text-amber-800 border-amber-200"
                      }`}
                    >
                      {formatNaira(order.depositPaid)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
