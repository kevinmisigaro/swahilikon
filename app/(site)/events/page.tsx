import type { Metadata } from "next";
import { EventCard } from "@/components/site/EventCard";
import {
  ArrowLink,
  Card,
  InkCard,
  PageHero,
  RdButton,
  RedesignPage,
  SectionTitle,
  SubNav,
  container,
} from "@/components/redesign/ui";
import { getAllPublishedEvents } from "@/lib/data/events";
import { formatMoney } from "@/lib/utils";

export const metadata: Metadata = { title: "Events" };

export default async function EventsPage() {
  const events = await getAllPublishedEvents();
  const upcoming = events.filter((e) => e.status === "upcoming");
  const past = events.filter((e) => e.status === "past").reverse();
  const next = upcoming[0];

  return (
    <RedesignPage>
      <SubNav area="events" active="/events" />
      <PageHero
        tone="ink"
        breadcrumb={[{ href: "/", label: "Home" }, { label: "Events" }]}
        title="Events and schedule"
        lead="Every SKC gathering in one place: dates, venues, the programme and tickets as soon as they go live."
      >
        <div className="mt-1.5 flex flex-wrap gap-3">
          <RdButton href="/tickets">
            {next ? `Tickets from ${formatMoney(next.price_cents, next.currency)}` : "Tickets"}
          </RdButton>
          <RdButton href="/past-events" tone="ghost">
            Past editions
          </RdButton>
        </div>
      </PageHero>

      <div className={`${container} flex flex-wrap items-start gap-8 pt-12 pb-20`}>
        <main className="flex min-w-0 flex-[999_1_560px] flex-col gap-10">
          <section className="flex flex-col gap-5">
            <SectionTitle>Coming up</SectionTitle>
            {upcoming.length > 0 ? (
              <div className="grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-5">
                {upcoming.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <div className="rounded-[14px] border-2 border-dashed border-ink p-6 text-center font-semibold">
                The next SKC gathering shows up here as soon as it&apos;s confirmed.
              </div>
            )}
          </section>

          {past.length > 0 && (
            <section className="flex flex-col gap-5">
              <SectionTitle action={<ArrowLink href="/past-events">Photo galleries →</ArrowLink>}>
                Previously on SKC
              </SectionTitle>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-5">
                {past.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </section>
          )}
        </main>

        <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-5">
          <InkCard>
            <h2 className="m-0 text-xl font-bold">Your ticket</h2>
            <p className="m-0 text-[15px] leading-normal">
              {next
                ? `One-day entry to ${next.title} is ${formatMoney(next.price_cents, next.currency)}. Got a code from an SKC influencer? Add it at checkout for 10% off.`
                : "Tickets go on sale here as soon as the next event is confirmed."}{" "}
              Your Fan Pass keeps your tickets in My SKC.
            </p>
            <RdButton href="/tickets" className="shadow-none">
              Get tickets
            </RdButton>
          </InkCard>
          <Card className="p-5">
            <h2 className="m-0 text-xl font-bold">Good to know</h2>
            <p className="m-0 text-[15px] leading-normal">
              <strong>Cosplay:</strong> props allowed, no real blades.
              <br />
              <strong>Payments:</strong> mobile money or card.
              <br />
              <strong>Tickets:</strong> in your name and not transferable.
            </p>
          </Card>
          <Card className="p-5">
            <h2 className="m-0 text-xl font-bold">Never miss an event</h2>
            <p className="m-0 text-[15px] leading-normal">
              Get a free Fan Pass and we&apos;ll keep your tickets, Quest progress and badges in
              one place.
            </p>
            <ArrowLink href="/my-skc">Get a free Fan Pass →</ArrowLink>
            <ArrowLink href="/masterclasses">Workshops and meetups between cons →</ArrowLink>
          </Card>
        </aside>
      </div>
    </RedesignPage>
  );
}
