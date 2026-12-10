"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ImagePlus, Pencil, Plus, Trash2, X } from "lucide-react";
import type { CategoryItem } from "../../data/storeData";
import Button from "./Button";
import EmptyState from "./EmptyState";
import ConfirmDialog from "./ConfirmDialog";

interface CategoriesManagerProps {
  initialCategories: CategoryItem[];
}

const inputClass =
  "h-11 w-full rounded-2xl border border-border bg-bg-primary px-3.5 text-base md:text-sm text-text-primary placeholder:text-text-muted transition-colors hover:border-text-secondary focus:border-text-primary focus:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-text-primary/15";

export default function CategoriesManager({
  initialCategories,
}: CategoriesManagerProps) {
  const [categories, setCategories] =
    useState<CategoryItem[]>(initialCategories);

  // Pull fallback images from existing storeData categories
  const storeFallbackImages = initialCategories
    .map((item) => item.image)
    .filter((img): img is string => Boolean(img));

  function getFallbackImage(index = 0): string {
    if (storeFallbackImages.length === 0) return "";
    return storeFallbackImages[index % storeFallbackImages.length];
  }

  // Create form state
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Inline card edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editImage, setEditImage] = useState("");
  const editFileInputRef = useRef<HTMLInputElement>(null);

  const [pendingDelete, setPendingDelete] = useState<CategoryItem | null>(null);

  useEffect(() => {
    return () => {
      if (imagePreview?.startsWith("blob:")) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  function handleImageSelect(
    event: React.ChangeEvent<HTMLInputElement>,
    mode: "create" | "edit",
  ) {
    const file = event.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    if (mode === "create") {
      if (imagePreview?.startsWith("blob:")) URL.revokeObjectURL(imagePreview);
      setImagePreview(previewUrl);
    } else {
      if (editImage.startsWith("blob:")) URL.revokeObjectURL(editImage);
      setEditImage(previewUrl);
    }
    event.target.value = "";
  }

  function clearCreateImage() {
    if (imagePreview?.startsWith("blob:")) URL.revokeObjectURL(imagePreview);
    setImagePreview(null);
  }

  function handleAddCategory(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    const trimmedDesc = description.trim();
    const slug = trimmedName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const created: CategoryItem = {
      id: `${slug || "category"}-${Date.now()}`,
      name: trimmedName,
      itemsSummary: trimmedDesc || "New store category",
      productCount: 0,
      image: imagePreview || getFallbackImage(categories.length),
    };

    setCategories((prev) => [created, ...prev]);
    setName("");
    setDescription("");
    setImagePreview(null);
  }

  function startEdit(category: CategoryItem) {
    setEditingId(category.id);
    setEditName(category.name);
    setEditDescription(category.itemsSummary);
    setEditImage(category.image || getFallbackImage());
  }

  function cancelEdit() {
    if (editImage.startsWith("blob:")) URL.revokeObjectURL(editImage);
    setEditingId(null);
    setEditName("");
    setEditDescription("");
    setEditImage("");
  }

  function saveEdit(id: string, index: number) {
    const trimmedName = editName.trim();
    if (!trimmedName) return;

    setCategories((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              name: trimmedName,
              itemsSummary: editDescription.trim() || "Store category",
              image: editImage || item.image || getFallbackImage(index),
            }
          : item,
      ),
    );
    setEditingId(null);
    setEditName("");
    setEditDescription("");
    setEditImage("");
  }

  function handleConfirmDelete() {
    if (!pendingDelete) return;
    setCategories((prev) =>
      prev.filter((item) => item.id !== pendingDelete.id),
    );
    setPendingDelete(null);
  }

  return (
    <div className="space-y-6 pb-20">
      {/* Create Category Card */}
      <form
        onSubmit={handleAddCategory}
        className="rounded-4xl border border-border bg-white p-5 sm:p-6 space-y-5"
      >
        <div>
          <h2 className="text-base font-bold font-heading text-text-primary">
            Add new category
          </h2>
          <p className="text-xs text-text-secondary">
            Upload a cover image or leave blank to use an existing store
            category cover.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Image Upload Box */}
          <div className="lg:col-span-4">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => handleImageSelect(e, "create")}
              className="hidden"
            />

            {imagePreview ? (
              <div className="relative aspect-6/5 sm:aspect-3/2 w-full overflow-hidden rounded-2xl border border-border bg-slate-100 group">
                <img
                  src={imagePreview}
                  alt="New category preview"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-text-primary shadow-sm cursor-pointer"
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    onClick={clearCreateImage}
                    aria-label="Remove uploaded image"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-text-primary shadow-sm cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex aspect-6/5 sm:aspect-3/2 w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border bg-bg-primary px-4 text-center transition-colors hover:border-text-secondary hover:bg-bg-secondary/60 cursor-pointer"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-text-secondary">
                  <ImagePlus className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-text-primary">
                    Upload category cover
                  </span>
                  <span className="block text-[11px] text-text-secondary mt-0.5">
                    PNG, JPG or WebP (optional)
                  </span>
                </div>
              </button>
            )}
          </div>

          {/* Name & Description Inputs */}
          <div className="lg:col-span-8 space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="new-category-name"
                className="block text-sm font-medium text-text-primary"
              >
                Category name
              </label>
              <input
                id="new-category-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Smart Home & Audio"
                required
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="new-category-desc"
                  className="block text-sm font-medium text-text-primary"
                >
                  Short description
                </label>
                <span className="text-xs text-text-muted">
                  {description.length}/100
                </span>
              </div>
              <input
                id="new-category-desc"
                type="text"
                maxLength={100}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. Speakers, smart plugs, and everyday tech"
                className={inputClass}
              />
            </div>

            <div className="pt-1 flex justify-end">
              <Button type="submit">
                <Plus className="h-4 w-4" />
                <span>Add category</span>
              </Button>
            </div>
          </div>
        </div>
      </form>

      {/* Categories Grid */}
      {categories.length === 0 ? (
        <EmptyState
          title="No categories available"
          description="Add a category above to organize KUYENI products."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-3">
          {categories.map((category, index) => {
            const isEditing = editingId === category.id;
            const displayImage = isEditing
              ? editImage || category.image || getFallbackImage(index)
              : category.image || getFallbackImage(index);

            return (
              <article
                key={category.id}
                className="group flex h-full w-full flex-col overflow-hidden rounded-4xl border bg-white text-left transition-shadow hover:shadow-md"
              >
                {/* Padded Cover Image Frame */}
                <div className="p-2.5 pb-2 md:pb-4">
                  <div className="relative aspect-6/5 overflow-hidden rounded-2xl bg-slate-100 sm:aspect-3/2">
                    {displayImage && (
                      <img
                        src={displayImage}
                        alt={category.name}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    )}

                    {!isEditing ? (
                      <span className="liquid-glass absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold text-text-primary">
                        {category.productCount}{" "}
                        {category.productCount === 1 ? "product" : "products"}
                      </span>
                    ) : (
                      <>
                        <input
                          ref={editFileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageSelect(e, "edit")}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => editFileInputRef.current?.click()}
                          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-text-primary shadow-sm cursor-pointer hover:bg-bg-secondary"
                        >
                          <ImagePlus className="h-3.5 w-3.5" />
                          Change image
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col px-4 pt-4 pb-2 sm:pt-5">
                  {isEditing ? (
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label
                          htmlFor={`edit-name-${category.id}`}
                          className="text-xs font-medium text-text-secondary"
                        >
                          Name
                        </label>
                        <input
                          id={`edit-name-${category.id}`}
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              saveEdit(category.id, index);
                            } else if (e.key === "Escape") {
                              cancelEdit();
                            }
                          }}
                          className={inputClass}
                        />
                      </div>

                      <div className="space-y-1">
                        <label
                          htmlFor={`edit-desc-${category.id}`}
                          className="text-xs font-medium text-text-secondary"
                        >
                          Short description
                        </label>
                        <input
                          id={`edit-desc-${category.id}`}
                          type="text"
                          maxLength={100}
                          value={editDescription}
                          onChange={(e) => setEditDescription(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              saveEdit(category.id, index);
                            } else if (e.key === "Escape") {
                              cancelEdit();
                            }
                          }}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      <h3 className="line-clamp-1 text-sm font-semibold leading-snug text-text-primary md:text-lg">
                        {category.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-text-secondary md:text-sm">
                        {category.itemsSummary}
                      </p>
                    </>
                  )}
                </div>

                {/* Card Footer Actions */}
                <div className="flex items-center justify-end gap-2 p-3">
                  {isEditing ? (
                    <>
                      <button
                        type="button"
                        onClick={cancelEdit}
                        aria-label="Cancel edit"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface hover:bg-bg-secondary text-xs font-semibold text-text-primary transition-colors cursor-pointer sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3.5 sm:py-2.5"
                      >
                        <X className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Cancel</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => saveEdit(category.id, index)}
                        aria-label="Save category"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent text-xs font-semibold text-white transition-colors hover:bg-accent-hover cursor-pointer sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3.5 sm:py-2.5"
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Save</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => startEdit(category)}
                        aria-label={`Edit ${category.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface hover:bg-bg-secondary text-xs font-semibold text-text-primary transition-colors cursor-pointer sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3.5 sm:py-2.5"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Edit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPendingDelete(category)}
                        aria-label={`Delete ${category.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-xs font-medium text-white transition-colors hover:bg-red-400 cursor-pointer sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3.5 sm:py-2.5"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Delete</span>
                      </button>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        open={pendingDelete !== null}
        title="Delete category"
        description={
          pendingDelete
            ? `Are you sure you want to remove "${pendingDelete.name}" from the preview category list?`
            : ""
        }
        confirmLabel="Delete category"
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
