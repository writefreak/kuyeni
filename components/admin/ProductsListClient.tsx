"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Flame, Pencil, Plus, Trash2 } from "lucide-react";
import { formatNaira } from "../../data/storeData";
import Button from "./Button";
import ConfirmDialog from "./ConfirmDialog";
import EmptyState from "./EmptyState";
// import { AdminProduct } from "../../data/adminMockData";
import SearchBar from "../shared/searchbar";

export interface AdminProductListItem {
  id: string;
  name: string;
  category: string;
  summary: string;
  image: string;
  price: number;
  isHidden: boolean;
  isTrending: boolean;
}

interface ProductsListClientProps {
  initialProducts: AdminProductListItem[];
}

export default function ProductsListClient({
  initialProducts,
}: ProductsListClientProps) {
  const [products, setProducts] =
    useState<AdminProductListItem[]>(initialProducts);
  const [searchQuery, setSearchQuery] = useState("");
  const [pendingDelete, setPendingDelete] =
    useState<AdminProductListItem | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return products;

    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.summary.toLowerCase().includes(query),
    );
  }, [products, searchQuery]);

  function handleConfirmDelete() {
    if (!pendingDelete) return;
    setProducts((prev) => prev.filter((item) => item.id !== pendingDelete.id));
    setPendingDelete(null);
  }

  function handleToggleTrending(productId: string) {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === productId
          ? { ...item, isTrending: !item.isTrending }
          : item,
      ),
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        title="No products in catalog"
        description="Add a new product to start listing items in the KUYENI catalog."
        action={
          <Link href="/admin/products/new" className="hidden sm:inline-flex">
            <Button>
              <Plus className="h-4 w-4" />
              <span>Add product</span>
            </Button>
          </Link>
        }
      />
    );
  }

  return (
    <>
      <div className="mb-5 flex items-center gap-2 sm:gap-3">
        <div className="flex-1">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search products by name, category, or summary..."
            ariaLabel="Search products"
          />
        </div>

        {/* Mobile: icon-only button */}
        <Link
          href="/admin/products/new"
          aria-label="Add product"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-colors hover:bg-accent-hover sm:hidden"
        >
          <Plus className="h-4 w-4" />
        </Link>

        {/* Desktop: labeled button */}
        <Link
          href="/admin/products/new"
          className="hidden shrink-0 sm:inline-flex"
        >
          <Button>
            <Plus className="h-4 w-4" />
            <span>Add product</span>
          </Button>
        </Link>
      </div>

      {filteredProducts.length === 0 ? (
        <EmptyState
          title="No matching products"
          description={`No products matched "${searchQuery}". Try another keyword.`}
          action={
            <Button onClick={() => setSearchQuery("")}>Clear search</Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-3">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex h-full w-full flex-col overflow-hidden rounded-4xl border bg-white text-left transition-shadow hover:shadow-md"
            >
              <div className="p-2.5 pb-2 md:pb-4">
                <div className="relative aspect-6/5 overflow-hidden rounded-2xl bg-slate-100 sm:aspect-3/2">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 639px) 214px, 294px"
                  />

                  {product.category && (
                    <span className="liquid-glass absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold text-text-primary">
                      {product.category}
                    </span>
                  )}

                  <span
                    className={`absolute top-3 right-3 inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold border ${
                      product.isHidden
                        ? "bg-amber-50 text-amber-800 border-amber-200"
                        : "bg-emerald-50 text-emerald-700 border-emerald-200"
                    }`}
                  >
                    {product.isHidden ? "Hidden" : "Visible"}
                  </span>

                  <p className="absolute bottom-3 right-3 rounded-full bg-white px-3 py-1.5 font-heading text-sm font-extrabold text-text-primary shadow-sm md:text-base">
                    {formatNaira(product.price)}
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col px-4 pt-4 pb-2 sm:pt-5">
                <h2 className="line-clamp-1 text-sm font-semibold leading-snug text-text-primary md:text-lg">
                  {product.name}
                </h2>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-text-secondary md:text-sm">
                  {product.summary}
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 p-3">
                <button
                  type="button"
                  onClick={() => handleToggleTrending(product.id)}
                  aria-pressed={Boolean(product.isTrending)}
                  aria-label={
                    product.isTrending
                      ? "Remove from trending"
                      : "Mark trending"
                  }
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold transition-colors cursor-pointer sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3.5 sm:py-2.5 ${
                    product.isTrending
                      ? "border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100"
                      : "border-border bg-surface text-text-primary hover:bg-bg-secondary"
                  }`}
                >
                  <Flame
                    className={`h-3.5 w-3.5 ${
                      product.isTrending ? "fill-amber-500 text-amber-600" : ""
                    }`}
                  />
                  <span className="hidden sm:inline">
                    {product.isTrending ? "Trending" : "Trending"}
                  </span>
                </button>

                <Link
                  href={`/admin/products/${product.id}/edit`}
                  aria-label={`Edit ${product.name}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface hover:bg-bg-secondary text-xs font-semibold text-text-primary transition-colors sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3.5 sm:py-2.5"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Edit</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setPendingDelete(product)}
                  aria-label={`Delete ${product.name}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-xs font-medium text-white transition-colors hover:bg-red-400 cursor-pointer sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3.5 sm:py-2.5"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Delete</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={pendingDelete !== null}
        title="Delete product"
        description={
          pendingDelete
            ? `Are you sure you want to remove "${pendingDelete.name}" from the preview list?`
            : ""
        }
        confirmLabel="Delete product"
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </>
  );
}
