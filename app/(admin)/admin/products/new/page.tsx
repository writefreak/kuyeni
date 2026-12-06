import AdminShell from "../../../../../components/admin/AdminShell";
import PageHeader from "../../../../../components/admin/PageHeader";
import ProductForm from "../../../../../components/admin/ProductForm";
import { INITIAL_ADMIN_CATEGORIES } from "../../../../../data/adminMockData";

export default function NewProductPage() {
  return (
    <AdminShell>
      <PageHeader
        title="Add product"
        description="Create a new product entry with pricing, deposit preview, visibility setting, and local image previews."
      />

      <ProductForm
        categories={INITIAL_ADMIN_CATEGORIES}
        submitLabel="Save product"
      />
    </AdminShell>
  );
}
