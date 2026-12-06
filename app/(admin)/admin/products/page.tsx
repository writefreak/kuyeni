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
        description="Browse catalog items, check visibility status, edit product details, or add a new item."
        action={
          <Link href="/admin/products/new">
            <Button>
              <Plus className="h-4 w-4" />
              <span>Add product</span>
            </Button>
          </Link>
        }
      />

      <ProductsListClient initialProducts={INITIAL_ADMIN_PRODUCTS} />
    </AdminShell>
  );
}
