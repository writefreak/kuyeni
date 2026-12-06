import AdminShell from "../../../../components/admin/AdminShell";
import OrdersTable from "../../../../components/admin/OrdersTable";
import PageHeader from "../../../../components/admin/PageHeader";
import { MOCK_ORDERS } from "../../../../data/adminMockData";

export default function AdminOrdersPage() {
  return (
    <AdminShell>
      <PageHeader
        title="Orders"
        description="Read-only record of customer orders, delivery addresses, total amounts, and deposit amounts paid."
      />
      <OrdersTable orders={MOCK_ORDERS} />
    </AdminShell>
  );
}
