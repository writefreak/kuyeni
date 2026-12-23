import "server-only";
import { supabase } from "./supabase/server";
import type {
  ExchangeRatesData,
  RateDirection,
} from "../components/rate-ticker";

const SIX_HOURS_MS = 6 * 60 * 60 * 1000;
const ONE_HOUR_MS = 60 * 60 * 1000;
const SYMBOLS = "NGN,CNY,GBP,EUR,CAD,AUD";
const BACKUP_URL = "https://open.er-api.com/v6/latest/USD";
const GOLD_URL = "https://api.gold-api.com/price/XAU";
const BRENT_URL =
  "https://api.oilpriceapi.com/v1/prices/latest?by_code=BRENT_CRUDE_USD";

type Code =
  | "USD_NGN"
  | "CNY_NGN"
  | "GBP_NGN"
  | "EUR_NGN"
  | "CAD_NGN"
  | "AUD_NGN"
  | "XAU_USD"
  | "BRENT_CRUDE_USD"
  | "PARALLEL_USD_NGN";

type Rates = Record<string, unknown>;

interface Row {
  value: number;
  direction: RateDirection;
  updatedAt: string | null;
}

const FX_CODES: Code[] = [
  "USD_NGN",
  "CNY_NGN",
  "GBP_NGN",
  "EUR_NGN",
  "CAD_NGN",
  "AUD_NGN",
];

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

function yesterdayIso(): string {
  return new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

async function fetchTodayRates(): Promise<Rates | null> {
  const urls = [
    `https://api.frankfurter.dev/v1/latest?base=USD&symbols=${SYMBOLS}`,
    BACKUP_URL,
  ];
  for (const url of urls) {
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

async function fetchFrankfurterOn(date: string): Promise<Rates | null> {
  try {
    const res = await fetch(
      `https://api.frankfurter.dev/v1/${date}?base=USD&symbols=${SYMBOLS}`,
      { cache: "no-store" },
    );
    if (!res.ok) return null;
    const json = await res.json();
    return positive(json?.rates?.NGN) ? json.rates : null;
  } catch {
    return null;
  }
}

async function fetchGoldUsdPerOz(): Promise<number | null> {
  try {
    const res = await fetch(GOLD_URL, { cache: "no-store" });
    if (!res.ok) return null;
    const json = await res.json();
    return positive(json?.price);
  } catch (err) {
    console.log("[gold] fetch failed", err);
    return null;
  }
}

async function fetchBrentUsdPerBbl(): Promise<number | null> {
  const token = process.env.OILPRICE_API_KEY;
  if (!token) {
    console.log("[brent] OILPRICE_API_KEY is not set");
    return null;
  }
  try {
    const res = await fetch(BRENT_URL, {
      cache: "no-store",
      headers: { Authorization: `Token ${token}` },
    });
    if (!res.ok) {
      console.log("[brent] request failed", res.status);
      return null;
    }
    const json = await res.json();
    return positive(json?.data?.price);
  } catch (err) {
    console.log("[brent] fetch failed", err);
    return null;
  }
}

function officialQuotes(rates: Rates): Partial<Record<Code, number>> {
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

async function refreshRates(): Promise<void> {
  const rows = await readRows();

  const isStale = (code: Code, ttlMs: number) => {
    const row = rows.get(code);
    return (
      !row?.updatedAt || Date.now() - new Date(row.updatedAt).getTime() >= ttlMs
    );
  };

  const needsFx = FX_CODES.some((code) => isStale(code, SIX_HOURS_MS));
  const needsGold = isStale("XAU_USD", SIX_HOURS_MS);
  const needsBrent = isStale("BRENT_CRUDE_USD", ONE_HOUR_MS);

  if (!needsFx && !needsGold && !needsBrent) return;

  const [todayRates, yesterdayRates, gold, brent] = await Promise.all([
    needsFx ? fetchTodayRates() : null,
    needsFx ? fetchFrankfurterOn(yesterdayIso()) : null,
    needsGold ? fetchGoldUsdPerOz() : null,
    needsBrent ? fetchBrentUsdPerBbl() : null,
  ]);

  const today = todayRates ? officialQuotes(todayRates) : {};
  const yesterday = yesterdayRates ? officialQuotes(yesterdayRates) : {};

  const incoming: Partial<Record<Code, number>> = { ...today };
  if (gold !== null) incoming.XAU_USD = round2(gold);
  if (brent !== null) incoming.BRENT_CRUDE_USD = round2(brent);

  const now = new Date().toISOString();
  const updates = (Object.entries(incoming) as [Code, number][]).map(
    ([code, value]) => {
      const isFx = FX_CODES.includes(code);
      const prior = isFx ? yesterday[code] : rows.get(code)?.value;

      const direction =
        isFx && prior === undefined
          ? (rows.get(code)?.direction ?? "flat")
          : directionBetween(prior ?? null, value);

      return { code, value, direction, updated_at: now };
    },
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
    brentUsdPerBbl: value("BRENT_CRUDE_USD"),
    directions: {
      usd: direction("USD_NGN"),
      cny: direction("CNY_NGN"),
      gbp: direction("GBP_NGN"),
      eur: direction("EUR_NGN"),
      cad: direction("CAD_NGN"),
      aud: direction("AUD_NGN"),
      parallelUsd: direction("PARALLEL_USD_NGN"),
      gold: direction("XAU_USD"),
      brent: direction("BRENT_CRUDE_USD"),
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
