"use client";

import { Plus, X } from "lucide-react";

interface ListFieldProps {
  id: string;
  label: string;
  hint?: string;
  placeholder: string;
  addLabel: string;
  items: string[];
  onChange: (items: string[]) => void;
}

export default function ListField({
  id,
  label,
  hint,
  placeholder,
  addLabel,
  items,
  onChange,
}: ListFieldProps) {
  const updateItem = (index: number, value: string) =>
    onChange(items.map((item, i) => (i === index ? value : item)));

  const removeItem = (index: number) =>
    onChange(items.filter((_, i) => i !== index));

  const insertItemAfter = (index: number) =>
    onChange([...items.slice(0, index + 1), "", ...items.slice(index + 1)]);

  return (
    <div className="space-y-2.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="block text-sm font-medium text-text-primary">
          {label}
        </span>
        {/* {hint && <span className="text-xs text-text-secondary">{hint}</span>} */}
      </div>

      {items.length > 0 && (
        <div className="space-y-2">
          {items.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="w-4 shrink-0 text-xs font-medium text-text-muted">
                {index + 1}.
              </span>
              <input
                id={`${id}-${index}`}
                type="text"
                value={item}
                maxLength={140}
                placeholder={placeholder}
                onChange={(e) => updateItem(index, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    insertItemAfter(index);
                  }
                }}
                className="h-11 w-full rounded-xl border border-border bg-bg-primary px-3.5 text-xs md:text-sm text-text-primary placeholder:text-text-muted transition-colors hover:border-text-secondary focus:border-text-primary focus:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-text-primary/15"
              />
              <button
                type="button"
                aria-label={`Remove ${label.toLowerCase()} ${index + 1}`}
                onClick={() => removeItem(index)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-bg-primary text-text-secondary hover:border-text-secondary hover:text-text-primary transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => onChange([...items, ""])}
        className="inline-flex items-center not-md:w-full justify-center gap-1.5 rounded-xl border border-border bg-bg-primary hover:bg-bg-secondary px-3.5 py-2 text-xs font-semibold text-text-primary transition-colors cursor-pointer"
      >
        <Plus className="h-3.5 w-3.5" />
        {addLabel}
      </button>
    </div>
  );
}
