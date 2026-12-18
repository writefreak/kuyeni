import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import AdminShell from "../../../../components/admin/AdminShell";
import PageHeader from "../../../../components/admin/PageHeader";
import { getExchangeRates } from "../../../../lib/exchange-rates";
import { ManualRatesForm } from "../../../../components/admin/manual-rates-form";

export const dynamic = "force-dynamic";

export default async function AdminRatesPage() {
  const { userId } = await auth();
  if (!userId) {
    redirect("/sign-in");
  }

  const rates = await getExchangeRates();

  return (
    <AdminShell>
      <PageHeader
        title="Exchange Rate Controls"
        description="Set exchange rates manually or using the built in API"
      />

      <ManualRatesForm
        initialManualUsd={rates.manualUsdToNgn}
        initialManualCny={rates.manualCnyToNgn}
        apiUsd={rates.apiUsdToNgn}
        apiCny={rates.apiCnyToNgn}
        apiUpdatedAt={rates.apiUpdatedAt}
      />
    </AdminShell>
  );
}
