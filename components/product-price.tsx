import {
  formatProductConversion,
  getExchangeRates,
} from "../lib/exchange-rates";

export async function ProductPrice({ priceNgn }: { priceNgn: number }) {
  const rates = await getExchangeRates();

  return (
    <div className="space-y-0.5">
      <p className="text-lg font-semibold text-slate-900">
        ₦{priceNgn.toLocaleString()}
      </p>
      <p className="text-xs text-slate-500">
        {formatProductConversion(priceNgn, rates)}
      </p>
    </div>
  );
}
