"use server";

import { supabase } from "../../lib/supabase/server";

export interface SearchProductResult {
  id: string;
  name: string;
  price: number;
  image: string;
  inStock: boolean;
}

export async function searchProductsAction(
  query: string,
): Promise<SearchProductResult[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const { data, error } = await supabase
    .from("products")
    .select("id, name, price, image_url, image, in_stock")
    .ilike("name", `%${trimmed}%`)
    .limit(6);

  if (error) return [];

  return (data ?? []).map((prod: any) => ({
    id: String(prod.id),
    name: prod.name ?? "",
    price: Number(prod.price ?? 0),
    image: prod.image_url || prod.image || "/blender.jpg",
    inStock: Boolean(prod.in_stock ?? true),
  }));
}
