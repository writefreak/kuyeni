import AdminShell from "../../../../components/admin/AdminShell";
import CategoriesManager from "../../../../components/admin/CategoriesManager";
import PageHeader from "../../../../components/admin/PageHeader";
import { INITIAL_ADMIN_CATEGORIES } from "../../../../data/adminMockData";

export default function AdminCategoriesPage() {
  return (
    <AdminShell>
      <PageHeader
        title="Categories"
        description="Add new categories, rename existing categories inline, or remove categories with confirmation."
      />

      <CategoriesManager initialCategories={INITIAL_ADMIN_CATEGORIES} />
    </AdminShell>
  );
}
