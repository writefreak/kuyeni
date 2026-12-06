import type { AdminOrder } from "../../data/adminMockData";
import { formatNaira } from "../../data/storeData";

interface OrderCardProps {
  order: AdminOrder;
}

export default function OrderCard({ order }: OrderCardProps) {
  const isPaid = order.depositStatus === "paid";

  return (
    <article className="rounded-3xl bg-surface border border-border p-5 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-text-muted">
            {order.id} · {order.date}
          </p>
          <h2 className="text-base font-bold text-text-primary mt-0.5">
            {order.customerName}
          </h2>
          <p className="text-xs text-text-secondary mt-0.5">{order.phone}</p>
        </div>

        <span
          className={`shrink-0 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold border ${
            isPaid
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : "bg-amber-50 text-amber-800 border-amber-200"
          }`}
        >
          Paid now: {formatNaira(order.depositPaid)}
        </span>
      </div>

      <p className="text-xs text-text-secondary leading-relaxed">
        {order.address}
      </p>

      <div className="pt-3 border-t border-border flex items-center justify-between gap-3 text-sm">
        <div className="min-w-0">
          <p className="font-semibold text-text-primary truncate">
            {order.productName}
          </p>
          <p className="text-xs text-text-muted">Quantity: {order.quantity}</p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-xs text-text-muted">Total</p>
          <p className="font-bold text-text-primary">
            {formatNaira(order.totalAmount)}
          </p>
        </div>
      </div>
    </article>
  );
}
