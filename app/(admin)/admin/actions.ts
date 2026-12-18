"use server";

import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import {
  ActionResult,
  ProductItem,
  UNCATEGORIZED_ID,
} from "../../../lib/db/types";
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

// function message(error: { code?: string; message: string }) {
//   return error.code === "23505" ? "That name is already in use" : error.message;
// }

function message(error: { code?: string; message: string }) {
  if (error.code === "23505") return "That name is already in use";
  if (
    error.code === "23503" ||
    error.message.toLowerCase().includes("foreign key")
  ) {
    return "This item cannot be deleted because it is linked to existing orders. Hide it instead if you want to stop offering it.";
  }
  return error.message;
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

export async function getStorefrontCategories(): Promise<
  ActionResult<
    Array<{
      id: string;
      name: string;
      slug: string;
      itemsSummary: string;
      productCount: number;
      image: string;
    }>
  >
> {
  const [
    { data: categories, error: catError },
    { data: products, error: prodError },
  ] = await Promise.all([
    supabase
      .from("categories")
      .select("id, name, slug, summary, image_url")
      .order("name", { ascending: true }),
    supabase.from("products").select("category_id").eq("is_hidden", false),
  ]);

  if (catError) return fail(catError.message);
  if (prodError) return fail(prodError.message);

  const counts = new Map<string, number>();
  for (const row of products ?? []) {
    if (!row.category_id) continue;
    counts.set(row.category_id, (counts.get(row.category_id) ?? 0) + 1);
  }

  const mapped = (categories ?? []).map((cat, idx) => ({
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    itemsSummary: cat.summary ?? "Store category",
    productCount: counts.get(cat.id) ?? 0,
    image:
      cat.image_url ||
      categories[idx % Math.max(categories.length, 1)]?.image_url ||
      "",
  }));

  return { ok: true, data: mapped };
}

export async function getStorefrontProducts(): Promise<
  ActionResult<ProductItem[]>
> {
  const { data, error } = await supabase
    .from("products")
    .select(
      `
      id,
      name,
      slug,
      category_id,
      description,
      badge,
      video_url,
      price,
      in_stock,
      is_trending,
      is_hidden,
      whats_in_the_box,
      care_notes,
      how_to_use,
      created_at,
      categories:category_id ( name, slug ),
      product_images ( image_url, sort_order )
    `,
    )
    .eq("is_hidden", false)
    .order("is_trending", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) return fail(error.message);

  const mapped: ProductItem[] = (data ?? []).map((row) => {
    const sortedImages = [...(row.product_images ?? [])].sort(
      (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0),
    );
    const urls = sortedImages.map((img) => img.image_url).filter(Boolean);
    const cat = Array.isArray(row.categories)
      ? row.categories[0]
      : row.categories;

    return {
      id: row.id,
      name: row.name,
      slug: row.slug,
      categoryId: row.category_id,
      category: cat?.name ?? "",
      summary: row.description ?? "",
      description: row.description ?? "",
      badge: row.badge ?? undefined,
      videoUrl: row.video_url ?? undefined,
      price: row.price,
      inStock: row.in_stock,
      isTrending: row.is_trending,
      isHidden: row.is_hidden,
      highlights: [],
      image: urls[0] ?? "",
      images: urls,
      whatsInTheBox: row.whats_in_the_box ?? [],
      careNotes: row.care_notes ?? [],
      howToUse: row.how_to_use ?? [],
    };
  });

  return { ok: true, data: mapped };
}

// export async function deleteProduct(id: string): Promise<ActionResult<null>> {
//   const { data: images, error: readError } = await supabase
//     .from("product_images")
//     .select("storage_path")
//     .eq("product_id", id);
//   if (readError) return fail(readError.message);

//   const { error } = await supabase.from("products").delete().eq("id", id);
//   if (error) return fail(message(error));

//   const storagePaths = (images ?? [])
//     .map((row) => row.storage_path)
//     .filter((path): path is string => Boolean(path));

//   if (storagePaths.length > 0) {
//     await Promise.all(
//       storagePaths.map((path) => removeStoredFile("product-images", path)),
//     );
//   }

//   refresh();
//   return { ok: true, data: null };
// }

export async function deleteProduct(id: string): Promise<ActionResult<null>> {
  const { data: images, error: readError } = await supabase
    .from("product_images")
    .select("storage_path")
    .eq("product_id", id);
  if (readError) return fail(readError.message);

  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) {
    if (
      error.code === "23503" ||
      error.message.toLowerCase().includes("foreign key")
    ) {
      return fail(
        "This product cannot be deleted because it has already been ordered. Hide it instead to remove it from the store.",
      );
    }
    return fail(message(error));
  }

  const storagePaths = (images ?? [])
    .map((row) => row.storage_path)
    .filter((path): path is string => Boolean(path));

  if (storagePaths.length > 0) {
    await Promise.all(
      storagePaths.map((path) => removeStoredFile("product-images", path)),
    );
  }

  refresh();
  return { ok: true, data: null };
}
export interface ProductDetailPayload {
  product: ProductItem;
  relatedProducts: ProductItem[];
}

function mapProductRow(row: {
  id: string;
  name: string;
  slug: string;
  category_id: string;
  description: string | null;
  badge: string | null;
  video_url: string | null;
  price: number;
  in_stock: boolean;
  is_trending: boolean;
  is_hidden: boolean;
  whats_in_the_box: string[] | null;
  care_notes: string[] | null;
  how_to_use: string[] | null;
  categories?:
    | { name?: string | null; slug?: string | null }
    | { name?: string | null; slug?: string | null }[]
    | null;
  product_images?: { image_url: string; sort_order: number | null }[] | null;
}): ProductItem {
  const sortedImages = [...(row.product_images ?? [])].sort(
    (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0),
  );
  const urls = sortedImages.map((img) => img.image_url).filter(Boolean);
  const cat = Array.isArray(row.categories)
    ? row.categories[0]
    : row.categories;

  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    categoryId: row.category_id,
    category: cat?.name ?? "",
    summary: row.description ?? "",
    description: row.description ?? "",
    badge: row.badge ?? undefined,
    videoUrl: row.video_url ?? undefined,
    price: row.price,
    inStock: row.in_stock,
    isTrending: row.is_trending,
    isHidden: row.is_hidden,
    highlights: [],
    image: urls[0] ?? "",
    images: urls,
    whatsInTheBox: row.whats_in_the_box ?? [],
    careNotes: row.care_notes ?? [],
    howToUse: row.how_to_use ?? [],
  };
}

export async function getProductDetailData(
  idOrSlug: string,
): Promise<ActionResult<ProductDetailPayload>> {
  const selectQuery = `
    id,
    name,
    slug,
    category_id,
    description,
    badge,
    video_url,
    price,
    in_stock,
    is_trending,
    is_hidden,
    whats_in_the_box,
    care_notes,
    how_to_use,
    created_at,
    categories:category_id ( name, slug ),
    product_images ( image_url, sort_order )
  `;

  let { data: row, error } = await supabase
    .from("products")
    .select(selectQuery)
    .eq("id", idOrSlug)
    .eq("is_hidden", false)
    .maybeSingle();

  if (!row && !error) {
    const bySlug = await supabase
      .from("products")
      .select(selectQuery)
      .eq("slug", idOrSlug)
      .eq("is_hidden", false)
      .maybeSingle();
    row = bySlug.data;
    error = bySlug.error;
  }

  if (error) return fail(error.message);
  if (!row) return fail("Product not found");

  const product = mapProductRow(row);

  const { data: candidates, error: relatedError } = await supabase
    .from("products")
    .select(selectQuery)
    .eq("is_hidden", false)
    .neq("id", row.id)
    .order("is_trending", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(12);

  if (relatedError) return fail(relatedError.message);

  const mappedCandidates = (candidates ?? []).map(mapProductRow);
  const sameCategory = mappedCandidates.filter(
    (item) => item.categoryId === row.category_id,
  );
  const otherCategory = mappedCandidates.filter(
    (item) => item.categoryId !== row.category_id,
  );
  const relatedProducts = [...sameCategory, ...otherCategory].slice(0, 4);

  return { ok: true, data: { product, relatedProducts } };
}

// export async function getRelatedProducts(
//   excludeProductId?: string,
//   categoryId?: string,
// ): Promise<{ ok: boolean; data: ProductItem[]; error?: string }> {
//   const [
//     { data: productsData, error: productsError },
//     { data: categoriesData },
//   ] = await Promise.all([
//     supabase.from("products").select("*"),
//     supabase.from("categories").select("id, name"),
//   ]);

//   if (productsError) {
//     return { ok: false, data: [], error: productsError.message };
//   }

//   const categoryMap = new Map<string, string>(
//     (categoriesData ?? []).map((cat: any) => [String(cat.id), cat.name ?? ""]),
//   );

//   const mapped: ProductItem[] = (productsData ?? [])
//     .filter((prod: any) => !prod.is_hidden)
//     .filter((prod: any) =>
//       excludeProductId ? String(prod.id) !== String(excludeProductId) : true,
//     )
//     .map((prod: any) => ({
//       id: String(prod.id),
//       name: prod.name ?? "",
//       slug: prod.slug ?? String(prod.id),
//       category: categoryMap.get(String(prod.category_id)) ?? "",
//       categoryId: String(prod.category_id ?? ""),
//       price: Number(prod.price ?? 0),
//       summary: prod.summary ?? "",
//       description: prod.description ?? undefined,
//       highlights: Array.isArray(prod.highlights) ? prod.highlights : [],
//       image: prod.image_url || prod.image || "/blender.jpg",
//       inStock: Boolean(prod.in_stock ?? true),
//     }));
//   if (categoryId) {
//     const sameCategory = mapped.filter(
//       (p) => p.categoryId === String(categoryId),
//     );
//     const others = mapped.filter((p) => p.categoryId !== String(categoryId));
//     return { ok: true, data: [...sameCategory, ...others] };
//   }

//   return { ok: true, data: mapped };
// }

export async function getRelatedProducts(
  excludeProductId?: string,
  categoryId?: string,
): Promise<{ ok: boolean; data: ProductItem[]; error?: string }> {
  const [
    { data: productsData, error: productsError },
    { data: categoriesData },
  ] = await Promise.all([
    supabase.from("products").select("*"),
    supabase.from("categories").select("id, name"),
  ]);

  if (productsError) {
    return { ok: false, data: [], error: productsError.message };
  }

  const categoryMap = new Map<string, string>(
    (categoriesData ?? []).map((cat: any) => [String(cat.id), cat.name ?? ""]),
  );

  const allMapped: ProductItem[] = (productsData ?? []).map((prod: any) => ({
    id: String(prod.id),
    name: prod.name ?? "",
    slug: prod.slug ?? String(prod.id),
    category: categoryMap.get(String(prod.category_id)) ?? "",
    categoryId: String(prod.category_id ?? ""),
    price: Number(prod.price ?? 0),
    summary: prod.summary ?? "",
    description: prod.description ?? undefined,
    highlights: Array.isArray(prod.highlights) ? prod.highlights : [],
    image: prod.image_url || prod.image || "/blender.jpg",
    inStock: Boolean(prod.in_stock ?? true),
  }));

  const withoutCurrent = excludeProductId
    ? allMapped.filter((prod) => String(prod.id) !== String(excludeProductId))
    : allMapped;

  const pool = withoutCurrent.length > 0 ? withoutCurrent : allMapped;

  if (categoryId) {
    const sameCategory = pool.filter(
      (p) => p.categoryId === String(categoryId),
    );
    const others = pool.filter((p) => p.categoryId !== String(categoryId));
    return { ok: true, data: [...sameCategory, ...others] };
  }

  return { ok: true, data: pool };
}
