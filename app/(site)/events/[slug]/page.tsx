import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLink,
  Card,
  InkCard,
  RdButton,
  RedesignPage,
  SectionTitle,
  SubNav,
  container,
} from "@/components/redesign/ui";
import { formatEventDate, formatMoney } from "@/lib/utils";
import { getEventBySlug } from "@/lib/data/events";

type ScheduleItem = { time?: string; title?: string; stage?: string; kind?: string; description?: string };

function readSchedule(raw: unknown): ScheduleItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (x): x is ScheduleItem => typeof x === "object" && x !== null && typeof (x as ScheduleItem).title === "string",
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  return { title: event?.title ?? "Event" };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const upcoming = event.status === "upcoming";
  const schedule = readSchedule(event.schedule);
  const shareText = `${event.title}, ${formatEventDate(event.event_date)}, ${event.venue}. https://swahilikomikcon.africa/events/${event.slug}`;

  return (
    <RedesignPage>
      <SubNav area="events" active="/events" />
      <section className="border-b-[3px] border-ink bg-ink text-white">
        <div className={`${container} flex flex-wrap items-center gap-10 py-12`}>
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-4">
            <nav aria-label="Breadcrumb" className="text-sm font-semibold">
              <Link href="/" className="text-white underline">Home</Link> /{" "}
              <Link href="/events" className="text-white underline">Events</Link> / {event.title}
            </nav>
            <span className="self-start rounded-full border-2 border-cream px-3 py-1 text-xs font-extrabold tracking-[0.1em]">
              {upcoming ? "UPCOMING" : "PAST EDITION"}
            </span>
            <h1 className="font-comic m-0 text-[clamp(40px,5vw,64px)] leading-[1.05]">{event.title}</h1>
            <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-[17px] font-semibold">
              <span>{formatEventDate(event.event_date)}</span>
              <span>{event.venue}</span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-3">
              {upcoming ? (
                <RdButton href="/tickets">
                  Tickets {formatMoney(event.price_cents, event.currency)}
                </RdButton>
              ) : (
                <RdButton href="/past-events">See the photos</RdButton>
              )}
              <RdButton
                href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                tone="white"
              >
                Share on WhatsApp
              </RdButton>
            </div>
          </div>
          {event.cover_image && (
            <div className="relative min-w-0 flex-[1_1_380px]">
              <Image
                src={event.cover_image}
                alt=""
                width={1200}
                height={800}
                priority
                className="block aspect-[4/3] w-full rounded-[20px] border-4 border-cream object-cover"
              />
            </div>
          )}
        </div>
      </section>

      <div className={`${container} flex flex-wrap items-start gap-8 pt-12 pb-20`}>
        <main id="schedule" className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
          <p className="m-0 text-lg leading-relaxed">{event.description}</p>
          <SectionTitle>Schedule</SectionTitle>
          {schedule.length > 0 ? (
            <div className="flex flex-col gap-3">
              {schedule.map((x, i) => (
                <article
                  key={`${x.time}-${i}`}
                  className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-[14px] border-2 border-ink bg-white px-[18px] py-4"
                >
                  {x.time && <div className="min-w-[70px] text-[22px] font-extrabold">{x.time}</div>}
                  <div className="flex flex-[1_1_260px] flex-col gap-1.5">
                    {(x.stage || x.kind) && (
                      <div className="flex flex-wrap items-center gap-2">
                        {x.stage && (
                          <span className="rounded-full border-2 border-ink bg-sun px-2.5 py-0.5 text-xs font-extrabold">
                            {x.stage}
                          </span>
                        )}
                        {x.kind && <span className="text-[13px] font-semibold">{x.kind}</span>}
                      </div>
                    )}
                    <h3 className="m-0 text-lg font-bold">{x.title}</h3>
                    {x.description && <p className="m-0 text-sm">{x.description}</p>}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-[14px] border-2 border-dashed border-ink p-6 text-center font-semibold">
              {upcoming
                ? "The full programme is published here closer to the day."
                : "This edition's programme isn't online."}
            </div>
          )}
        </main>

        <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-5">
          {upcoming ? (
            <InkCard>
              <h2 className="m-0 text-xl font-bold">Your ticket</h2>
              <div className="font-comic text-[40px] leading-none text-sun">
                {formatMoney(event.price_cents, event.currency)}
              </div>
              <p className="m-0 text-[15px] leading-normal">
                One-day entry. Got a code from an SKC influencer? Add it at checkout for 10% off.
                Your Fan Pass stores your ticket in My SKC.
              </p>
              <RdButton href="/tickets" className="shadow-none">
                Buy tickets
              </RdButton>
            </InkCard>
          ) : (
            <InkCard>
              <h2 className="m-0 text-xl font-bold">Were you there?</h2>
              <p className="m-0 text-[15px] leading-normal">
                Send your best photos to info@swahilikomikcon.africa and we&apos;ll add them to the
                gallery with your name.
              </p>
              <RdButton href="/past-events" className="shadow-none">
                Photo gallery
              </RdButton>
            </InkCard>
          )}
          <Card className="overflow-hidden p-0">
            <div className="flex h-[150px] flex-col items-center justify-center gap-1.5 border-b-[3px] border-ink bg-[#E8E1D3] font-extrabold">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="#B8261C" stroke="#15151A" strokeWidth="1.6" aria-hidden="true">
                <path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
                <circle cx="12" cy="10" r="2.5" fill="#FFF7E8" />
              </svg>
              {event.venue}
            </div>
            <div className="flex flex-col gap-2 p-5">
              <h2 className="m-0 text-xl font-bold">Getting there</h2>
              <p className="m-0 text-[15px] leading-normal">
                We post the exact address and directions here, and tell Fan Pass holders in My SKC.
              </p>
              <ArrowLink href="/my-skc">Get a free Fan Pass to be notified →</ArrowLink>
              <ArrowLink href="/quest">Play SKC Quest on the day →</ArrowLink>
            </div>
          </Card>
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
        </aside>
      </div>
    </RedesignPage>
  );
}
