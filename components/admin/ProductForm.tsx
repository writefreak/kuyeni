"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Loader2 } from "lucide-react";
// import type { CategoryItem } from "../../data/storeData";
import { formatNaira } from "../../data/storeData";
import {
  calculateBalanceAmount,
  calculateDepositAmount,
  type AdminProduct,
} from "../../data/adminMockData";
import Button from "./Button";
import ImageUploader from "./ImageUploader";
import ListField from "./list-field";
import {
  addProductImage,
  createProduct,
  updateProduct,
  uploadImageAction,
} from "../../app/(admin)/admin/actions";
import { StoredFile } from "../../lib/db/storage";
import { useRouter } from "next/navigation";
import Toast, { useToast } from "./toast";

interface ProductFormProps {
  categories: { id: string; name: string }[];
  product?: AdminProduct;
  submitLabel: string;
}
const inputClass =
  "h-11 w-full rounded-xl border border-border bg-bg-primary px-3.5 text-xs md:text-sm text-text-primary placeholder:text-text-muted transition-colors hover:border-text-secondary focus:border-text-primary focus:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-text-primary/15";

const cardClass =
  "rounded-2xl border border-border bg-surface p-5 sm:p-6 space-y-5";

const listConfigs = [
  {
    key: "whatsInTheBox",
    label: "What comes with it",
    hint: "Bullet list on storefront",
    placeholder: "e.g. 1 x Blender jar",
    addLabel: "Add item",
  },
  {
    key: "careNotes",
    label: "Care and delivery notes",
    hint: "Bullet list on storefront",
    placeholder: "e.g. Keep away from water",
    addLabel: "Add note",
  },
  {
    key: "howToUse",
    label: "How to use",
    hint: "Step-by-step bullets",
    placeholder: "e.g. Fill the jar with ice and liquid",
    addLabel: "Add step",
  },
] as const;

const switchConfigs = [
  { key: "inStock", label: "In stock", sub: "Available to order" },
  { key: "isTrending", label: "Trending", sub: "Show in trending sections" },
  { key: "isHidden", label: "Hide product", sub: "Keep off storefront" },
] as const;

type ListKey = (typeof listConfigs)[number]["key"];
type SwitchKey = (typeof switchConfigs)[number]["key"];

export default function ProductForm({
  categories,
  product,
  submitLabel,
}: ProductFormProps) {
  const [name, setName] = useState(product?.name ?? "");
  const [categoryId, setCategoryId] = useState(
    product?.categoryId ?? categories[0]?.id ?? "",
  );
  const [categoryOpen, setCategoryOpen] = useState(false);
  const categoryRef = useRef<HTMLDivElement>(null);

  const [badge, setBadge] = useState(product?.badge ?? "");
  const [videoUrl, setVideoUrl] = useState(product?.videoUrl ?? "");
  const [description, setDescription] = useState(
    product?.description ?? product?.summary ?? "",
  );
  const [priceInput, setPriceInput] = useState(
    product ? String(product.price) : "",
  );
  const [optionsLabel, setOptionsLabel] = useState(product?.optionsLabel ?? "");
  const [options, setOptions] = useState<string[]>(product?.options ?? []);
  const [lists, setLists] = useState<Record<ListKey, string[]>>({
    whatsInTheBox: product?.whatsInTheBox ?? [],
    careNotes: product?.careNotes ?? [],
    howToUse: product?.howToUse ?? [],
  });
  const [flags, setFlags] = useState<Record<SwitchKey, boolean>>({
    inStock: product?.inStock ?? true,
    isTrending: product?.isTrending ?? false,
    isHidden: product?.isHidden ?? false,
  });

  useEffect(() => {
    if (!categoryOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!categoryRef.current?.contains(e.target as Node))
        setCategoryOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCategoryOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [categoryOpen]);

  const router = useRouter();
  const { toast, showToast, dismissToast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [pendingImages, setPendingImages] = useState<File[]>([]);

  // async function handleSubmit(e: FormEvent<HTMLFormElement>) {
  //   e.preventDefault();
  //   if (submitting) return;

  //   if (pendingImages.length === 0) {
  //     showToast("error", "Upload at least one image");
  //     return;
  //   }

  //   setSubmitting(true);
  //   try {
  //     const images: StoredFile[] = [];
  //     for (const file of pendingImages) {
  //       const formData = new FormData();
  //       formData.set("bucket", "product-images");
  //       formData.set("file", file);
  //       const uploaded = await uploadImageAction(formData);
  //       if (!uploaded.ok) throw new Error(uploaded.error);
  //       images.push(uploaded.data);
  //     }

  //     const result = await createProduct({
  //       name,
  //       categoryId,
  //       description,
  //       badge,
  //       videoUrl,
  //       price: Number(priceInput),
  //       inStock: flags.inStock,
  //       isTrending: flags.isTrending,
  //       isHidden: flags.isHidden,
  //       whatsInTheBox: lists.whatsInTheBox,
  //       careNotes: lists.careNotes,
  //       howToUse: lists.howToUse,
  //       images,
  //     });
  //     if (!result.ok) throw new Error(result.error);

  //     showToast("success", "Product created");
  //     setTimeout(() => router.push("/admin/products"), 1200);
  //   } catch (error) {
  //     showToast(
  //       "error",
  //       error instanceof Error ? error.message : "Something went wrong",
  //     );
  //     setSubmitting(false);
  //   }
  // }
  async function uploadFile(file: File): Promise<StoredFile> {
    const formData = new FormData();
    formData.set("bucket", "product-images");
    formData.set("file", file);
    const uploaded = await uploadImageAction(formData);
    if (!uploaded.ok) throw new Error(uploaded.error);
    return uploaded.data;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    if (!product && pendingImages.length === 0) {
      showToast("error", "Upload at least one image");
      return;
    }

    const fields = {
      name,
      categoryId,
      description,
      badge,
      videoUrl,
      price: Number(priceInput),
      inStock: flags.inStock,
      isTrending: flags.isTrending,
      isHidden: flags.isHidden,
      whatsInTheBox: lists.whatsInTheBox,
      careNotes: lists.careNotes,
      howToUse: lists.howToUse,
    };

    setSubmitting(true);
    try {
      if (product) {
        const updated = await updateProduct(product.id, fields);
        if (!updated.ok) throw new Error(updated.error);

        for (const file of pendingImages) {
          const stored = await uploadFile(file);
          const added = await addProductImage(product.id, stored);
          if (!added.ok) throw new Error(added.error);
        }

        showToast("success", "Product updated");
      } else {
        const images: StoredFile[] = [];
        for (const file of pendingImages) {
          images.push(await uploadFile(file));
        }

        const created = await createProduct({ ...fields, images });
        if (!created.ok) throw new Error(created.error);

        showToast("success", "Product created");
      }

      setTimeout(() => router.push("/admin/products"), 1200);
    } catch (error) {
      showToast(
        "error",
        error instanceof Error ? error.message : "Something went wrong",
      );
      setSubmitting(false);
    }
  }
  const selectedCategory = categories.find((c) => c.id === categoryId);
  const numericPrice = Number(priceInput) || 0;
  const depositPreview = calculateDepositAmount(numericPrice);
  const balancePreview = calculateBalanceAmount(numericPrice);

  const initialGallery = product
    ? product.images?.length
      ? product.images
      : [product.image]
    : [];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 md:gap-6 items-start">
        {/* Left Column: Main Content */}
        <div className="lg:col-span-8 space-y-6">
          <section className={cardClass}>
            <h2 className="text-base font-bold font-heading text-text-primary">
              Product details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="product-name"
                  className="block text-sm font-medium text-text-primary"
                >
                  Product name
                </label>
                <input
                  id="product-name"
                  type="text"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter product name"
                  required
                  className={inputClass}
                />
              </div>

              <div ref={categoryRef} className="space-y-1.5">
                <span className="block text-sm font-medium text-text-primary">
                  Category
                </span>
                <div className="relative">
                  <button
                    id="product-category"
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={categoryOpen}
                    onClick={() => setCategoryOpen((prev) => !prev)}
                    className={`${inputClass} flex items-center justify-between text-left cursor-pointer`}
                  >
                    <span className="truncate text-xs md:text-sm">
                      {selectedCategory?.name}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-text-secondary transition-transform ${
                        categoryOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {categoryOpen && (
                    <ul
                      role="listbox"
                      className="absolute z-20 mt-1.5 max-h-60 w-full overflow-y-auto scrollbar-none [&::-webkit-scrollbar]:hidden rounded-xl border border-border bg-surface p-1 shadow-lg"
                    >
                      {categories.map((cat) => {
                        const isSelected = cat.id === categoryId;
                        return (
                          <li
                            key={cat.id}
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => {
                              setCategoryId(cat.id);
                              setCategoryOpen(false);
                            }}
                            className={`cursor-pointer rounded-lg px-3 py-2 text-xs md:text-sm transition-colors ${
                              isSelected
                                ? "bg-bg-secondary font-semibold text-text-primary"
                                : "text-text-secondary hover:bg-bg-secondary hover:text-text-primary"
                            }`}
                          >
                            {cat.name}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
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
                className={`${inputClass} h-auto min-h-28 resize-y py-3 leading-relaxed`}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="product-badge"
                  className="block text-sm font-medium text-text-primary"
                >
                  Badge{" "}
                  <span className="font-normal text-text-secondary">
                    (optional)
                  </span>
                </label>
                <input
                  id="product-badge"
                  type="text"
                  name="badge"
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  placeholder="e.g. Best Seller"
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="product-video"
                  className="block text-sm font-medium text-text-primary"
                >
                  Video link{" "}
                  <span className="font-normal text-text-secondary">
                    (optional)
                  </span>
                </label>
                <input
                  id="product-video"
                  type="url"
                  name="videoUrl"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://"
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* <section className={cardClass}>
            <h2 className="text-base font-bold font-heading text-text-primary">
              Options
            </h2>

            <div className="space-y-1.5">
              <label
                htmlFor="product-options-label"
                className="block text-sm font-medium text-text-primary"
              >
                Options label
              </label>
              <input
                id="product-options-label"
                type="text"
                name="optionsLabel"
                value={optionsLabel}
                onChange={(e) => setOptionsLabel(e.target.value)}
                placeholder="e.g. Color, Size, Finish"
                className={inputClass}
              />
            </div>

            <ListField
              id="product-options"
              label="Option choices"
              hint="Press Enter to add next"
              placeholder="e.g. Matte Black"
              addLabel="Add option"
              items={options}
              onChange={setOptions}
            />
          </section> */}

          <section className={cardClass}>
            <div>
              <h2 className="text-base font-bold font-heading text-text-primary">
                Box contents, care & usage
              </h2>
              <p className="mt-0.5 text-xs text-text-secondary">
                Contents of the product to be displayed
              </p>
            </div>

            <div className="divide-y divide-border">
              {listConfigs.map((cfg) => (
                <div key={cfg.key} className="py-4 first:pt-0 last:pb-0">
                  <ListField
                    id={`product-${cfg.key}`}
                    label={cfg.label}
                    hint={cfg.hint}
                    placeholder={cfg.placeholder}
                    addLabel={cfg.addLabel}
                    items={lists[cfg.key]}
                    onChange={(items: any) =>
                      setLists((prev) => ({ ...prev, [cfg.key]: items }))
                    }
                  />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Pricing, Media & Status */}
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-6">
          <section className={cardClass}>
            <h2 className="text-base font-bold font-heading text-text-primary">
              Pricing
            </h2>

            <div className="space-y-1.5">
              <label
                htmlFor="product-price"
                className="block text-sm font-medium text-text-primary"
              >
                Price
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-sm font-medium text-text-secondary">
                  ₦
                </span>
                <input
                  id="product-price"
                  type="number"
                  name="price"
                  min={0}
                  step="any"
                  value={priceInput}
                  onChange={(e) => setPriceInput(e.target.value)}
                  placeholder="0"
                  required
                  className={`${inputClass} pl-8`}
                />
              </div>
            </div>

            {/* <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-bg-secondary p-3.5">
              <div>
                <span className="block text-[11px] font-medium text-text-secondary">
                  30% deposit
                </span>
                <span className="mt-0.5 block text-sm font-bold text-text-primary font-heading">
                  {formatNaira(depositPreview)}
                </span>
              </div>
              <div className="border-l border-border pl-3">
                <span className="block text-[11px] font-medium text-text-secondary">
                  70% on delivery
                </span>
                <span className="mt-0.5 block text-sm font-bold text-text-primary font-heading">
                  {formatNaira(balancePreview)}
                </span>
              </div>
            </div> */}
          </section>

          <section className={cardClass}>
            <h2 className="text-base font-bold font-heading text-text-primary">
              Product pictures
            </h2>
            <ImageUploader
              initialImages={initialGallery}
              onFilesChange={setPendingImages}
            />
          </section>

          <section className={cardClass}>
            <h2 className="text-base font-bold font-heading text-text-primary">
              Visibility
            </h2>

            <div className="divide-y divide-border">
              {switchConfigs.map(({ key, label, sub }) => (
                <div
                  key={key}
                  className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <label htmlFor={`${key}-switch`} className="cursor-pointer">
                    <span className="block text-sm font-medium text-text-primary">
                      {label}
                    </span>
                    <span className="block text-xs text-text-secondary">
                      {sub}
                    </span>
                  </label>
                  <button
                    id={`${key}-switch`}
                    type="button"
                    role="switch"
                    aria-checked={flags[key]}
                    onClick={() =>
                      setFlags((prev) => ({ ...prev, [key]: !prev[key] }))
                    }
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
                      flags[key]
                        ? "bg-accent border-accent"
                        : "bg-bg-secondary border-border"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
                        flags[key] ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* {submitError && <p className="text-sm text-red-600">{submitError}</p>} */}

      {/* Action Footer */}
      <div className="flex flex-row items-center md:justify-start justify-end gap-2 md:gap-3 pb-20 ">
        <Link
          href="/admin/products"
          className="inline-flex h-9 md:h-11 items-center justify-center rounded-full border border-border bg-bg-primary hover:bg-bg-secondary px-5 text-xs md:text-sm font-semibold text-text-primary transition-colors"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          className="inline-flex h-9 md:h-11 items-center justify-center gap-2 rounded-full border border-border bg-accent hover:bg-bg-secondary px-5 text-xs md:text-sm font-semibold text-white transition-colors disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {submitting ? "Saving..." : submitLabel}
        </button>
      </div>
      <Toast toast={toast} onDismiss={dismissToast} />
    </form>
  );
}
