import { ProductSpec } from "../../data/storeData";

export const UNCATEGORIZED_ID = "00000000-0000-4000-8000-000000000001";

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export type AdminCategory = {
  id: string;
  name: string;
  slug: string;
  summary: string | null;
  image: string | null;
  storagePath: string | null;
  productCount: number;
};

export interface ProductItem {
  id: string;
  name: string;
  slug: string;
  category: string;
  categoryId: string;
  videoUrl?: string;
  price: number;
  summary: string;
  description?: string;
  howToUse?: string[];
  whatsInTheBox?: string[];
  careNotes?: string[];
  highlights: string[];
  specs?: ProductSpec[];
  optionsLabel?: string;
  options?: string[];
  image: string;
  images?: string[];
  inStock?: boolean;
  isTrending?: boolean;
  isHidden?: boolean;
  badge?: string;
}

export type CategoryRow = {
  id: string;
  name: string;
  slug: string;
  summary: string | null;
  image_url: string | null;
  storage_path: string | null;
  created_at: string;
};

export type ProductImageRow = {
  id: string;
  product_id: string;
  image_url: string;
  storage_path: string | null;
  sort_order: number;
};

export type ProductRow = {
  id: string;
  name: string;
  slug: string;
  category_id: string;
  description: string | null;
  summary: string | null;
  badge: string | null;
  video_url: string | null;
  price: number;
  in_stock: boolean;
  is_trending: boolean;
  is_hidden: boolean;
  whats_in_the_box: string[];
  care_notes: string[];
  how_to_use: string[];
  highlights: string[] | null;
  specs: { label: string; value: string }[] | null;
  created_at: string;
};

export type OrderRow = {
  id: string;
  order_number: number;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  product_id: string;
  product_name: string;
  unit_price: number;
  quantity: number;
  total_amount: number;
  is_paid: boolean;
  paid_at: string | null;
  created_at: string;
};
