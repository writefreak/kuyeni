"use client";

import { Fragment } from "react";

export type RateDirection = "up" | "down" | "flat";

export interface ExchangeRatesData {
  usdToNgn: number;
  gbpToNgn?: number;
  eurToNgn?: number;
  cnyToNgn: number;
  cadToNgn?: number;
  audToNgn?: number;
  parallelUsdToNgn?: number;
  goldUsdPerOz?: number;
  directions?: {
    usd?: RateDirection;
    gbp?: RateDirection;
    eur?: RateDirection;
    cny?: RateDirection;
    cad?: RateDirection;
    aud?: RateDirection;
    parallelUsd?: RateDirection;
    gold?: RateDirection;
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
    };

const COPIES = 4;

function formatNumber(value: number): string {
  return Number.isInteger(value)
    ? value.toLocaleString()
    : value.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

function TrendArrow({ direction }: { direction?: RateDirection }) {
  if (direction === "up") {
    return (
      <span
        aria-label="increased"
        className="inline-block text-[11px] leading-none text-emerald-400"
      >
        ▲
      </span>
    );
  }
  if (direction === "down") {
    return (
      <span
        aria-label="decreased"
        className="inline-block text-[11px] leading-none text-rose-400"
      >
        ▼
      </span>
    );
  }
  return null;
}

function Separator() {
  return (
    <span
      aria-hidden="true"
      className="text-amber-400/70 text-[13px] leading-none select-none"
    >
      |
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
}: {
  pair: string;
  pairClassName?: string;
  value?: number;
  prefix?: string;
  suffix?: string;
  direction?: RateDirection;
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
      <TrendArrow direction={direction} />
    </span>
  );
}

function renderItem(item: TickerItem) {
  if (item.type === "label") {
    return (
      <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#d4af37]">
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
    />
  );
}

export function RateTicker({ rates }: { rates: ExchangeRatesData }) {
  const items: TickerItem[] = [
    { type: "label", key: "official", text: "FOREX OFFICIAL Price:" },
    {
      type: "rate",
      key: "usd",
      pair: "USD/NGN",
      value: rates.usdToNgn,
      direction: rates.directions?.usd,
    },
    {
      type: "rate",
      key: "gbp",
      pair: "GBP/NGN",
      value: rates.gbpToNgn,
      direction: rates.directions?.gbp,
    },
    {
      type: "rate",
      key: "eur",
      pair: "EUR/NGN",
      value: rates.eurToNgn,
      direction: rates.directions?.eur,
    },
    {
      type: "rate",
      key: "cny",
      pair: "CNY/NGN",
      value: rates.cnyToNgn,
      direction: rates.directions?.cny,
    },
    {
      type: "rate",
      key: "cad",
      pair: "CAD/NGN",
      value: rates.cadToNgn,
      direction: rates.directions?.cad,
    },
    {
      type: "rate",
      key: "aud",
      pair: "AUD/NGN",
      value: rates.audToNgn,
      direction: rates.directions?.aud,
    },
    { type: "label", key: "parallel", text: "Parallel" },
    {
      type: "rate",
      key: "parallel-usd",
      pair: "USD/NGN",
      value: rates.parallelUsdToNgn,
      direction: rates.directions?.parallelUsd,
    },
    {
      type: "rate",
      key: "gold",
      pair: "Gold",
      pairClassName: "text-[#d4af37]",
      value: rates.goldUsdPerOz,
      prefix: "$",
      suffix: "/oz",
      direction: rates.directions?.gold,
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
      className="group relative flex w-full items-center overflow-hidden border-b border-orange-950/60 bg-gradient-to-r from-[#5a2208] via-[#7c320c] to-[#4a1c06] text-white font-mono"
    >
      <div className="relative z-10 flex shrink-0 items-center gap-1.5 self-stretch border-r border-orange-950/60 bg-red-600 px-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-white select-none">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-white" />
        <span>LIVE</span>
      </div>

      <div className="relative min-w-0 flex-1 overflow-hidden py-1.5">
        <div className="flex w-max items-center whitespace-nowrap animate-[kufabi-marquee_120s_linear_infinite] group-hover:[animation-play-state:paused] group-active:[animation-play-state:paused]">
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
