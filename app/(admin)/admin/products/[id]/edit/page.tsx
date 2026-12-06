import Link from "next/link";
import {
  INITIAL_ADMIN_CATEGORIES,
  INITIAL_ADMIN_PRODUCTS,
} from "../../../../../../data/adminMockData";
import AdminShell from "../../../../../../components/admin/AdminShell";
import ProductForm from "../../../../../../components/admin/ProductForm";
import PageHeader from "../../../../../../components/admin/PageHeader";
import EmptyState from "../../../../../../components/admin/EmptyState";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const { id } = await params;
  const product = INITIAL_ADMIN_PRODUCTS.find((item) => item.id === id);

  return (
    <AdminShell>
      <PageHeader
        title="Edit product"
        description="Update product details, pricing breakdown, visibility toggle, or image previews."
      />

      {product ? (
        <ProductForm
          categories={INITIAL_ADMIN_CATEGORIES}
          product={product}
          submitLabel="Update product"
        />
      ) : (
        <EmptyState
          title="Product not found"
          description="The requested product could not be found in the sample catalog."
          action={
            <Link
              href="/admin/products"
              className="text-sm font-semibold text-accent-hover underline underline-offset-4"
            >
              Return to products
            </Link>
          }
        />
      )}
    </AdminShell>
  );
}
