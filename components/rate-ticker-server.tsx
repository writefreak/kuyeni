import { getExchangeRates } from "../lib/exchange-rates";
import { RateTicker } from "./rate-ticker";

export async function RateTickerServer() {
  const rates = await getExchangeRates();
  return (
    <RateTicker
      rates={{
        usdToNgn: rates.usdToNgn,
        cnyToNgn: rates.cnyToNgn,
      }}
    />
  );
}
