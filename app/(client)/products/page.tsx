import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "../../../data/storeData";
import ProductsCatalogClient from "./products-catalog";

export default function ProductsCatalogPage() {
  return (
    <main className="min-h-screen bg-[#FCFCFB] bg-linear-to-br from-accent/8 via-transparent to-accent/5 text-text-primary pt-28 pb-20 px-4 sm:px-6 lg:px-14">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6 flex pt-5 items-center justify-between gap-4 text-xs sm:text-sm text-text-secondary">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-medium hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        <ProductsCatalogClient products={PRODUCTS} categories={CATEGORIES} />
      </div>
    </main>
  );
}
