"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { CategoryItem } from "../data/storeData";

interface CategorySelectProps {
  categories: CategoryItem[];
  value: string;
  onChange: (categoryId: string) => void;
}

export default function CategorySelect({
  categories,
  value,
  onChange,
}: CategorySelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const options: { id: string; name: string }[] = [
    { id: "all", name: "All" },
    ...categories.map((category) => ({
      id: category.id,
      name: category.name ?? category.slug ?? "",
    })),
  ];
  const selected = options.find((option) => option.id === value) ?? options[0];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleSelect = (categoryId: string) => {
    onChange(categoryId);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-3 rounded-full border border-neutral-300 bg-surface px-5 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-accent focus:outline-none focus-visible:border-accent sm:w-auto sm:min-w-64 cursor-pointer"
      >
        <span className="flex min-w-0 items-center gap-1.5">
          <span className="font-medium text-text-muted">Category:</span>
          <span className="truncate">{selected.name}</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-text-muted transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={panelId}
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top" }}
            className="absolute left-0 right-0 top-full z-30 mt-2 max-h-72 overflow-y-auto rounded-3xl border border-border bg-surface p-2 shadow-lg sm:right-auto sm:w-80"
          >
            {options.map((option) => {
              const active = option.id === selected.id;

              return (
                <li key={option.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(option.id)}
                    aria-pressed={active}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-accent/10 text-accent"
                        : "text-text-primary hover:bg-bg-secondary"
                    }`}
                  >
                    <span className="truncate">{option.name}</span>
                    {active && <Check className="h-4 w-4 shrink-0" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
