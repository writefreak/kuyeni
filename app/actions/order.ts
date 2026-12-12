"use server";

import { revalidatePath } from "next/cache";
import { ActionResult } from "../../lib/db/types";
import { supabase } from "../../lib/supabase/server";
import { AdminOrder, DepositPaymentStatus } from "../../data/adminMockData";

type OrderInput = {
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  productId: string;
  quantity: number;
};

const fail = (error: string) => ({ ok: false as const, error });

// async function notifyAdminOrder(payload: {
//   orderNumber: number;
//   customerName: string;
//   customerPhone: string;
//   customerAddress: string;
//   productName: string;
//   unitPrice: number;
//   quantity: number;
//   totalAmount: number;
// }) {
//   const apiKey = process.env.RESEND_API_KEY;
//   const adminEmail = process.env.ADMIN_ORDER_EMAIL;
//   const fromEmail = process.env.ORDER_FROM_EMAIL;
//
//   if (!apiKey || !adminEmail || !fromEmail) return;
//
//   await fetch("https://api.resend.com/emails", {
//     method: "POST",
//     headers: {
//       Authorization: `Bearer ${apiKey}`,
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       from: fromEmail,
//       to: [adminEmail],
//       subject: `New Order #${payload.orderNumber} - ${payload.productName}`,
//       text: [
//         `Order #${payload.orderNumber}`,
//         `Product: ${payload.productName}`,
//         `Quantity: ${payload.quantity}`,
//         `Unit Price: NGN ${payload.unitPrice.toLocaleString("en-NG")}`,
//         `Total Amount: NGN ${payload.totalAmount.toLocaleString("en-NG")}`,
//         `Customer Name: ${payload.customerName}`,
//         `Phone: ${payload.customerPhone}`,
//         `Address / LGA: ${payload.customerAddress}`,
//       ].join("\n"),
//     }),
//   }).catch(() => {});
// }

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

  const totalAmount = product.price * input.quantity;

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
      total_amount: totalAmount,
    })
    .select("order_number")
    .single();
  if (error) return fail(error.message);

  // await notifyAdminOrder({
  //   orderNumber: data.order_number,
  //   customerName,
  //   customerPhone,
  //   customerAddress,
  //   productName: product.name,
  //   unitPrice: product.price,
  //   quantity: input.quantity,
  //   totalAmount,
  // });

  revalidatePath("/admin", "layout");
  return { ok: true, data: { orderNumber: data.order_number } };
}
export async function getOrders(): Promise<ActionResult<AdminOrder[]>> {
  const { data, error } = await supabase
    .from("orders")
    .select(
      `
      id,
      order_number,
      customer_name,
      customer_phone,
      customer_address,
      product_id,
      product_name,
      unit_price,
      quantity,
      total_amount,
      is_paid,
      paid_at,
      created_at,
      products:product_id (
        category_id,
        categories:category_id ( name ),
        product_images ( image_url, sort_order )
      )
    `,
    )
    .order("created_at", { ascending: false });

  if (error) return fail(error.message);

  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekStart = new Date(todayStart);
  weekStart.setDate(todayStart.getDate() - 6);

  const orders: AdminOrder[] = (data ?? []).map((row: any) => {
    const product = Array.isArray(row.products)
      ? row.products[0]
      : row.products;
    const category = Array.isArray(product?.categories)
      ? product.categories[0]
      : product?.categories;

    const sortedImages = [...(product?.product_images ?? [])].sort(
      (a: any, b: any) => (a.sort_order ?? 0) - (b.sort_order ?? 0),
    );
    const productImage =
      sortedImages.find((img: any) => Boolean(img?.image_url))?.image_url ?? "";

    const quantity = Math.max(1, Number(row.quantity ?? 1) || 1);
    const unitPrice = Number(row.unit_price ?? 0) || 0;
    const totalAmount =
      row.total_amount !== null && row.total_amount !== undefined
        ? Number(row.total_amount) || 0
        : unitPrice * quantity;

    const isPaid = Boolean(row.is_paid);
    const depositStatus: DepositPaymentStatus = isPaid ? "paid" : "pending";
    const depositPaid = isPaid ? Math.round(totalAmount * 0.3) : 0;

    const createdDate = row.created_at ? new Date(row.created_at) : null;
    const isValidDate = createdDate && !Number.isNaN(createdDate.getTime());

    let date = "";
    let isToday = false;
    let isThisWeek = false;

    if (isValidDate) {
      const y = createdDate.getFullYear();
      const m = String(createdDate.getMonth() + 1).padStart(2, "0");
      const d = String(createdDate.getDate()).padStart(2, "0");
      date = `${y}-${m}-${d}`;

      const rowDay = new Date(y, createdDate.getMonth(), createdDate.getDate());
      isToday = rowDay.getTime() === todayStart.getTime();
      isThisWeek =
        rowDay.getTime() >= weekStart.getTime() &&
        rowDay.getTime() <= todayStart.getTime();
    }

    const id =
      row.order_number !== null &&
      row.order_number !== undefined &&
      String(row.order_number).trim() !== ""
        ? String(row.order_number)
        : String(row.id);

    return {
      id: String(row.id),
      orderNumber: row.order_number,
      date,
      isToday,
      isThisWeek,
      customerName: row.customer_name ?? "",
      phone: row.customer_phone ?? "",
      address: row.customer_address ?? "",
      productId: row.product_id ?? "",
      productName: row.product_name ?? "",
      productImage,
      categoryId: product?.category_id ?? "",
      categoryName: category?.name ?? "",
      quantity,
      unitPrice,
      totalAmount,
      depositPaid,
      depositStatus,
    };
  });

  return { ok: true, data: orders };
}

export async function setOrderPaidStatus(
  orderId: string,
  nextStatus: DepositPaymentStatus,
): Promise<ActionResult<{ isPaid: boolean }>> {
  const isPaid = nextStatus === "paid";

  const { error } = await supabase
    .from("orders")
    .update({
      is_paid: isPaid,
      paid_at: isPaid ? new Date().toISOString() : null,
    })
    .eq("id", orderId);

  if (error) return fail(error.message);

  revalidatePath("/admin", "layout");
  return { ok: true, data: { isPaid } };
}
