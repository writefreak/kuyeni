import { HomeClient } from "../../components/home/home-client";
import { getStorefrontAnnouncements } from "../../lib/announcements";
import { getExchangeRates } from "../../lib/exchange-rates";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const rates = await getExchangeRates();
  const announcements = await getStorefrontAnnouncements();

  return (
    <HomeClient
      announcements={announcements}
      rates={{
        usdToNgn: rates.usdToNgn,
        cnyToNgn: rates.cnyToNgn,
      }}
    />
  );
}
