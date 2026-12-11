import "server-only";
import { randomUUID } from "crypto";
import { supabase } from "../supabase/server";

export type Bucket = "product-images" | "category-images";

export type StoredFile = { url: string; path: string };

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];

export async function uploadImage(
  file: File,
  bucket: Bucket,
): Promise<StoredFile> {
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error("Upload a JPG, PNG, WebP or AVIF image");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("Images must be 5MB or smaller");
  }

  const extension = file.type.split("/")[1].replace("jpeg", "jpg");
  const path = `${randomUUID()}.${extension}`;

  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    contentType: file.type,
    cacheControl: "31536000",
    upsert: false,
  });
  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return { url: data.publicUrl, path };
}

export async function removeStoredFile(bucket: Bucket, path: string | null) {
  if (!path) return;
  await supabase.storage.from(bucket).remove([path]);
}
