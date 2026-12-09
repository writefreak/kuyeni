import AdminShell from "../../../../components/admin/AdminShell";
import OrdersTable from "../../../../components/admin/OrdersTable";
import PageHeader from "../../../../components/admin/PageHeader";
import { MOCK_ORDERS } from "../../../../data/adminMockData";

export default function AdminOrdersPage() {
  return (
    <AdminShell>
      <PageHeader
        title="Customer Orders"
        description="Track customer orders, delivery addresses, total amounts, and deposit amounts paid here"
      />
      <OrdersTable orders={MOCK_ORDERS} />
    </AdminShell>
  );
}
