"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { RefreshCw, DollarSign } from "lucide-react";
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

export function ManualRatesForm({
  initialManualUsd,
  apiUsd,
}: ManualRatesFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveManualRates,
    initialState,
  );

  const { toast, showToast, dismissToast } = useToast();
  const lastStateRef = useRef<RateActionResult | null>(null);

  const [parallelValue, setParallelValue] = useState(
    initialManualUsd !== null ? String(initialManualUsd) : "",
  );

  useEffect(() => {
    if (!state || state === lastStateRef.current) return;

    lastStateRef.current = state;
    showToast(state.ok ? "success" : "error", state.message);
  }, [state, showToast]);

  return (
    <div className="w-full">
      <form
        action={formAction}
        className="overflow-hidden rounded-2xl border border-border bg-surface text-left sm:rounded-3xl"
      >
        {/* Header */}
        <div className="flex flex-col gap-3 border-b border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4">
          <div>
            <h3 className="text-sm font-semibold text-text-primary sm:text-base">
              Parallel override
            </h3>
            <p className="mt-1 text-[11px] text-text-muted sm:text-xs">
              Set the street rate for USD. Official rates update automatically.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[11px] font-medium text-emerald-800">
              Official USD <span className="font-semibold">₦{apiUsd}</span>
            </span>
          </div>
        </div>

        {/* Parallel USD */}
        <div className="px-4 py-4 sm:px-5 sm:py-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-3 sm:w-44">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
                <DollarSign className="h-4 w-4" />
              </div>

              <div>
                <h4 className="text-xs font-semibold text-text-primary sm:text-sm">
                  Parallel USD
                </h4>
                <p className="mt-0.5 text-[10px] text-text-muted sm:text-[11px]">
                  USD / NGN
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-2 sm:max-w-md">
              <label
                htmlFor="manualUsdNgn"
                className="text-[11px] font-medium text-text-secondary"
              >
                Street rate
              </label>

              <div className="flex items-center gap-2 border-b border-accent py-2">
                <span className="text-sm font-semibold text-text-muted">₦</span>

                <input
                  id="manualUsdNgn"
                  type="number"
                  step="0.01"
                  min="1"
                  name="manualUsdNgn"
                  required
                  value={parallelValue}
                  onChange={(e) => setParallelValue(e.target.value)}
                  placeholder="Enter street rate"
                  className="w-full min-w-0 bg-transparent text-sm font-semibold text-text-primary placeholder:text-text-muted focus:outline-none"
                />
              </div>

              <p className="text-[10px] text-text-muted sm:text-[11px]">
                Manual only. The arrow compares this rate to the previous one.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col gap-3 border-t border-border px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:bg-bg-primary sm:px-5">
          <p className="text-[10px] text-text-muted sm:text-[11px]">
            Save to apply your street rate.
          </p>

          <button
            type="submit"
            disabled={isPending}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover cursor-pointer disabled:opacity-60 sm:w-auto sm:text-sm"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isPending ? "animate-spin" : ""}`}
            />
            <span>{isPending ? "Saving..." : "Save overrides"}</span>
          </button>
        </div>
      </form>

      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
