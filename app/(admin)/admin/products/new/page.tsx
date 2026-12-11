import AdminShell from "../../../../../components/admin/AdminShell";
import PageHeader from "../../../../../components/admin/PageHeader";
import ProductForm from "../../../../../components/admin/ProductForm";
import { getCategories } from "../../../../../lib/db/queries";

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <AdminShell>
      <PageHeader
        title="Add product"
        description="Create a new product entry with pricing and visibility setting"
      />

      <ProductForm categories={categories} submitLabel="Save product" />
    </AdminShell>
  );
}
