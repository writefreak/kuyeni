// "use server";

// import { auth } from "@clerk/nextjs/server";
// import { revalidatePath } from "next/cache";
// import { supabase } from "../../lib/supabase/server";

// export interface RateActionResult {
//   ok: boolean;
//   message: string;
// }

// function parseOverrideInput(raw: FormDataEntryValue | null): number | null {
//   if (typeof raw !== "string") return null;
//   const trimmed = raw.trim();
//   if (!trimmed) return null;
//   const value = Number(trimmed);
//   if (!Number.isFinite(value) || value <= 0) return null;
//   return Math.round(value * 100) / 100;
// }

// export async function saveManualRates(
//   _prevState: RateActionResult | null,
//   formData: FormData,
// ): Promise<RateActionResult> {
//   const { userId } = await auth();
//   if (!userId) {
//     return { ok: false, message: "Unauthorized. Sign in to update rates." };
//   }

//   const manualUsd = parseOverrideInput(formData.get("manualUsdNgn"));
//   const manualCny = parseOverrideInput(formData.get("manualCnyNgn"));

//   const { error } = await supabase
//     .from("exchange_rates")
//     .update({
//       manual_usd_ngn: manualUsd,
//       manual_cny_ngn: manualCny,
//     })
//     .eq("id", 1);

//   if (error) {
//     return { ok: false, message: `Failed to save rates: ${error.message}` };
//   }

//   revalidatePath("/", "layout");
//   return {
//     ok: true,
//     message: "Exchange rate settings saved.",
//   };
// }

"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { supabase } from "../../lib/supabase/server";
import { directionBetween } from "../../lib/exchange-rates";

export interface RateActionResult {
  ok: boolean;
  message: string;
}

function parseRate(raw: FormDataEntryValue | null): number | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value <= 0) return null;
  return Math.round(value * 100) / 100;
}

export async function saveManualRates(
  _prevState: RateActionResult | null,
  formData: FormData,
): Promise<RateActionResult> {
  const { userId } = await auth();
  if (!userId) {
    return { ok: false, message: "Unauthorized. Sign in to update rates." };
  }

  const parallel = parseRate(formData.get("manualUsdNgn"));
  if (parallel === null) {
    return { ok: false, message: "Enter a valid parallel USD rate." };
  }

  const { data: current } = (await supabase
    .from("fx_rates")
    .select("value")
    .eq("code", "PARALLEL_USD_NGN")
    .maybeSingle()) as { data: { value: number | string } | null };

  const previous = current ? Number(current.value) : null;

  const { error } = await supabase.from("fx_rates").upsert(
    {
      code: "PARALLEL_USD_NGN",
      value: parallel,
      direction: directionBetween(previous, parallel),
      updated_at: new Date().toISOString(),
    },
    { onConflict: "code" },
  );

  if (error) {
    return { ok: false, message: `Failed to save rate: ${error.message}` };
  }

  revalidatePath("/", "layout");
  return { ok: true, message: "Parallel rate saved." };
}
