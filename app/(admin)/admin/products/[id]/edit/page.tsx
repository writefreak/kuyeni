import Link from "next/link";
import AdminShell from "../../../../../../components/admin/AdminShell";
import ProductForm from "../../../../../../components/admin/ProductForm";
import PageHeader from "../../../../../../components/admin/PageHeader";
import EmptyState from "../../../../../../components/admin/EmptyState";
import type { AdminProduct } from "../../../../../../data/adminMockData";
import {
  getCategories,
  getProduct,
  type ProductView,
} from "../../../../../../lib/db/queries";

export const dynamic = "force-dynamic";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

function toFormProduct(product: ProductView): AdminProduct {
  const images = product.images.map((image) => image.url);

  return {
    id: product.id,
    name: product.name,
    category: product.categoryName,
    categoryId: product.categoryId,
    description: product.description ?? undefined,
    summary: product.summary ?? product.description ?? "",
    badge: product.badge ?? undefined,
    videoUrl: product.videoUrl ?? undefined,
    price: product.price,
    inStock: product.inStock,
    isTrending: product.isTrending,
    isHidden: product.isHidden,
    whatsInTheBox: product.whatsInTheBox,
    careNotes: product.careNotes,
    howToUse: product.howToUse,
    highlights: product.highlights,
    specs: product.specs,
    image: images[0] ?? "",
    images,
  };
}

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    getProduct(id),
    getCategories(),
  ]);

  return (
    <AdminShell>
      <PageHeader
        title="Edit product"
        description="Update product details, pricing, visibility, or images."
      />

      {product ? (
        <ProductForm
          categories={categories}
          product={toFormProduct(product)}
          submitLabel="Update product"
        />
      ) : (
        <EmptyState
          title="Product not found"
          description="This product does not exist or may have been removed."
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
