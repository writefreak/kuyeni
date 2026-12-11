"use server";

import { revalidatePath } from "next/cache";
import { ActionResult } from "../../lib/db/types";
import { supabase } from "../../lib/supabase/server";

type OrderInput = {
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  productId: string;
  quantity: number;
};

const fail = (error: string) => ({ ok: false as const, error });

export async function createOrder(
  input: OrderInput,
): Promise<ActionResult<{ orderNumber: number }>> {
  const customerName = input.customerName.trim();
  const customerPhone = input.customerPhone.trim();
  const customerAddress = input.customerAddress.trim();

  if (!customerName || !customerPhone || !customerAddress) {
    return fail("Name, phone and address are required");
  }
  if (!Number.isInteger(input.quantity) || input.quantity < 1) {
    return fail("Quantity must be at least 1");
  }

  const { data: product, error: productError } = await supabase
    .from("products")
    .select("id, name, price, is_hidden, in_stock")
    .eq("id", input.productId)
    .maybeSingle();
  if (productError) return fail(productError.message);
  if (!product || product.is_hidden || !product.in_stock) {
    return fail("This product is not available to order");
  }

  const { data, error } = await supabase
    .from("orders")
    .insert({
      customer_name: customerName,
      customer_phone: customerPhone,
      customer_address: customerAddress,
      product_id: product.id,
      product_name: product.name,
      unit_price: product.price,
      quantity: input.quantity,
      total_amount: product.price * input.quantity,
    })
    .select("order_number")
    .single();
  if (error) return fail(error.message);

  revalidatePath("/admin", "layout");
  return { ok: true, data: { orderNumber: data.order_number } };
}
