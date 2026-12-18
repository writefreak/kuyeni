import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabase as anonSupabase } from "./supabase/server";

export interface AnnouncementItem {
  id: string;
  message: string;
  linkLabel: string | null;
  linkHref: string | null;
  sortOrder: number;
  isFeatured: boolean;
  startsAt: string | null;
  expiresAt: string | null;
  updatedAt: string;
}

export interface AnnouncementsPayload {
  showBar: boolean;
  items: AnnouncementItem[];
}

function getServiceSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error("Missing Supabase service role configuration");
  }
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function mapRow(row: {
  id: string;
  message: string;
  link_label: string | null;
  link_href: string | null;
  sort_order: number;
  is_featured: boolean;
  starts_at: string | null;
  expires_at: string | null;
  updated_at: string;
}): AnnouncementItem {
  return {
    id: row.id,
    message: row.message,
    linkLabel: row.link_label,
    linkHref: row.link_href,
    sortOrder: row.sort_order,
    isFeatured: row.is_featured,
    startsAt: row.starts_at,
    expiresAt: row.expires_at,
    updatedAt: row.updated_at,
  };
}

function isWithinSchedule(
  startsAt: string | null,
  expiresAt: string | null,
  nowMs: number,
): boolean {
  if (startsAt) {
    const startMs = Date.parse(startsAt);
    if (!Number.isNaN(startMs) && startMs > nowMs) return false;
  }
  if (expiresAt) {
    const endMs = Date.parse(expiresAt);
    if (!Number.isNaN(endMs) && endMs <= nowMs) return false;
  }
  return true;
}

export async function getStorefrontAnnouncements(): Promise<AnnouncementsPayload> {
  const [
    { data: settingsData, error: settingsError },
    { data: rows, error: rowsError },
  ] = await Promise.all([
    anonSupabase
      .from("announcement_settings")
      .select("show_bar")
      .eq("id", 1)
      .maybeSingle(),
    anonSupabase
      .from("announcements")
      .select(
        "id, message, link_label, link_href, sort_order, is_featured, starts_at, expires_at, updated_at",
      )
      .eq("is_featured", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false }),
  ]);

  if (settingsError) {
    console.error(
      "Failed to fetch announcement settings:",
      settingsError.message,
    );
  }
  if (rowsError) {
    console.error("Failed to fetch announcements:", rowsError.message);
    return { showBar: settingsData?.show_bar ?? true, items: [] };
  }

  const nowMs = Date.now();
  const items = (rows ?? [])
    .map(mapRow)
    .filter((item) => isWithinSchedule(item.startsAt, item.expiresAt, nowMs));

  return {
    showBar: settingsData?.show_bar ?? true,
    items,
  };
}

export async function getAdminAnnouncementsState(): Promise<AnnouncementsPayload> {
  const adminDb = getServiceSupabase();

  const [{ data: settingsData }, { data: rows, error }] = await Promise.all([
    adminDb
      .from("announcement_settings")
      .select("show_bar")
      .eq("id", 1)
      .maybeSingle(),
    adminDb
      .from("announcements")
      .select(
        "id, message, link_label, link_href, sort_order, is_featured, starts_at, expires_at, updated_at",
      )
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false }),
  ]);

  if (error) {
    console.error("Failed to load admin announcements:", error.message);
    return { showBar: settingsData?.show_bar ?? true, items: [] };
  }

  return {
    showBar: settingsData?.show_bar ?? true,
    items: (rows ?? []).map(mapRow),
  };
}

export { getServiceSupabase };
