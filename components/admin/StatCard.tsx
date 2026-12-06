import React from "react";

interface StatCardProps {
  label: string;
  value: string;
  supportingText: string;
  /** Optional props to support the badge and top-right icon seen in the design */
  icon?: React.ReactNode;
  trend?: {
    percentage: string;
    /** 'up' shows ↗, 'down' shows ↙ */
    direction?: "up" | "down";
    /** 'positive' renders emerald/mint green, 'negative' renders soft red/coral */
    sentiment?: "positive" | "negative";
  };
}

export default function StatCard({
  label,
  value,
  supportingText,
  icon,
  trend,
}: StatCardProps) {
  const isNegative = trend?.sentiment === "negative";

  return (
    <div className="rounded-3xl bg-linear-to-bl from-accent/8 via-transparent to-accent/5 border border-border p-4 flex flex-col justify-between gap-4">
      <div className="flex justify-end">
        {icon && (
          <div className="h-11 w-11 shrink-0 rounded-full border border-accent-hover bg-accent/10 flex items-center justify-center text-accent">
            {icon}
          </div>
        )}
      </div>
      {/* Top section: Label + Value on the left, circular icon button on the right */}

      <div className="flex items-start justify-between gap-">
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-neutral-500">{label}</span>
          <span className="text-2xl md:text-[26px] font-bold tracking-tight text-neutral-900 font-heading leading-tight">
            {value}
          </span>
        </div>
      </div>
    </div>
  );
}
