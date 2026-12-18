"use client";

import { Fragment, type ReactNode } from "react";

export interface ExchangeRatesData {
  usdToNgn: number;
  cnyToNgn: number;
}

const COPIES = 4;

function formatRate(rate: number): string {
  return Number.isInteger(rate)
    ? rate.toLocaleString()
    : rate.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

function Rate({ label, value }: { label: string; value: string }) {
  return (
    <span className="inline-flex items-baseline gap-2">
      <span className="text-[15px] font-semibold tabular-nums text-emerald-700">
        {label}
      </span>
      <span className="text-[15px] font-semibold tabular-nums text-emerald-700">
        = ₦{value}
      </span>
    </span>
  );
}

function Payment({ children }: { children: ReactNode }) {
  return (
    <span className="text-[13px] font-semibold text-text-primary">
      {children}
    </span>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <span className="text-[12px] text-text-primary">{children}</span>;
}

function Dot() {
  return (
    <span
      aria-hidden="true"
      className="h-1 w-1 shrink-0 rounded-full bg-text-muted"
    />
  );
}

export function RateTicker({ rates }: { rates: ExchangeRatesData }) {
  const segments: ReactNode[] = [
    <Rate key="usd" label="$1" value={formatRate(rates.usdToNgn)} />,
    <Rate key="cny" label="¥1" value={formatRate(rates.cnyToNgn)} />,
    <Payment key="delivery">
      Pay 30% upfront in Port Harcourt, balance on delivery
    </Payment>,
    <Note key="indicative">Indicative rate, updated daily</Note>,
  ];

  return (
    <div
      role="region"
      aria-label="KUFABI live exchange rates"
      className="group relative w-full overflow-hidden border-b border-border bg-bg-secondary py-3 text-text-primary"
    >
      <div className="flex w-max items-center whitespace-nowrap animate-[kufabi-marquee_48s_linear_infinite] group-hover:[animation-play-state:paused]">
        {Array.from({ length: COPIES }, (_, dup) => (
          <div
            key={dup}
            aria-hidden={dup > 0 ? "true" : undefined}
            className="flex items-center gap-5 pr-5"
          >
            {segments.map((segment, idx) => (
              <Fragment key={`${dup}-${idx}`}>
                {idx > 0 && <Dot />}
                {segment}
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
