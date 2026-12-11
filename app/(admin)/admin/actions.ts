"use server";

import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import { ActionResult, UNCATEGORIZED_ID } from "../../../lib/db/types";
import {
  Bucket,
  removeStoredFile,
  StoredFile,
  uploadImage,
} from "../../../lib/db/storage";
import { supabase } from "../../../lib/supabase/server";

type ProductInput = {
  name: string;
  categoryId: string;
  description: string;
  badge: string;
  videoUrl: string;
  price: number;
  inStock: boolean;
  isTrending: boolean;
  isHidden: boolean;
  whatsInTheBox: string[];
  careNotes: string[];
  howToUse: string[];
};

const BUCKETS: Bucket[] = ["product-images", "category-images"];
const FLAG_COLUMNS = {
  inStock: "in_stock",
  isTrending: "is_trending",
  isHidden: "is_hidden",
} as const;

const fail = (error: string) => ({ ok: false as const, error });
const refresh = () => revalidatePath("/", "layout");
const nullable = (value: string) => value.trim() || null;
const cleanList = (items: string[]) =>
  items.map((item) => item.trim()).filter(Boolean);

function message(error: { code?: string; message: string }) {
  return error.code === "23505" ? "That name is already in use" : error.message;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function validateProduct(input: ProductInput): string | null {
  if (!input.name.trim()) return "Product name is required";
  if (!input.categoryId) return "Choose a category";
  if (!Number.isInteger(input.price) || input.price < 0) {
    return "Price must be a whole number in naira";
  }
  return null;
}

export async function uploadImageAction(
  formData: FormData,
): Promise<ActionResult<StoredFile>> {
  const bucket = formData.get("bucket") as Bucket;
  const file = formData.get("file");

  if (!BUCKETS.includes(bucket)) return fail("Unknown image bucket");
  if (!(file instanceof File)) return fail("No file received");

  try {
    return { ok: true, data: await uploadImage(file, bucket) };
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Upload failed");
  }
}

export async function createCategory(input: {
  name: string;
  summary: string;
  image: StoredFile | null;
}): Promise<ActionResult<{ id: string }>> {
  if (!input.name.trim()) return fail("Category name is required");

  const { data, error } = await supabase
    .from("categories")
    .insert({
      name: input.name.trim(),
      slug: slugify(input.name),
      summary: nullable(input.summary),
      image_url: input.image?.url ?? null,
      storage_path: input.image?.path ?? null,
    })
    .select("id")
    .single();

  if (error) {
    if (input.image)
      await removeStoredFile("category-images", input.image.path);
    return fail(message(error));
  }

  refresh();
  return { ok: true, data: { id: data.id } };
}

export async function updateCategory(
  id: string,
  input: { name: string; summary: string; image?: StoredFile | null },
): Promise<ActionResult<null>> {
  if (!input.name.trim()) return fail("Category name is required");

  const { data: current, error: readError } = await supabase
    .from("categories")
    .select("storage_path")
    .eq("id", id)
    .single();
  if (readError) return fail(readError.message);

  const update: Record<string, string | null> = {
    name: input.name.trim(),
    summary: nullable(input.summary),
  };
  if (input.image !== undefined) {
    update.image_url = input.image?.url ?? null;
    update.storage_path = input.image?.path ?? null;
  }

  const { error } = await supabase
    .from("categories")
    .update(update)
    .eq("id", id);
  if (error) {
    if (input.image)
      await removeStoredFile("category-images", input.image.path);
    return fail(message(error));
  }

  if (
    input.image !== undefined &&
    current.storage_path !== (input.image?.path ?? null)
  ) {
    await removeStoredFile("category-images", current.storage_path);
  }

  refresh();
  return { ok: true, data: null };
}

export async function deleteCategory(id: string): Promise<ActionResult<null>> {
  if (id === UNCATEGORIZED_ID) return fail("Uncategorized cannot be deleted");

  const { data: current, error: readError } = await supabase
    .from("categories")
    .select("storage_path")
    .eq("id", id)
    .single();
  if (readError) return fail(readError.message);

  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) return fail(error.message);

  await removeStoredFile("category-images", current.storage_path);
  refresh();
  return { ok: true, data: null };
}

export async function createProduct(
  input: ProductInput & { images: StoredFile[] },
): Promise<ActionResult<{ id: string }>> {
  const problem = validateProduct(input);
  if (problem) return fail(problem);
  if (input.images.length === 0) return fail("Upload at least one image");

  const { data, error } = await supabase.rpc("create_product_with_images", {
    p_name: input.name.trim(),
    p_slug: `${slugify(input.name)}-${randomUUID().slice(0, 6)}`,
    p_category_id: input.categoryId,
    p_price: input.price,
    p_description: nullable(input.description),
    p_badge: nullable(input.badge),
    p_video_url: nullable(input.videoUrl),
    p_in_stock: input.inStock,
    p_is_trending: input.isTrending,
    p_is_hidden: input.isHidden,
    p_whats_in_the_box: cleanList(input.whatsInTheBox),
    p_care_notes: cleanList(input.careNotes),
    p_how_to_use: cleanList(input.howToUse),
    p_images: input.images.map((image) => ({
      image_url: image.url,
      storage_path: image.path,
    })),
  });

  if (error) {
    await Promise.all(
      input.images.map((image) =>
        removeStoredFile("product-images", image.path),
      ),
    );
    return fail(message(error));
  }

  refresh();
  return { ok: true, data: { id: data as string } };
}

export async function updateProduct(
  id: string,
  input: ProductInput,
): Promise<ActionResult<null>> {
  const problem = validateProduct(input);
  if (problem) return fail(problem);

  const { error } = await supabase
    .from("products")
    .update({
      name: input.name.trim(),
      category_id: input.categoryId,
      description: nullable(input.description),
      badge: nullable(input.badge),
      video_url: nullable(input.videoUrl),
      price: input.price,
      in_stock: input.inStock,
      is_trending: input.isTrending,
      is_hidden: input.isHidden,
      whats_in_the_box: cleanList(input.whatsInTheBox),
      care_notes: cleanList(input.careNotes),
      how_to_use: cleanList(input.howToUse),
    })
    .eq("id", id);

  if (error) return fail(message(error));
  refresh();
  return { ok: true, data: null };
}

export async function setProductFlag(
  id: string,
  flag: keyof typeof FLAG_COLUMNS,
  value: boolean,
): Promise<ActionResult<null>> {
  const { error } = await supabase
    .from("products")
    .update({ [FLAG_COLUMNS[flag]]: value })
    .eq("id", id);

  if (error) return fail(error.message);
  refresh();
  return { ok: true, data: null };
}

export async function addProductImage(
  productId: string,
  image: StoredFile,
): Promise<ActionResult<null>> {
  const { data: last, error: readError } = await supabase
    .from("product_images")
    .select("sort_order")
    .eq("product_id", productId)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (readError) {
    await removeStoredFile("product-images", image.path);
    return fail(readError.message);
  }

  const { error } = await supabase.from("product_images").insert({
    product_id: productId,
    image_url: image.url,
    storage_path: image.path,
    sort_order: last ? last.sort_order + 1 : 0,
  });

  if (error) {
    await removeStoredFile("product-images", image.path);
    return fail(message(error));
  }

  refresh();
  return { ok: true, data: null };
}

export async function removeProductImage(
  imageId: string,
): Promise<ActionResult<null>> {
  const { data: image, error: readError } = await supabase
    .from("product_images")
    .select("storage_path")
    .eq("id", imageId)
    .single();
  if (readError) return fail(readError.message);

  const { error } = await supabase
    .from("product_images")
    .delete()
    .eq("id", imageId);
  if (error) return fail(message(error));

  await removeStoredFile("product-images", image.storage_path);
  refresh();
  return { ok: true, data: null };
}

export async function reorderProductImages(
  productId: string,
  orderedImageIds: string[],
): Promise<ActionResult<null>> {
  const { data: current, error: readError } = await supabase
    .from("product_images")
    .select("id")
    .eq("product_id", productId);
  if (readError) return fail(readError.message);

  const currentIds = new Set((current ?? []).map((row) => row.id));
  const uniqueOrdered = new Set(orderedImageIds);
  if (
    uniqueOrdered.size !== orderedImageIds.length ||
    orderedImageIds.length !== currentIds.size ||
    orderedImageIds.some((id) => !currentIds.has(id))
  ) {
    return fail("Image list does not match this product");
  }

  // Move images out of the 0 to n range first so the unique position never collides.
  for (const [index, id] of orderedImageIds.entries()) {
    const { error } = await supabase
      .from("product_images")
      .update({ sort_order: 1000 + index })
      .eq("id", id);
    if (error) return fail(message(error));
  }

  for (const [index, id] of orderedImageIds.entries()) {
    const { error } = await supabase
      .from("product_images")
      .update({ sort_order: index })
      .eq("id", id);
    if (error) return fail(message(error));
  }

  refresh();
  return { ok: true, data: null };
}

export async function setOrderPaid(
  orderId: string,
  isPaid: boolean,
): Promise<ActionResult<null>> {
  const { error } = await supabase
    .from("orders")
    .update({
      is_paid: isPaid,
      paid_at: isPaid ? new Date().toISOString() : null,
    })
    .eq("id", orderId);

  if (error) return fail(error.message);
  refresh();
  return { ok: true, data: null };
}
