"use client";

import { useState } from "react";
import Link from "next/link";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { formatNaira } from "../../data/storeData";
import Button from "./Button";
import ConfirmDialog from "./ConfirmDialog";
import EmptyState from "./EmptyState";
import { AdminProduct } from "../../data/adminMockData";

interface ProductsListClientProps {
  initialProducts: AdminProduct[];
}

export default function ProductsListClient({
  initialProducts,
}: ProductsListClientProps) {
  const [products, setProducts] = useState<AdminProduct[]>(initialProducts);
  const [pendingDelete, setPendingDelete] = useState<AdminProduct | null>(null);

  function handleConfirmDelete() {
    if (!pendingDelete) return;
    setProducts((prev) => prev.filter((item) => item.id !== pendingDelete.id));
    setPendingDelete(null);
  }

  if (products.length === 0) {
    return (
      <EmptyState
        title="No products in catalog"
        description="Add a new product to start listing items in the KUYENI catalog."
        action={
          <Link href="/admin/products/new">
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {products.map((product) => (
          <article
            key={product.id}
            className="rounded-3xl bg-surface border border-border overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[4/3] w-full bg-bg-secondary border-b border-border overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-text-secondary">
                    {product.category}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border ${
                      product.isHidden
                        ? "bg-amber-50 text-amber-800 border-amber-200"
                        : "bg-emerald-50 text-emerald-700 border-emerald-200"
                    }`}
                  >
                    {product.isHidden ? "Hidden" : "Visible"}
                  </span>
                </div>

                <h2 className="text-base font-bold text-text-primary leading-snug">
                  {product.name}
                </h2>

                <p className="text-lg font-extrabold text-text-primary font-heading">
                  {formatNaira(product.price)}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-2 flex items-center gap-2.5">
              <Link
                href={`/admin/products/${product.id}/edit`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-2xl border border-border bg-surface hover:bg-bg-secondary px-3.5 py-2.5 text-xs font-semibold text-text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit</span>
              </Link>

              <Button
                variant="danger"
                size="sm"
                onClick={() => setPendingDelete(product)}
                className="px-3.5 py-2.5"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete</span>
              </Button>
            </div>
          </article>
        ))}
      </div>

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
