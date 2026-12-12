"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  ImagePlus,
  Loader2,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import {
  createCategory,
  deleteCategory,
  updateCategory,
  uploadImageAction,
} from "../../app/(admin)/admin/actions";
import { CATEGORIES } from "../../data/storeData";
import type { StoredFile } from "../../lib/db/storage";
import { UNCATEGORIZED_ID, type AdminCategory } from "../../lib/db/types";
import Button from "./Button";
import EmptyState from "./EmptyState";
import ConfirmDialog from "./ConfirmDialog";
import Toast, { useToast } from "./toast";

interface CategoriesManagerProps {
  initialCategories: AdminCategory[];
}

const STORE_FALLBACK_IMAGES = CATEGORIES.map((item) => item.image).filter(
  Boolean,
);

const inputClass =
  "h-11 w-full rounded-2xl border border-border bg-bg-primary px-3.5 text-base md:text-sm text-text-primary placeholder:text-text-muted transition-colors hover:border-text-secondary focus:border-text-primary focus:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-text-primary/15";

export default function CategoriesManager({
  initialCategories,
}: CategoriesManagerProps) {
  const router = useRouter();
  const { toast, showToast, dismissToast } = useToast();

  const [categories, setCategories] =
    useState<AdminCategory[]>(initialCategories);

  useEffect(() => {
    setCategories(initialCategories);
  }, [initialCategories]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [pendingCoverFile, setPendingCoverFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editImage, setEditImage] = useState("");
  const [pendingEditFile, setPendingEditFile] = useState<File | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const editFileInputRef = useRef<HTMLInputElement>(null);

  const [pendingDelete, setPendingDelete] = useState<AdminCategory | null>(
    null,
  );
  const [deleting, setDeleting] = useState(false);

  function getStoreFallback(index = 0): string {
    if (STORE_FALLBACK_IMAGES.length === 0) return "";
    return STORE_FALLBACK_IMAGES[index % STORE_FALLBACK_IMAGES.length];
  }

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
      setPendingCoverFile(file);
      setImagePreview(previewUrl);
    } else {
      if (editImage.startsWith("blob:")) URL.revokeObjectURL(editImage);
      setPendingEditFile(file);
      setEditImage(previewUrl);
    }
    event.target.value = "";
  }

  function clearCreateImage() {
    if (imagePreview?.startsWith("blob:")) URL.revokeObjectURL(imagePreview);
    setPendingCoverFile(null);
    setImagePreview(null);
  }

  async function handleAddCategory(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (creating) return;

    const trimmedName = name.trim();
    if (!trimmedName) return;

    setCreating(true);
    try {
      let uploadedImage: StoredFile | null = null;

      if (pendingCoverFile) {
        const formData = new FormData();
        formData.append("bucket", "category-images");
        formData.append("file", pendingCoverFile);

        const uploadResult = await uploadImageAction(formData);
        if (!uploadResult.ok) {
          showToast("error", uploadResult.error);
          return;
        }
        uploadedImage = uploadResult.data;
      }

      const result = await createCategory({
        name: trimmedName,
        summary: description.trim(),
        image: uploadedImage,
      });

      if (!result.ok) {
        showToast("error", result.error);
        return;
      }

      showToast("success", "Category created");
      setName("");
      setDescription("");
      clearCreateImage();
      router.refresh();
    } finally {
      setCreating(false);
    }
  }

  function startEdit(category: AdminCategory) {
    setEditingId(category.id);
    setEditName(category.name);
    setEditDescription(category.summary ?? "");
    setEditImage(category.image ?? "");
    setPendingEditFile(null);
  }

  function cancelEdit() {
    if (editImage.startsWith("blob:")) URL.revokeObjectURL(editImage);
    setEditingId(null);
    setEditName("");
    setEditDescription("");
    setEditImage("");
    setPendingEditFile(null);
  }

  async function saveEdit(id: string) {
    if (savingEdit) return;
    const trimmedName = editName.trim();
    if (!trimmedName) return;

    setSavingEdit(true);
    try {
      let uploadedImage: StoredFile | undefined;

      if (pendingEditFile) {
        const formData = new FormData();
        formData.append("bucket", "category-images");
        formData.append("file", pendingEditFile);

        const uploadResult = await uploadImageAction(formData);
        if (!uploadResult.ok) {
          showToast("error", uploadResult.error);
          return;
        }
        uploadedImage = uploadResult.data;
      }

      const result = await updateCategory(id, {
        name: trimmedName,
        summary: editDescription.trim(),
        ...(uploadedImage ? { image: uploadedImage } : {}),
      });

      if (!result.ok) {
        showToast("error", result.error);
        return;
      }

      if (editImage.startsWith("blob:")) URL.revokeObjectURL(editImage);
      showToast("success", "Category updated");
      setEditingId(null);
      setEditName("");
      setEditDescription("");
      setEditImage("");
      setPendingEditFile(null);
      router.refresh();
    } finally {
      setSavingEdit(false);
    }
  }

  async function handleConfirmDelete() {
    if (!pendingDelete || deleting) return;

    setDeleting(true);
    try {
      const result = await deleteCategory(pendingDelete.id);
      setPendingDelete(null);

      if (!result.ok) {
        showToast("error", result.error);
        return;
      }

      showToast("success", "Category deleted");
      router.refresh();
    } finally {
      setDeleting(false);
    }
  }

  function getDeleteDescription(category: AdminCategory): string {
    if (category.productCount > 0) {
      const noun = category.productCount === 1 ? "product" : "products";
      return `"${category.name}" has ${category.productCount} ${noun}. They will move to Uncategorized. This cannot be undone.`;
    }
    return `Remove "${category.name}"? This cannot be undone.`;
  }

  return (
    <div className="space-y-6 pb-20">
      <form
        onSubmit={handleAddCategory}
        className="rounded-4xl border border-border bg-white p-5 sm:p-6 space-y-5"
      >
        <div>
          <h2 className="text-base font-bold font-heading text-text-primary">
            Add new category
          </h2>
          <p className="text-xs text-text-secondary">
            Upload a cover image or leave blank to use a default store cover.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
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
                    disabled={creating}
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-text-primary shadow-sm cursor-pointer disabled:opacity-50"
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    disabled={creating}
                    onClick={clearCreateImage}
                    aria-label="Remove uploaded image"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-text-primary shadow-sm cursor-pointer disabled:opacity-50"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                disabled={creating}
                onClick={() => fileInputRef.current?.click()}
                className="flex aspect-6/5 sm:aspect-3/2 w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border bg-bg-primary px-4 text-center transition-colors hover:border-text-secondary hover:bg-bg-secondary/60 cursor-pointer disabled:opacity-50"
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
                disabled={creating}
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
                disabled={creating}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. Speakers, smart plugs, and everyday tech"
                className={inputClass}
              />
            </div>

            <div className="pt-1 flex justify-end">
              <Button type="submit" disabled={creating}>
                {creating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Adding...</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    <span>Add category</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </form>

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
              ? editImage || category.image || getStoreFallback(index)
              : category.image || getStoreFallback(index);

            return (
              <article
                key={category.id}
                className="group flex h-full w-full flex-col overflow-hidden rounded-4xl border bg-white text-left transition-shadow hover:shadow-md"
              >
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
                          disabled={savingEdit}
                          onClick={() => editFileInputRef.current?.click()}
                          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-text-primary shadow-sm cursor-pointer hover:bg-bg-secondary disabled:opacity-50"
                        >
                          <ImagePlus className="h-3.5 w-3.5" />
                          Change image
                        </button>
                      </>
                    )}
                  </div>
                </div>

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
                          disabled={savingEdit}
                          onChange={(e) => setEditName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              saveEdit(category.id);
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
                          disabled={savingEdit}
                          onChange={(e) => setEditDescription(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              saveEdit(category.id);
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
                        {category.summary ?? ""}
                      </p>
                    </>
                  )}
                </div>

                <div className="flex items-center justify-end gap-2 p-3">
                  {isEditing ? (
                    <>
                      <button
                        type="button"
                        disabled={savingEdit}
                        onClick={cancelEdit}
                        aria-label="Cancel edit"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface hover:bg-bg-secondary text-xs font-semibold text-text-primary transition-colors cursor-pointer disabled:opacity-50 sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3.5 sm:py-2.5"
                      >
                        <X className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Cancel</span>
                      </button>
                      <button
                        type="button"
                        disabled={savingEdit}
                        onClick={() => saveEdit(category.id)}
                        aria-label="Save category"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent text-xs font-semibold text-white transition-colors hover:bg-accent-hover cursor-pointer disabled:opacity-50 sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3.5 sm:py-2.5"
                      >
                        {savingEdit ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Check className="h-3.5 w-3.5" />
                        )}
                        <span className="hidden sm:inline">
                          {savingEdit ? "Saving..." : "Save"}
                        </span>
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

                      {category.id !== UNCATEGORIZED_ID && (
                        <button
                          type="button"
                          onClick={() => setPendingDelete(category)}
                          aria-label={`Delete ${category.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-xs font-medium text-white transition-colors hover:bg-red-400 cursor-pointer sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3.5 sm:py-2.5"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span className="hidden sm:inline">Delete</span>
                        </button>
                      )}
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
        description={pendingDelete ? getDeleteDescription(pendingDelete) : ""}
        confirmLabel={deleting ? "Deleting..." : "Delete category"}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          if (!deleting) setPendingDelete(null);
        }}
      />

      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
