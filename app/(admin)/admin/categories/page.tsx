import AdminShell from "../../../../components/admin/AdminShell";
import CategoriesManager from "../../../../components/admin/CategoriesManager";
import PageHeader from "../../../../components/admin/PageHeader";
import { getCategories } from "../../../../lib/db/queries";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const initialCategories = await getCategories();

  return (
    <AdminShell>
      <PageHeader
        title="Categories"
        description="Add new categories, rename existing categories inline, or remove categories with confirmation."
      />

      <CategoriesManager initialCategories={initialCategories} />
    </AdminShell>
  );
}
