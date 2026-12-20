// import "server-only";
// import { supabase } from "./supabase/server";

// const SIX_HOURS_MS = 6 * 60 * 60 * 1000;
// const FRANKFURTER_USD_URL =
//   "https://api.frankfurter.dev/v1/latest?base=USD&symbols=NGN,CNY";
// const FRANKFURTER_CNY_URL =
//   "https://api.frankfurter.dev/v1/latest?base=CNY&symbols=NGN";
// const BACKUP_USD_URL = "https://open.er-api.com/v6/latest/USD";

// export interface ExchangeRateState {
//   usdToNgn: number;
//   cnyToNgn: number;
//   apiUsdToNgn: number;
//   apiCnyToNgn: number;
//   manualUsdToNgn: number | null;
//   manualCnyToNgn: number | null;
//   usingManualUsd: boolean;
//   usingManualCny: boolean;
//   apiUpdatedAt: string | null;
// }

// interface ExchangeRateRow {
//   id: number;
//   manual_usd_ngn: number | string | null;
//   manual_cny_ngn: number | string | null;
//   api_usd_ngn: number | string | null;
//   api_cny_ngn: number | string | null;
//   api_updated_at: string | null;
// }

// function toPositiveNumber(value: unknown): number | null {
//   if (value === null || value === undefined || value === "") return null;
//   const parsed = Number(value);
//   return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
// }

// async function fetchExternalRates(): Promise<{
//   usd: number;
//   cny: number;
// } | null> {
//   try {
//     const [usdRes, cnyRes] = await Promise.all([
//       fetch(FRANKFURTER_USD_URL, { cache: "no-store" }),
//       fetch(FRANKFURTER_CNY_URL, { cache: "no-store" }),
//     ]);

//     if (usdRes.ok && cnyRes.ok) {
//       const usdJson = await usdRes.json();
//       const cnyJson = await cnyRes.json();
//       const usdRate = toPositiveNumber(usdJson?.rates?.NGN);
//       const cnyRate = toPositiveNumber(cnyJson?.rates?.NGN);

//       if (usdRate && cnyRate) {
//         return { usd: usdRate, cny: cnyRate };
//       }
//     }
//   } catch {
//     // Fall through to backup API
//   }

//   try {
//     const backupRes = await fetch(BACKUP_USD_URL, { cache: "no-store" });
//     if (backupRes.ok) {
//       const backupJson = await backupRes.json();
//       const usdNgn = toPositiveNumber(backupJson?.rates?.NGN);
//       const usdCny = toPositiveNumber(backupJson?.rates?.CNY);

//       if (usdNgn && usdCny) {
//         return { usd: usdNgn, cny: usdNgn / usdCny };
//       }
//     }
//   } catch {
//     // Keep existing cached values in Supabase
//   }

//   return null;
// }

// export async function getExchangeRates(): Promise<ExchangeRateState> {
//   const { data } = await supabase
//     .from("exchange_rates")
//     .select("*")
//     .eq("id", 1)
//     .single<ExchangeRateRow>();

//   let apiUsd = toPositiveNumber(data?.api_usd_ngn) ?? 1535;
//   let apiCny = toPositiveNumber(data?.api_cny_ngn) ?? 213;
//   let apiUpdatedAt = data?.api_updated_at ?? null;

//   const isCacheExpired =
//     !apiUpdatedAt ||
//     Date.now() - new Date(apiUpdatedAt).getTime() >= SIX_HOURS_MS;

//   if (isCacheExpired) {
//     const freshRates = await fetchExternalRates();
//     if (freshRates) {
//       apiUsd = Math.round(freshRates.usd * 100) / 100;
//       apiCny = Math.round(freshRates.cny * 100) / 100;
//       apiUpdatedAt = new Date().toISOString();

//       await supabase.from("exchange_rates").upsert(
//         {
//           id: 1,
//           manual_usd_ngn: toPositiveNumber(data?.manual_usd_ngn),
//           manual_cny_ngn: toPositiveNumber(data?.manual_cny_ngn),
//           api_usd_ngn: apiUsd,
//           api_cny_ngn: apiCny,
//           api_updated_at: apiUpdatedAt,
//         },
//         { onConflict: "id" },
//       );
//     }
//   }

//   const manualUsd = toPositiveNumber(data?.manual_usd_ngn);
//   const manualCny = toPositiveNumber(data?.manual_cny_ngn);

//   return {
//     usdToNgn: manualUsd ?? apiUsd,
//     cnyToNgn: manualCny ?? apiCny,
//     apiUsdToNgn: apiUsd,
//     apiCnyToNgn: apiCny,
//     manualUsdToNgn: manualUsd,
//     manualCnyToNgn: manualCny,
//     usingManualUsd: manualUsd !== null,
//     usingManualCny: manualCny !== null,
//     apiUpdatedAt,
//   };
// }

// export function formatProductConversion(
//   priceNgn: number,
//   rates: Pick<ExchangeRateState, "usdToNgn" | "cnyToNgn">,
// ): string {
//   const approxUsd = Math.round(priceNgn / rates.usdToNgn);
//   const approxCny = Math.round(priceNgn / rates.cnyToNgn);
//   return `(~$${approxUsd.toLocaleString()} / ¥${approxCny.toLocaleString()})`;
// }

import "server-only";
import { supabase } from "./supabase/server";
import type {
  ExchangeRatesData,
  RateDirection,
} from "../components/rate-ticker";

const SIX_HOURS_MS = 6 * 60 * 60 * 1000;
const FRANKFURTER_URL =
  "https://api.frankfurter.dev/v1/latest?base=USD&symbols=NGN,CNY,GBP,EUR,CAD,AUD";
const BACKUP_URL = "https://open.er-api.com/v6/latest/USD";
const GOLD_URL = "https://api.gold-api.com/price/XAU";

type Code =
  | "USD_NGN"
  | "CNY_NGN"
  | "GBP_NGN"
  | "EUR_NGN"
  | "CAD_NGN"
  | "AUD_NGN"
  | "XAU_USD"
  | "PARALLEL_USD_NGN";

interface Row {
  value: number;
  direction: RateDirection;
  updatedAt: string | null;
}

const CROSS_CURRENCIES: [string, Code][] = [
  ["CNY", "CNY_NGN"],
  ["GBP", "GBP_NGN"],
  ["EUR", "EUR_NGN"],
  ["CAD", "CAD_NGN"],
  ["AUD", "AUD_NGN"],
];

function positive(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function directionBetween(
  previous: number | null,
  next: number,
): RateDirection {
  if (previous === null) return "flat";
  if (next > previous) return "up";
  if (next < previous) return "down";
  return "flat";
}

async function fetchUsdBaseRates(): Promise<Record<string, unknown> | null> {
  for (const url of [FRANKFURTER_URL, BACKUP_URL]) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) continue;
      const json = await res.json();
      if (positive(json?.rates?.NGN)) return json.rates;
    } catch {
      // try the next source
    }
  }
  return null;
}

async function fetchGoldUsdPerOz(): Promise<number | null> {
  try {
    const res = await fetch(GOLD_URL, { cache: "no-store" });
    const text = await res.text();
    console.log("[gold] status", res.status, "body", text);
    if (!res.ok) return null;
    const json = JSON.parse(text);
    const price = positive(json?.price);
    if (price === null) {
      console.log("[gold] no usable price field in response");
    }
    return price;
  } catch (err) {
    console.log("[gold] fetch failed", err);
    return null;
  }
}
function officialQuotes(
  rates: Record<string, unknown>,
): Partial<Record<Code, number>> {
  const ngnPerUsd = positive(rates.NGN);
  if (!ngnPerUsd) return {};

  const quotes: Partial<Record<Code, number>> = {
    USD_NGN: round2(ngnPerUsd),
  };

  for (const [currency, code] of CROSS_CURRENCIES) {
    const perUsd = positive(rates[currency]);
    if (perUsd) quotes[code] = round2(ngnPerUsd / perUsd);
  }

  return quotes;
}

async function readRows(): Promise<Map<Code, Row>> {
  const { data } = (await supabase
    .from("fx_rates")
    .select("code, value, direction, updated_at")) as {
    data:
      | {
          code: string;
          value: number | string;
          direction: string;
          updated_at: string | null;
        }[]
      | null;
  };

  const rows = new Map<Code, Row>();
  for (const row of data ?? []) {
    const value = positive(row.value);
    if (value === null) continue;
    rows.set(row.code as Code, {
      value,
      direction: (row.direction as RateDirection) ?? "flat",
      updatedAt: row.updated_at,
    });
  }
  return rows;
}

// async function refreshRates(): Promise<void> {
//   const rows = await readRows();
//   const usd = rows.get("USD_NGN");
//   const isStale =
//     !usd?.updatedAt ||
//     Date.now() - new Date(usd.updatedAt).getTime() >= SIX_HOURS_MS;

//   if (!isStale) return;

//   const [usdRates, gold] = await Promise.all([
//     fetchUsdBaseRates(),
//     fetchGoldUsdPerOz(),
//   ]);

//   const incoming: Partial<Record<Code, number>> = {
//     ...(usdRates ? officialQuotes(usdRates) : {}),
//     ...(gold !== null ? { XAU_USD: round2(gold) } : {}),
//   };

//   const now = new Date().toISOString();
//   const updates = (Object.entries(incoming) as [Code, number][]).map(
//     ([code, value]) => ({
//       code,
//       value,
//       direction: directionBetween(rows.get(code)?.value ?? null, value),
//       updated_at: now,
//     }),
//   );

//   if (updates.length > 0) {
//     await supabase.from("fx_rates").upsert(updates, { onConflict: "code" });
//   }
// }

async function refreshRates(): Promise<void> {
  const rows = await readRows();

  const isStale = (code: Code) => {
    const row = rows.get(code);
    return (
      !row?.updatedAt ||
      Date.now() - new Date(row.updatedAt).getTime() >= SIX_HOURS_MS
    );
  };

  const needsFx =
    isStale("USD_NGN") ||
    isStale("CNY_NGN") ||
    isStale("GBP_NGN") ||
    isStale("EUR_NGN") ||
    isStale("CAD_NGN") ||
    isStale("AUD_NGN");
  const needsGold = isStale("XAU_USD");

  if (!needsFx && !needsGold) return;

  const [usdRates, gold] = await Promise.all([
    needsFx ? fetchUsdBaseRates() : Promise.resolve(null),
    needsGold ? fetchGoldUsdPerOz() : Promise.resolve(null),
  ]);

  const incoming: Partial<Record<Code, number>> = {
    ...(usdRates ? officialQuotes(usdRates) : {}),
    ...(gold !== null ? { XAU_USD: round2(gold) } : {}),
  };

  const now = new Date().toISOString();
  const updates = (Object.entries(incoming) as [Code, number][]).map(
    ([code, value]) => ({
      code,
      value,
      direction: directionBetween(rows.get(code)?.value ?? null, value),
      updated_at: now,
    }),
  );

  if (updates.length > 0) {
    const { error } = await supabase
      .from("fx_rates")
      .upsert(updates, { onConflict: "code" });
    if (error) console.log("[fx] upsert failed", error.message);
  }
}

export async function getExchangeRates(): Promise<ExchangeRatesData> {
  await refreshRates();
  const rows = await readRows();

  const value = (code: Code) => rows.get(code)?.value;
  const direction = (code: Code) => rows.get(code)?.direction;

  return {
    usdToNgn: value("USD_NGN") ?? 0,
    cnyToNgn: value("CNY_NGN") ?? 0,
    gbpToNgn: value("GBP_NGN"),
    eurToNgn: value("EUR_NGN"),
    cadToNgn: value("CAD_NGN"),
    audToNgn: value("AUD_NGN"),
    parallelUsdToNgn: value("PARALLEL_USD_NGN"),
    goldUsdPerOz: value("XAU_USD"),
    directions: {
      usd: direction("USD_NGN"),
      cny: direction("CNY_NGN"),
      gbp: direction("GBP_NGN"),
      eur: direction("EUR_NGN"),
      cad: direction("CAD_NGN"),
      aud: direction("AUD_NGN"),
      parallelUsd: direction("PARALLEL_USD_NGN"),
      gold: direction("XAU_USD"),
    },
  };
}

export async function getRateFormProps() {
  await refreshRates();
  const rows = await readRows();

  return {
    initialManualUsd: rows.get("PARALLEL_USD_NGN")?.value ?? null,
    initialManualCny: null,
    apiUsd: rows.get("USD_NGN")?.value ?? 0,
    apiCny: rows.get("CNY_NGN")?.value ?? 0,
    apiUpdatedAt: rows.get("USD_NGN")?.updatedAt ?? null,
  };
}

export function formatProductConversion(
  priceNgn: number,
  rates: { usdToNgn: number; cnyToNgn: number },
): string {
  const approxUsd = Math.round(priceNgn / rates.usdToNgn);
  const approxCny = Math.round(priceNgn / rates.cnyToNgn);
  return `(~$${approxUsd.toLocaleString()} / ¥${approxCny.toLocaleString()})`;
}
