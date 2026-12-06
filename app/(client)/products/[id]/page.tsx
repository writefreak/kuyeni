import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getProductById, getRelatedProducts } from "../../../../data/storeData";
import ProductDetailView from "./product-detail-view";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.image, alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return (
      <main className="min-h-screen bg-bg-primary text-text-primary pt-28 pb-20 px-4 sm:px-6 lg:px-14">
        <div className="max-w-3xl mx-auto rounded-3xl border border-border bg-surface p-8 text-center space-y-4">
          <h1 className="text-2xl font-bold">Product Not Found</h1>
          <p className="text-sm text-text-secondary">
            The item you are looking for is unavailable or no longer listed.
          </p>
          <Link
            href="/#featured"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Featured Goods</span>
          </Link>
        </div>
      </main>
    );
  }

  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <ProductDetailView product={product} relatedProducts={relatedProducts} />
  );
}
