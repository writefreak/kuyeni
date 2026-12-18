"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@clerk/nextjs/server";
import { getServiceSupabase } from "../../lib/announcements";

export interface AnnouncementActionResult {
  ok: boolean;
  message: string;
}

function normalizeHref(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) return trimmed;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

function parseOptionalDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const ms = Date.parse(trimmed);
  return Number.isNaN(ms) ? null : new Date(ms).toISOString();
}

async function requireAdmin(): Promise<boolean> {
  const { userId } = await auth();
  return Boolean(userId);
}

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/admin/announcements");
}

export async function setAnnouncementBarVisibility(
  showBar: boolean,
): Promise<AnnouncementActionResult> {
  if (!(await requireAdmin())) {
    return { ok: false, message: "Unauthorized." };
  }

  const adminDb = getServiceSupabase();
  const { error } = await adminDb
    .from("announcement_settings")
    .upsert({ id: 1, show_bar: showBar }, { onConflict: "id" });

  if (error) return { ok: false, message: error.message };

  revalidateAll();
  return {
    ok: true,
    message: showBar
      ? "Announcement bar shown on storefront."
      : "Announcement bar hidden.",
  };
}

export async function createAnnouncement(
  _prev: AnnouncementActionResult | null,
  formData: FormData,
): Promise<AnnouncementActionResult> {
  if (!(await requireAdmin())) {
    return { ok: false, message: "Unauthorized." };
  }

  const message = String(formData.get("message") ?? "").trim();
  const linkLabelRaw = String(formData.get("linkLabel") ?? "").trim();
  const linkHrefRaw = String(formData.get("linkHref") ?? "");
  const isFeatured = formData.get("isFeatured") === "on";
  const startsAt = parseOptionalDate(String(formData.get("startsAt") ?? ""));
  const expiresAt = parseOptionalDate(String(formData.get("expiresAt") ?? ""));

  if (!message || message.length > 600) {
    return {
      ok: false,
      message: "Message must be between 1 and 600 characters.",
    };
  }

  const linkHref = normalizeHref(linkHrefRaw);
  if (linkHrefRaw.trim() && !linkHref) {
    return { ok: false, message: "Link must start with /, #, or https://." };
  }

  const adminDb = getServiceSupabase();
  const { data: lastRow } = await adminDb
    .from("announcements")
    .select("sort_order")
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const nextOrder = (lastRow?.sort_order ?? -1) + 1;

  const { error } = await adminDb.from("announcements").insert({
    message,
    link_label: linkLabelRaw || (linkHref ? "Learn more" : null),
    link_href: linkHref,
    sort_order: nextOrder,
    is_featured: isFeatured,
    starts_at: startsAt,
    expires_at: expiresAt,
  });

  if (error) return { ok: false, message: error.message };

  revalidateAll();
  return { ok: true, message: "Announcement added." };
}

export async function setAnnouncementFeatured(
  id: string,
  isFeatured: boolean,
): Promise<AnnouncementActionResult> {
  if (!(await requireAdmin())) {
    return { ok: false, message: "Unauthorized." };
  }

  const adminDb = getServiceSupabase();
  const { error } = await adminDb
    .from("announcements")
    .update({ is_featured: isFeatured })
    .eq("id", id);

  if (error) return { ok: false, message: error.message };

  revalidateAll();
  return {
    ok: true,
    message: isFeatured ? "Announcement featured." : "Removed from featured.",
  };
}

export async function moveAnnouncementOrder(
  id: string,
  direction: "up" | "down",
): Promise<AnnouncementActionResult> {
  if (!(await requireAdmin())) {
    return { ok: false, message: "Unauthorized." };
  }

  const adminDb = getServiceSupabase();
  const { data: rows, error } = await adminDb
    .from("announcements")
    .select("id, sort_order, created_at")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error || !rows) {
    return { ok: false, message: error?.message ?? "Could not load order." };
  }

  const index = rows.findIndex((r) => r.id === id);
  if (index === -1) return { ok: false, message: "Announcement not found." };

  const targetIndex = direction === "up" ? index - 1 : index + 1;
  if (targetIndex < 0 || targetIndex >= rows.length) {
    return { ok: true, message: "Already at boundary." };
  }

  // Normalize sequential indices so swaps never collide on duplicate 0s
  const reordered = [...rows];
  const [picked] = reordered.splice(index, 1);
  reordered.splice(targetIndex, 0, picked);

  const updates = reordered.map((row, idx) =>
    adminDb.from("announcements").update({ sort_order: idx }).eq("id", row.id),
  );

  const results = await Promise.all(updates);
  const failed = results.find((r) => r.error);
  if (failed?.error) {
    return { ok: false, message: failed.error.message };
  }

  revalidateAll();
  return { ok: true, message: "Order updated." };
}

export async function deleteAnnouncement(
  id: string,
): Promise<AnnouncementActionResult> {
  if (!(await requireAdmin())) {
    return { ok: false, message: "Unauthorized." };
  }

  const adminDb = getServiceSupabase();
  const { error } = await adminDb.from("announcements").delete().eq("id", id);

  if (error) return { ok: false, message: error.message };

  revalidateAll();
  return { ok: true, message: "Announcement deleted." };
}
