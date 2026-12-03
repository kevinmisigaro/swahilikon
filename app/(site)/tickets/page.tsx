import type { Metadata } from "next";
import Link from "next/link";
import { TicketForm } from "@/components/site/TicketForm";
import {
  ArrowLink,
  RdButton,
  RedesignPage,
  SubNav,
  SunBand,
  container,
} from "@/components/redesign/ui";
import { formatEventDate, formatMoney } from "@/lib/utils";
import { getUpcomingEvent } from "@/lib/data/events";

export const metadata: Metadata = { title: "Get Tickets" };

const RULES = [
  {
    title: "Your name, your ticket",
    copy: "Tickets are in the buyer's name and can't be transferred or resold. We may ask for ID at the gate.",
  },
  {
    title: "Influencer codes",
    copy: "Got a code from an SKC influencer? Add it at checkout for 10% off your ticket. One code per order.",
  },
  {
    title: "Paying",
    copy: "Pay with mobile money or card. You'll get a prompt on your phone: enter your PIN to approve. SKC never asks for your PIN.",
  },
  {
    title: "Refunds",
    copy: "Tickets are non-refundable unless SKC cancels, postpones or significantly changes the event, or you were charged by mistake. If SKC cancels, you get your money back in full.",
  },
];

export default async function TicketsPage() {
  const event = await getUpcomingEvent();
  const price = formatMoney(event.price_cents, event.currency);

  return (
    <RedesignPage>
      <SubNav area="account" active="/tickets" />
      <section className={`${container} flex flex-col gap-3.5 pt-12 pb-6`}>
        <h1 className="font-comic m-0 text-[clamp(40px,5vw,64px)] leading-[1.05]">Tickets</h1>
        <p className="m-0 max-w-[780px] text-lg leading-relaxed">
          {price} gets you into {event.title} at {event.venue}. Buy online, pay by mobile money or
          card, and your confirmation lands in your inbox straight away.
        </p>
      </section>

      <section className={`${container} flex flex-wrap items-start gap-8 pb-20`}>
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-8">
          <Link
            href={`/events/${event.slug}`}
            className="flex flex-wrap items-center justify-between gap-4 rounded-[18px] border-[3px] border-ink bg-ink p-6 text-cream no-underline"
          >
            <div className="flex flex-col gap-1">
              <span className="text-xs font-extrabold tracking-[0.1em] text-sun">ON SALE NOW</span>
              <span className="font-comic text-[34px] leading-[1.05]">{event.title}</span>
              <span className="text-[15px] font-semibold">
                {formatEventDate(event.event_date)}, {event.venue}
              </span>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="text-[13px] font-bold">One-day ticket</span>
              <span className="font-comic text-[40px] leading-none text-sun">{price}</span>
            </div>
          </Link>

          <div className="flex flex-col gap-4">
            <h2 id="rules" className="font-comic m-0 text-[32px] leading-[1.05]">
              Ticket rules
            </h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3.5">
              {RULES.map((r) => (
                <div
                  key={r.title}
                  className="flex flex-col gap-1.5 rounded-2xl border-2 border-ink bg-white p-[18px] text-[15px] leading-normal"
                >
                  <strong className="text-base">{r.title}</strong>
                  <span>{r.copy}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="font-comic m-0 text-[32px] leading-[1.05]">Competing in 2027?</h2>
            <p className="m-0 text-[15px] leading-relaxed">
              Championship entries for cosplay, comics and gaming have their own fees and include
              event tickets.
            </p>
            <ArrowLink href="/competitions">See the championships →</ArrowLink>
          </div>
        </div>

        <aside
          aria-label="Your order"
          className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5 rounded-[22px] border-[3px] border-ink bg-white p-6 shadow-[6px_6px_0_#15151A] lg:sticky lg:top-28"
        >
          <h2 className="m-0 text-2xl font-extrabold">Your order</h2>
          <div className="rounded-xl border-2 border-ink bg-cream px-4 py-3 font-bold">
            {event.title} · {price}
          </div>
          {/* The form brings its own card frame; strip it so it sits inside this panel. */}
          <div className="[&>form]:rounded-none [&>form]:border-0 [&>form]:p-0 [&>form]:shadow-none">
            <TicketForm />
          </div>
          <p className="m-0 text-xs leading-normal">
            Sold by Tai Plus Co. Limited, organiser of Swahili Komik Con. Tickets are
            non-transferable.
          </p>
        </aside>
      </section>

      <SunBand
        title="Your SKC Fan Pass is free forever"
        copy="It's your membership: Quests, XP, badges and a home for your tickets. It isn't an event ticket, so you still need a ticket to get in."
        action={
          <RdButton href="/my-skc" tone="ink" className="text-[17px]">
            Claim your Fan Pass
          </RdButton>
        }
      />
    </RedesignPage>
  );
}
