"use client";

import { useState } from "react";
import { Check, Pencil, Plus, Trash2, X } from "lucide-react";
import type { CategoryItem } from "../../data/storeData";
import Button from "./Button";
import EmptyState from "./EmptyState";
import ConfirmDialog from "./ConfirmDialog";


interface CategoriesManagerProps {
  initialCategories: CategoryItem[];
}

export default function CategoriesManager({
  initialCategories,
}: CategoriesManagerProps) {
  const [categories, setCategories] =
    useState<CategoryItem[]>(initialCategories);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");
  const [pendingDelete, setPendingDelete] = useState<CategoryItem | null>(null);

  function handleAddCategory(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = newCategoryName.trim();
    if (!trimmed) return;

    const slug = trimmed
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const created: CategoryItem = {
      id: `${slug || "category"}-${Date.now()}`,
      name: trimmed,
      itemsSummary: "New store category",
      productCount: 0,
      image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=80",
    };

    setCategories((prev) => [created, ...prev]);
    setNewCategoryName("");
  }

  function startRename(category: CategoryItem) {
    setEditingId(category.id);
    setEditingName(category.name);
  }

  function cancelRename() {
    setEditingId(null);
    setEditingName("");
  }

  function saveRename(id: string) {
    const trimmed = editingName.trim();
    if (!trimmed) return;

    setCategories((prev) =>
      prev.map((item) => (item.id === id ? { ...item, name: trimmed } : item)),
    );
    setEditingId(null);
    setEditingName("");
  }

  function handleConfirmDelete() {
    if (!pendingDelete) return;
    setCategories((prev) =>
      prev.filter((item) => item.id !== pendingDelete.id),
    );
    setPendingDelete(null);
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAddCategory}
        className="rounded-3xl bg-surface border border-border p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end gap-3"
      >
        <div className="flex-1 space-y-1.5">
          <label
            htmlFor="new-category-input"
            className="block text-sm font-medium text-text-primary"
          >
            New category name
          </label>
          <input
            id="new-category-input"
            type="text"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="Enter category name"
            className="w-full rounded-2xl border border-border bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:border-text-primary focus:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-text-primary/20"
          />
        </div>

        <Button type="submit">
          <Plus className="h-4 w-4" />
          <span>Add category</span>
        </Button>
      </form>

      {categories.length === 0 ? (
        <EmptyState
          title="No categories available"
          description="Add a category above to organize KUYENI products."
        />
      ) : (
        <div className="rounded-3xl bg-surface border border-border divide-y divide-border">
          {categories.map((category) => {
            const isEditing = editingId === category.id;

            return (
              <div
                key={category.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                  <div className="h-12 w-12 rounded-2xl overflow-hidden border border-border bg-bg-secondary shrink-0">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {isEditing ? (
                    <div className="flex-1 max-w-md flex items-center gap-2">
                      <label
                        htmlFor={`rename-${category.id}`}
                        className="sr-only"
                      >
                        Rename {category.name}
                      </label>
                      <input
                        id={`rename-${category.id}`}
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            saveRename(category.id);
                          } else if (e.key === "Escape") {
                            cancelRename();
                          }
                        }}
                        className="w-full rounded-xl border border-border bg-bg-primary px-3 py-2 text-sm text-text-primary focus:border-text-primary focus:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-text-primary/20"
                      />
                      <Button
                        size="sm"
                        onClick={() => saveRename(category.id)}
                        aria-label="Save category name"
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={cancelRename}
                        aria-label="Cancel rename"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-text-primary truncate">
                        {category.name}
                      </p>
                      <p className="text-xs text-text-secondary truncate">
                        {category.itemsSummary} · {category.productCount}{" "}
                        products
                      </p>
                    </div>
                  )}
                </div>

                {!isEditing ? (
                  <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => startRename(category)}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Rename</span>
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => setPendingDelete(category)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </Button>
                  </div>
                ) : null}
              </div>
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
