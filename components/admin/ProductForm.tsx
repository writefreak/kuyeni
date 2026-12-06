"use client";

import { useState } from "react";
import Link from "next/link";
import type { CategoryItem } from "../../data/storeData";
import {
  calculateBalanceAmount,
  calculateDepositAmount,
  type AdminProduct,
} from "../../data/adminMockData";
import { formatNaira } from "../../data/storeData";
import Button from "./Button";
import FormField from "./FormField";
import ImageUploader from "./ImageUploader";

interface ProductFormProps {
  categories: CategoryItem[];
  product?: AdminProduct;
  submitLabel: string;
}

export default function ProductForm({
  categories,
  product,
  submitLabel,
}: ProductFormProps) {
  const [name, setName] = useState(product?.name ?? "");
  const [categoryId, setCategoryId] = useState(
    product?.categoryId ?? (categories[0]?.id ?? ""),
  );
  const [description, setDescription] = useState(
    product?.description ?? product?.summary ?? "",
  );
  const [priceInput, setPriceInput] = useState(
    product ? String(product.price) : "",
  );
  const [isHidden, setIsHidden] = useState(product?.isHidden ?? false);

  const numericPrice = Number(priceInput);
  const depositPreview = calculateDepositAmount(numericPrice);
  const balancePreview = calculateBalanceAmount(numericPrice);

  const initialGallery = product
    ? product.images && product.images.length > 0
      ? product.images
      : [product.image]
    : [];

  return (
    <form
      action="#"
      className="rounded-3xl bg-surface border border-border p-5 sm:p-8 space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormField
          id="product-name"
          label="Product name"
          type="text"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter product name"
          required
        />

        <div className="space-y-1.5">
          <label
            htmlFor="product-category"
            className="block text-sm font-medium text-text-primary"
          >
            Category
          </label>
          <select
            id="product-category"
            name="categoryId"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full rounded-2xl border border-border bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary transition-colors focus:border-text-primary focus:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-text-primary/20"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="product-description"
          className="block text-sm font-medium text-text-primary"
        >
          Description
        </label>
        <textarea
          id="product-description"
          name="description"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Write a clear description for this product."
          className="w-full rounded-2xl border border-border bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:border-text-primary focus:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-text-primary/20"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <FormField
          id="product-price"
          label="Price"
          type="number"
          name="price"
          min={0}
          step="any"
          prefix="₦"
          value={priceInput}
          onChange={(e) => setPriceInput(e.target.value)}
          placeholder="0"
          required
        />

        <div className="rounded-2xl bg-bg-secondary border border-border p-4">
          <span className="block text-xs font-medium text-text-secondary">
            30% deposit (display only)
          </span>
          <span className="mt-1 block text-lg font-bold text-text-primary font-heading">
            {formatNaira(depositPreview)}
          </span>
        </div>

        <div className="rounded-2xl bg-bg-secondary border border-border p-4">
          <span className="block text-xs font-medium text-text-secondary">
            70% balance on delivery (display only)
          </span>
          <span className="mt-1 block text-lg font-bold text-text-primary font-heading">
            {formatNaira(balancePreview)}
          </span>
        </div>
      </div>

      <div className="rounded-2xl bg-bg-secondary border border-border p-4 flex items-center justify-between gap-4">
        <div>
          <label
            htmlFor="hide-product-switch"
            className="text-sm font-semibold text-text-primary block cursor-pointer"
          >
            Hide product
          </label>
          <p className="text-xs text-text-secondary">
            When enabled, this product is hidden from public catalog listings.
          </p>
        </div>

        <button
          id="hide-product-switch"
          type="button"
          role="switch"
          aria-checked={isHidden}
          onClick={() => setIsHidden((prev) => !prev)}
          className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary ${
            isHidden
              ? "bg-accent border-accent"
              : "bg-surface border-border"
          }`}
        >
          <span
            className={`inline-block h-5 w-5 rounded-full bg-white border border-border transition-transform ${
              isHidden ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-text-primary">Product pictures</p>
        <ImageUploader initialImages={initialGallery} />
      </div>

      <div className="pt-4 border-t border-border flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
        <Link
          href="/admin/products"
          className="inline-flex items-center justify-center rounded-2xl border border-border bg-surface hover:bg-bg-secondary px-4 py-2.5 text-sm font-semibold text-text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
        >
          Cancel
        </Link>
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}
