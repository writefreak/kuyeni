import AdminShell from "../../../../components/admin/AdminShell";
import PageHeader from "../../../../components/admin/PageHeader";
import ProductsListClient, {
  type AdminProductListItem,
} from "../../../../components/admin/ProductsListClient";
import { getProducts } from "../../../../lib/db/queries";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await getProducts();

  const items: AdminProductListItem[] = products.flatMap((product) =>
    product.image
      ? [
          {
            id: product.id,
            name: product.name,
            category: product.categoryName,
            summary: product.summary ?? product.description ?? "",
            image: product.image,
            price: product.price,
            isHidden: product.isHidden,
            isTrending: product.isTrending,
          },
        ]
      : [],
  );

  return (
    <AdminShell>
      <PageHeader
        title="Products"
        description="Create and manage KUYENI products and their visibility status"
      />

      <ProductsListClient initialProducts={items} />
    </AdminShell>
  );
}
