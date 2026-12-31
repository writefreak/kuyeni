"use client";

import { Fragment } from "react";

export type RateDirection = "up" | "down" | "flat";
type ArrowKind = "fx" | "commodity";

export interface ExchangeRatesData {
  usdToNgn: number;
  gbpToNgn?: number;
  eurToNgn?: number;
  cnyToNgn: number;
  cadToNgn?: number;
  audToNgn?: number;
  parallelUsdToNgn?: number;
  goldUsdPerOz?: number;
  brentUsdPerBbl?: number;
  directions?: {
    usd?: RateDirection;
    gbp?: RateDirection;
    eur?: RateDirection;
    cny?: RateDirection;
    cad?: RateDirection;
    aud?: RateDirection;
    parallelUsd?: RateDirection;
    gold?: RateDirection;
    brent?: RateDirection;
  };
}

type TickerItem =
  | { type: "label"; key: string; text: string }
  | {
      type: "rate";
      key: string;
      pair: string;
      pairClassName?: string;
      value?: number;
      prefix?: string;
      suffix?: string;
      direction?: RateDirection;
      kind: ArrowKind;
    };

const COPIES = 4;
const GOLD_TEXT = "text-[#C49A00]";

function formatNumber(value: number): string {
  return Math.round(value).toLocaleString("en-US");
}

function TrendArrow({
  direction,
  kind,
}: {
  direction?: RateDirection;
  kind: ArrowKind;
}) {
  if (!direction || direction === "flat") return null;

  const rising = direction === "up";
  const isGood = kind === "commodity" ? rising : !rising;

  return (
    <span
      aria-label={rising ? "increased" : "decreased"}
      className={`inline-block text-[13px] leading-none ${
        isGood ? "text-emerald-600" : "text-rose-600"
      }`}
    >
      {rising ? "▲" : "▼"}
    </span>
  );
}

function Separator() {
  return (
    <span
      aria-hidden="true"
      className="text-[#C49A00] text-[11px] leading-none select-none"
    >
      ◆
    </span>
  );
}

function RateEntry({
  pair,
  pairClassName = "text-white",
  value,
  prefix = "₦",
  suffix = "",
  direction,
  kind,
}: {
  pair: string;
  pairClassName?: string;
  value?: number;
  prefix?: string;
  suffix?: string;
  direction?: RateDirection;
  kind: ArrowKind;
}) {
  if (typeof value !== "number" || Number.isNaN(value)) return null;

  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium tracking-tight tabular-nums text-white">
      <span
        className={`font-semibold uppercase tracking-wide ${pairClassName}`}
      >
        {pair}
      </span>
      <span className="font-semibold text-white">
        {prefix}
        {formatNumber(value)}
        {suffix}
      </span>
      <TrendArrow direction={direction} kind={kind} />
    </span>
  );
}

function renderItem(item: TickerItem) {
  if (item.type === "label") {
    return (
      <span
        className={`text-[11px] font-bold uppercase tracking-[0.1em] ${GOLD_TEXT}`}
      >
        {item.text}
      </span>
    );
  }

  return (
    <RateEntry
      pair={item.pair}
      pairClassName={item.pairClassName}
      value={item.value}
      prefix={item.prefix}
      suffix={item.suffix}
      direction={item.direction}
      kind={item.kind}
    />
  );
}

export function RateTicker({ rates }: { rates: ExchangeRatesData }) {
  const items: TickerItem[] = [
    { type: "label", key: "official", text: "FOREX OFFICIAL PRICE" },
    {
      type: "rate",
      key: "usd",
      pair: "USD/NGN",
      value: rates.usdToNgn,
      direction: rates.directions?.usd,
      kind: "fx",
    },
    {
      type: "rate",
      key: "gbp",
      pair: "GBP/NGN",
      value: rates.gbpToNgn,
      direction: rates.directions?.gbp,
      kind: "fx",
    },
    {
      type: "rate",
      key: "eur",
      pair: "EUR/NGN",
      value: rates.eurToNgn,
      direction: rates.directions?.eur,
      kind: "fx",
    },
    {
      type: "rate",
      key: "cny",
      pair: "CNY/NGN",
      value: rates.cnyToNgn,
      direction: rates.directions?.cny,
      kind: "fx",
    },
    {
      type: "rate",
      key: "cad",
      pair: "CAD/NGN",
      value: rates.cadToNgn,
      direction: rates.directions?.cad,
      kind: "fx",
    },
    {
      type: "rate",
      key: "aud",
      pair: "AUD/NGN",
      value: rates.audToNgn,
      direction: rates.directions?.aud,
      kind: "fx",
    },
    { type: "label", key: "parallel", text: "PARALLEL" },
    {
      type: "rate",
      key: "parallel-usd",
      pair: "USD/NGN",
      value: rates.parallelUsdToNgn,
      direction: rates.directions?.parallelUsd,
      kind: "fx",
    },
    {
      type: "rate",
      key: "gold",
      pair: "GOLD",
      pairClassName: GOLD_TEXT,
      value: rates.goldUsdPerOz,
      prefix: "$",
      suffix: "/oz",
      direction: rates.directions?.gold,
      kind: "commodity",
    },
    {
      type: "rate",
      key: "brent",
      pair: "BRENT CRUDE",
      pairClassName: GOLD_TEXT,
      value: rates.brentUsdPerBbl,
      prefix: "$",
      suffix: "/bbl",
      direction: rates.directions?.brent,
      kind: "commodity",
    },
  ];

  const visibleItems = items.filter(
    (item) => item.type === "label" || typeof item.value === "number",
  );

  const needsSeparator = (idx: number) =>
    idx > 0 && visibleItems[idx - 1].type !== "label";

  return (
    <div
      role="region"
      aria-label="Live exchange rates"
      className="group relative flex w-full items-center overflow-hidden border-b border-gray-800 bg-black text-white font-mono"
    >
      <div className="relative z-10 flex shrink-0 items-center gap-1.5 self-stretch border-r border-gray-800 bg-black px-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white select-none">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-red-600"
        />
        <span>LIVE</span>
      </div>

      <div className="relative min-w-0 flex-1 overflow-hidden py-1 pl-3">
        <div className="flex w-max items-center whitespace-nowrap animate-[kufabi-marquee_260s_linear_infinite] group-hover:[animation-play-state:paused] group-active:[animation-play-state:paused]">
          {Array.from({ length: COPIES }, (_, dup) => (
            <div
              key={dup}
              aria-hidden={dup > 0 ? "true" : undefined}
              className="flex items-center gap-4 pr-4"
            >
              {visibleItems.map((item, idx) => (
                <Fragment key={`${dup}-${item.key}`}>
                  {needsSeparator(idx) && <Separator />}
                  {renderItem(item)}
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
