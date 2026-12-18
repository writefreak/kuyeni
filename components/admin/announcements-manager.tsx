"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react";
import { ArrowDown, ArrowUp, Star, Trash2 } from "lucide-react";

import Toast, { useToast } from "./toast";
import {
  AnnouncementActionResult,
  createAnnouncement,
  deleteAnnouncement,
  moveAnnouncementOrder,
  setAnnouncementBarVisibility,
  setAnnouncementFeatured,
} from "../../app/actions/announcements";
import { AnnouncementItem } from "../../lib/announcements";

const initialState: AnnouncementActionResult | null = null;

function Switch({
  checked,
  disabled,
  onChange,
  label,
}: {
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        checked ? "border-accent bg-accent" : "border-border bg-neutral-200"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

export function AnnouncementsManager({
  initialShowBar,
  initialItems,
}: {
  initialShowBar: boolean;
  initialItems: AnnouncementItem[];
}) {
  const [showBar, setShowBar] = useState(initialShowBar);
  const [featureOnCreate, setFeatureOnCreate] = useState(true);
  const [items, setItems] = useState(initialItems);
  const [state, formAction, isPending] = useActionState(
    createAnnouncement,
    initialState,
  );
  const [isMutating, startTransition] = useTransition();
  const { toast, showToast, dismissToast } = useToast();
  const lastStateRef = useRef<AnnouncementActionResult | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setShowBar(initialShowBar);
    setItems(initialItems);
  }, [initialShowBar, initialItems]);

  useEffect(() => {
    if (!state || state === lastStateRef.current) return;
    lastStateRef.current = state;
    showToast(state.ok ? "success" : "error", state.message);
    if (state.ok) {
      formRef.current?.reset();
      setFeatureOnCreate(true);
    }
  }, [state, showToast]);

  function handleToggleBar() {
    const next = !showBar;
    setShowBar(next);
    startTransition(async () => {
      const res = await setAnnouncementBarVisibility(next);
      if (!res.ok) setShowBar(!next);
      showToast(res.ok ? "success" : "error", res.message);
    });
  }

  function handleFeature(id: string, nextFeatured: boolean) {
    const backup = items;
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isFeatured: nextFeatured } : item,
      ),
    );
    startTransition(async () => {
      const res = await setAnnouncementFeatured(id, nextFeatured);
      if (!res.ok) setItems(backup);
      showToast(res.ok ? "success" : "error", res.message);
    });
  }

  function handleMove(id: string, direction: "up" | "down") {
    const backup = items;
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.id === id);
      if (idx === -1) return prev;
      const target = direction === "up" ? idx - 1 : idx + 1;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const [picked] = copy.splice(idx, 1);
      copy.splice(target, 0, picked);
      return copy.map((row, i) => ({ ...row, sortOrder: i }));
    });
    startTransition(async () => {
      const res = await moveAnnouncementOrder(id, direction);
      if (!res.ok) setItems(backup);
      showToast(res.ok ? "success" : "error", res.message);
    });
  }

  function handleDelete(id: string) {
    const backup = items;
    setItems((prev) => prev.filter((item) => item.id !== id));
    startTransition(async () => {
      const res = await deleteAnnouncement(id);
      if (!res.ok) setItems(backup);
      showToast(res.ok ? "success" : "error", res.message);
    });
  }

  const featuredCount = items.filter((i) => i.isFeatured).length;

  return (
    <div className="space-y-6 pb-20">
      {/* Create form */}
      <form
        ref={formRef}
        action={formAction}
        className="space-y-6 rounded-2xl border border-border bg-surface p-4 sm:rounded-3xl sm:p-6"
      >
        <div className="border-b border-border pb-3">
          <h1 className="font-display text-sm font-medium text-text-primary">
            New announcement
          </h1>
        </div>

        {/* Group 1: Copy */}
        <div className="space-y-2">
          <label
            htmlFor="message"
            className="block text-xs font-medium text-text-secondary"
          >
            Message (short line or up to 3 sentences)
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={3}
            maxLength={600}
            placeholder="Port Harcourt riders dispatch Tue and Fri. 30% locks stock, 70% on delivery."
            className="w-full rounded-xl border border-border bg-bg-primary px-3.5 py-2.5 text-xs sm:text-sm text-text-primary placeholder:text-xs focus:border-accent focus:outline-none"
          />
        </div>

        {/* Group 2: Link */}
        <div className="space-y-3 border-t border-border/70 pt-5">
          <p className="text-xs font-medium text-text-secondary">
            Link (optional)
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="linkLabel"
                className="block text-xs text-text-muted"
              >
                Label
              </label>
              <input
                id="linkLabel"
                name="linkLabel"
                maxLength={48}
                placeholder="Shop now"
                className="w-full rounded-xl border border-border bg-bg-primary px-3.5 py-2.5 text-xs sm:text-sm text-text-primary placeholder:text-xs focus:border-accent focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="linkHref"
                className="block text-xs text-text-muted"
              >
                Destination
              </label>
              <input
                id="linkHref"
                name="linkHref"
                placeholder="/products, #featured, or https://..."
                className="w-full rounded-xl border border-border bg-bg-primary px-3.5 py-2.5 text-xs sm:text-sm text-text-primary placeholder:text-xs focus:border-accent focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Group 3: Schedule */}
        <div className="space-y-3 border-t border-border/70 pt-5">
          <p className="text-xs font-medium text-text-secondary">
            Schedule (optional)
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="startsAt"
                className="block text-xs text-text-muted"
              >
                Starts at
              </label>
              <input
                id="startsAt"
                name="startsAt"
                type="datetime-local"
                className="w-full rounded-xl border border-border bg-bg-primary px-3.5 py-2.5 text-xs sm:text-sm text-text-primary placeholder:text-xs focus:border-accent focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="expiresAt"
                className="block text-xs text-text-muted"
              >
                Expires at
              </label>
              <input
                id="expiresAt"
                name="expiresAt"
                type="datetime-local"
                className="w-full rounded-xl border border-border bg-bg-primary px-3.5 py-2.5 text-xs sm:text-sm text-text-primary placeholder:text-xs focus:border-accent focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Footer: custom feature switch + submit */}
        <div className="flex flex-col gap-4 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-between sm:justify-start gap-3">
            <span className="text-xs font-medium text-text-secondary">
              Feature in slider
            </span>
            <input
              type="hidden"
              name="isFeatured"
              value={featureOnCreate ? "on" : ""}
            />
            <Switch
              checked={featureOnCreate}
              onChange={() => setFeatureOnCreate((prev) => !prev)}
              label="Feature announcement in slider"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full sm:w-auto rounded-full bg-accent px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60 cursor-pointer"
          >
            {isPending ? "Posting..." : "Post announcement"}
          </button>
        </div>
      </form>

      {/* Separate cards per published announcement */}
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0 flex-1 space-y-2">
              <p className="text-xs sm:text-sm leading-relaxed text-text-primary break-words">
                {item.message}
              </p>

              {item.linkHref && (
                <p className="text-xs text-text-muted truncate">
                  {item.linkLabel || "Link"}: {item.linkHref}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={isMutating || idx === 0}
                  onClick={() => handleMove(item.id, "up")}
                  aria-label="Move up"
                  className="rounded-full border border-border bg-bg-primary p-2 text-text-primary hover:border-accent disabled:opacity-35 cursor-pointer"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={isMutating || idx === items.length - 1}
                  onClick={() => handleMove(item.id, "down")}
                  aria-label="Move down"
                  className="rounded-full border border-border bg-bg-primary p-2 text-text-primary hover:border-accent disabled:opacity-35 cursor-pointer"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={isMutating}
                  onClick={() => handleFeature(item.id, !item.isFeatured)}
                  aria-label={
                    item.isFeatured
                      ? "Unfeature announcement"
                      : "Feature announcement"
                  }
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full border transition-colors cursor-pointer ${
                    item.isFeatured
                      ? "border-accent/40 bg-accent/10 text-accent hover:bg-accent/15"
                      : "border-border bg-bg-primary text-text-primary hover:border-accent"
                  } p-2 sm:px-3 sm:py-1.5 text-xs font-medium`}
                >
                  <Star
                    className={`h-3.5 w-3.5 ${
                      item.isFeatured ? "fill-current" : ""
                    }`}
                  />
                  <span className="hidden sm:inline">
                    {item.isFeatured ? "Featured" : "Feature"}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={isMutating}
                  onClick={() => handleDelete(item.id)}
                  aria-label="Delete announcement"
                  className="rounded-full border border-border p-2 text-text-muted hover:border-red-300 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
