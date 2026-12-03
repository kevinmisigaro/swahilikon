import type { Metadata } from "next";
import { TicketConfirmStatus } from "@/components/site/TicketConfirmStatus";
import { RedesignPage, SubNav } from "@/components/redesign/ui";

export const metadata: Metadata = { title: "Order Confirmation" };

export default async function TicketConfirmPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;

  return (
    <RedesignPage>
      <SubNav area="account" active="/tickets" />
      <div className="mx-auto max-w-xl px-6 pt-12 pb-20">
        <h1 className="font-comic m-0 mb-8 text-center text-5xl leading-[1.05]">Order status</h1>
        {ref ? (
          <TicketConfirmStatus confirmationRef={ref} />
        ) : (
          <div className="rounded-[18px] border-2 border-ink bg-white p-8 text-center font-semibold">
            Missing order reference.
          </div>
        )}
      </div>
    </RedesignPage>
  );
}
