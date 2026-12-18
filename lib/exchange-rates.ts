import "server-only";
import { supabase } from "./supabase/server";

const SIX_HOURS_MS = 6 * 60 * 60 * 1000;
const FRANKFURTER_USD_URL =
  "https://api.frankfurter.dev/v1/latest?base=USD&symbols=NGN,CNY";
const FRANKFURTER_CNY_URL =
  "https://api.frankfurter.dev/v1/latest?base=CNY&symbols=NGN";
const BACKUP_USD_URL = "https://open.er-api.com/v6/latest/USD";

export interface ExchangeRateState {
  usdToNgn: number;
  cnyToNgn: number;
  apiUsdToNgn: number;
  apiCnyToNgn: number;
  manualUsdToNgn: number | null;
  manualCnyToNgn: number | null;
  usingManualUsd: boolean;
  usingManualCny: boolean;
  apiUpdatedAt: string | null;
}

interface ExchangeRateRow {
  id: number;
  manual_usd_ngn: number | string | null;
  manual_cny_ngn: number | string | null;
  api_usd_ngn: number | string | null;
  api_cny_ngn: number | string | null;
  api_updated_at: string | null;
}

function toPositiveNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

async function fetchExternalRates(): Promise<{
  usd: number;
  cny: number;
} | null> {
  try {
    const [usdRes, cnyRes] = await Promise.all([
      fetch(FRANKFURTER_USD_URL, { cache: "no-store" }),
      fetch(FRANKFURTER_CNY_URL, { cache: "no-store" }),
    ]);

    if (usdRes.ok && cnyRes.ok) {
      const usdJson = await usdRes.json();
      const cnyJson = await cnyRes.json();
      const usdRate = toPositiveNumber(usdJson?.rates?.NGN);
      const cnyRate = toPositiveNumber(cnyJson?.rates?.NGN);

      if (usdRate && cnyRate) {
        return { usd: usdRate, cny: cnyRate };
      }
    }
  } catch {
    // Fall through to backup API
  }

  try {
    const backupRes = await fetch(BACKUP_USD_URL, { cache: "no-store" });
    if (backupRes.ok) {
      const backupJson = await backupRes.json();
      const usdNgn = toPositiveNumber(backupJson?.rates?.NGN);
      const usdCny = toPositiveNumber(backupJson?.rates?.CNY);

      if (usdNgn && usdCny) {
        return { usd: usdNgn, cny: usdNgn / usdCny };
      }
    }
  } catch {
    // Keep existing cached values in Supabase
  }

  return null;
}

export async function getExchangeRates(): Promise<ExchangeRateState> {
  const { data } = await supabase
    .from("exchange_rates")
    .select("*")
    .eq("id", 1)
    .single<ExchangeRateRow>();

  let apiUsd = toPositiveNumber(data?.api_usd_ngn) ?? 1535;
  let apiCny = toPositiveNumber(data?.api_cny_ngn) ?? 213;
  let apiUpdatedAt = data?.api_updated_at ?? null;

  const isCacheExpired =
    !apiUpdatedAt ||
    Date.now() - new Date(apiUpdatedAt).getTime() >= SIX_HOURS_MS;

  if (isCacheExpired) {
    const freshRates = await fetchExternalRates();
    if (freshRates) {
      apiUsd = Math.round(freshRates.usd * 100) / 100;
      apiCny = Math.round(freshRates.cny * 100) / 100;
      apiUpdatedAt = new Date().toISOString();

      await supabase.from("exchange_rates").upsert(
        {
          id: 1,
          manual_usd_ngn: toPositiveNumber(data?.manual_usd_ngn),
          manual_cny_ngn: toPositiveNumber(data?.manual_cny_ngn),
          api_usd_ngn: apiUsd,
          api_cny_ngn: apiCny,
          api_updated_at: apiUpdatedAt,
        },
        { onConflict: "id" },
      );
    }
  }

  const manualUsd = toPositiveNumber(data?.manual_usd_ngn);
  const manualCny = toPositiveNumber(data?.manual_cny_ngn);

  return {
    usdToNgn: manualUsd ?? apiUsd,
    cnyToNgn: manualCny ?? apiCny,
    apiUsdToNgn: apiUsd,
    apiCnyToNgn: apiCny,
    manualUsdToNgn: manualUsd,
    manualCnyToNgn: manualCny,
    usingManualUsd: manualUsd !== null,
    usingManualCny: manualCny !== null,
    apiUpdatedAt,
  };
}

export function formatProductConversion(
  priceNgn: number,
  rates: Pick<ExchangeRateState, "usdToNgn" | "cnyToNgn">,
): string {
  const approxUsd = Math.round(priceNgn / rates.usdToNgn);
  const approxCny = Math.round(priceNgn / rates.cnyToNgn);
  return `(~$${approxUsd.toLocaleString()} / ¥${approxCny.toLocaleString()})`;
}
