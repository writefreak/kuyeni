"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { RefreshCw, DollarSign, CircleDollarSign } from "lucide-react";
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
              Configure the exchange rates used by your platform.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[11px] font-medium text-emerald-800">
              USD <span className="font-semibold">₦{apiUsd}</span>
            </span>

            <span className="h-3.5 w-px bg-border" />

            <span className="text-[11px] font-medium text-amber-800">
              CNY <span className="font-semibold">₦{apiCny}</span>
            </span>
          </div>
        </div>

        {/* USD */}
        <div className="px-4 py-4 sm:px-5 sm:py-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-3 sm:w-44">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
                <DollarSign className="h-4 w-4" />
              </div>

              <div>
                <h4 className="text-xs font-semibold text-text-primary sm:text-sm">
                  US Dollar
                </h4>
                <p className="mt-0.5 text-[10px] text-text-muted sm:text-[11px]">
                  USD / NGN
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-2 sm:max-w-md">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="manualUsdNgn"
                  className="text-[11px] font-medium text-text-secondary"
                >
                  Exchange rate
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

              <div
                className={`flex items-center gap-2 border-b py-2 transition-colors ${
                  usdUseApi
                    ? "border-transparent sm:border-border"
                    : "border-accent"
                }`}
              >
                <span className="text-sm font-semibold text-text-muted">₦</span>

                <input
                  id="manualUsdNgn"
                  type="number"
                  step="0.01"
                  min="1"
                  name="manualUsdNgn"
                  value={usdUseApi ? "" : usdValue}
                  disabled={usdUseApi}
                  onChange={(e) => setUsdValue(e.target.value)}
                  placeholder={`Auto ${apiUsd}`}
                  className="w-full min-w-0 bg-transparent text-sm font-semibold text-text-primary placeholder:text-text-muted focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                />
              </div>

              <p className="text-[10px] text-text-muted sm:text-[11px]">
                {usdUseApi
                  ? `Currently using the API rate of ₦${apiUsd}.`
                  : "Your manual exchange rate will be used."}
              </p>
            </div>
          </div>
        </div>

        <div className="mx-4 border-t border-border sm:mx-5" />

        {/* CNY */}
        <div className="px-4 py-4 sm:px-5 sm:py-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-3 sm:w-44">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-800">
                <CircleDollarSign className="h-4 w-4" />
              </div>

              <div>
                <h4 className="text-xs font-semibold text-text-primary sm:text-sm">
                  Chinese Yuan
                </h4>
                <p className="mt-0.5 text-[10px] text-text-muted sm:text-[11px]">
                  CNY / NGN
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-2 sm:max-w-md">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="manualCnyNgn"
                  className="text-[11px] font-medium text-text-secondary"
                >
                  Exchange rate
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

              <div
                className={`flex items-center gap-2 border-b py-2 transition-colors ${
                  cnyUseApi
                    ? "border-transparent sm:border-border"
                    : "border-accent"
                }`}
              >
                <span className="text-sm font-semibold text-text-muted">₦</span>

                <input
                  id="manualCnyNgn"
                  type="number"
                  step="0.01"
                  min="1"
                  name="manualCnyNgn"
                  value={cnyUseApi ? "" : cnyValue}
                  disabled={cnyUseApi}
                  onChange={(e) => setCnyValue(e.target.value)}
                  placeholder={`Auto ${apiCny}`}
                  className="w-full min-w-0 bg-transparent text-sm font-semibold text-text-primary placeholder:text-text-muted focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                />
              </div>

              <p className="text-[10px] text-text-muted sm:text-[11px]">
                {cnyUseApi
                  ? `Currently using the API rate of ₦${apiCny}.`
                  : "Your manual exchange rate will be used."}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col gap-3 border-t border-border px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:bg-bg-primary sm:px-5">
          <p className="text-[10px] text-text-muted sm:text-[11px]">
            Save to apply your exchange rate preferences.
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
