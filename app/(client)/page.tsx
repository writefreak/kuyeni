import { HomeClient } from "../../components/home/home-client";
import { getExchangeRates } from "../../lib/exchange-rates";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const rates = await getExchangeRates();

  return (
    <HomeClient
      rates={{
        usdToNgn: rates.usdToNgn,
        cnyToNgn: rates.cnyToNgn,
      }}
    />
  );
}
