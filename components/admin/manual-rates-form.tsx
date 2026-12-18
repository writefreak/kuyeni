"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";
import {
  RateActionResult,
  saveManualRates,
} from "../../app/actions/exchange-rates";
import Toast, { useToast } from "./toast";

interface ManualRatesFormProps {
  initialManualUsd: number | null;
  initialManualCny: number | null;
  apiUsd: number;
  apiCny: number;
  apiUpdatedAt: string | null;
}

const initialState: RateActionResult | null = null;

function SourceToggle({
  label,
  useApi,
  onToggle,
}: {
  label: string;
  useApi: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={useApi}
      aria-label={`Use API rate for ${label}`}
      onClick={onToggle}
      className="inline-flex items-center gap-2 cursor-pointer select-none"
    >
      <span className="text-[11px] font-semibold text-text-secondary">
        {useApi ? "API" : "Manual"}
      </span>
      <span
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border p-0.5 transition-colors ${
          useApi
            ? "border-[#e05a1b] bg-[#e05a1b]"
            : "border-border bg-[#dedbd2]"
        }`}
      >
        <span
          className={`h-3.5 w-3.5 rounded-full border border-black/10 bg-white shadow-xs transition-transform ${
            useApi ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </span>
    </button>
  );
}

export function ManualRatesForm({
  initialManualUsd,
  initialManualCny,
  apiUsd,
  apiCny,
  apiUpdatedAt,
}: ManualRatesFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveManualRates,
    initialState,
  );
  const { toast, showToast, dismissToast } = useToast();
  const lastStateRef = useRef<RateActionResult | null>(null);

  const [usdUseApi, setUsdUseApi] = useState(initialManualUsd === null);
  const [cnyUseApi, setCnyUseApi] = useState(initialManualCny === null);
  const [usdValue, setUsdValue] = useState(
    initialManualUsd !== null ? String(initialManualUsd) : "",
  );
  const [cnyValue, setCnyValue] = useState(
    initialManualCny !== null ? String(initialManualCny) : "",
  );

  const formattedSync = apiUpdatedAt
    ? new Date(apiUpdatedAt).toLocaleString("en-NG")
    : "Not synced yet";

  useEffect(() => {
    if (!state || state === lastStateRef.current) return;
    lastStateRef.current = state;
    showToast(state.ok ? "success" : "error", state.message);
  }, [state, showToast]);

  return (
    <div className="pb-20">
      <form
        action={formAction}
        className="rounded-3xl border border-border bg-surface p-4 text-left sm:rounded-4xl sm:p-6"
      >
        <div className="flex flex-col gap-2 border-b border-border pb-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-display font-semibold text-accent">
              Parallel override
            </span>
            {/* <span className="text-text-muted">Sync: {formattedSync}</span> */}
          </div>

          <div className="flex flex-wrap gap-1.5 text-[11px] font-medium sm:text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-emerald-800">
              USD ₦{apiUsd}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-amber-800">
              CNY ₦{apiCny}
            </span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-5 sm:mt-5 sm:grid-cols-2 md:gap-5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-medium text-text-primary sm:text-sm">
              <label
                htmlFor="manualUsdNgn"
                className="inline-flex items-center gap-1.5"
              >
                <span>USD rate</span>
              </label>
              <SourceToggle
                label="USD"
                useApi={usdUseApi}
                onToggle={() => {
                  setUsdUseApi((prev) => {
                    const next = !prev;
                    if (next) setUsdValue("");
                    return next;
                  });
                }}
              />
            </div>
            <input
              id="manualUsdNgn"
              type="number"
              step="0.01"
              min="1"
              name="manualUsdNgn"
              value={usdUseApi ? "" : usdValue}
              disabled={usdUseApi}
              onChange={(e) => setUsdValue(e.target.value)}
              placeholder={`Auto ₦${apiUsd}`}
              className="w-full rounded-xl border border-border bg-bg-primary px-3 py-2 text-xs font-medium text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 sm:rounded-2xl sm:px-3.5 sm:py-2.5 sm:text-sm"
            />
            <span className="block text-[11px] text-text-muted sm:text-xs">
              {usdUseApi
                ? `Using API rate (₦${apiUsd}).`
                : "Manual override active."}
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-medium text-text-primary sm:text-sm">
              <label
                htmlFor="manualCnyNgn"
                className="inline-flex items-center gap-1.5"
              >
                <span>CNY rate</span>
              </label>
              <SourceToggle
                label="CNY"
                useApi={cnyUseApi}
                onToggle={() => {
                  setCnyUseApi((prev) => {
                    const next = !prev;
                    if (next) setCnyValue("");
                    return next;
                  });
                }}
              />
            </div>
            <input
              id="manualCnyNgn"
              type="number"
              step="0.01"
              min="1"
              name="manualCnyNgn"
              value={cnyUseApi ? "" : cnyValue}
              disabled={cnyUseApi}
              onChange={(e) => setCnyValue(e.target.value)}
              placeholder={`Auto ₦${apiCny}`}
              className="w-full rounded-xl border border-border bg-bg-primary px-3 py-2 text-xs font-medium text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 sm:rounded-2xl sm:px-3.5 sm:py-2.5 sm:text-sm"
            />
            <span className="block text-[11px] text-text-muted sm:text-xs">
              {cnyUseApi
                ? `Using API rate (₦${apiCny}).`
                : "Manual override active."}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-end pt-4 sm:mt-5">
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex w-auto items-center justify-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-hover cursor-pointer disabled:opacity-60 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${isPending ? "animate-spin" : ""}`}
            />
            <span>{isPending ? "Saving..." : "Save overrides"}</span>
          </button>
        </div>
      </form>

      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
