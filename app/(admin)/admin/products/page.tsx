import Link from "next/link";
import { Plus } from "lucide-react";
import AdminShell from "../../../../components/admin/AdminShell";
import PageHeader from "../../../../components/admin/PageHeader";
import Button from "../../../../components/admin/Button";
import ProductsListClient from "../../../../components/admin/ProductsListClient";
import { INITIAL_ADMIN_PRODUCTS } from "../../../../data/adminMockData";

export default function AdminProductsPage() {
  return (
    <AdminShell>
      <PageHeader
        title="Products"
        description="Create and manage KUYENI products and their visibility status"
      />

      <ProductsListClient initialProducts={INITIAL_ADMIN_PRODUCTS} />
    </AdminShell>
  );
}
