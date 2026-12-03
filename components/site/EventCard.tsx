import Image from "next/image";
import Link from "next/link";
import { formatEventDate } from "@/lib/utils";
import type { EventRow } from "@/lib/data/events";

export function EventCard({ event }: { event: EventRow }) {
  const upcoming = event.status === "upcoming";
  return (
    <Link
      href={`/events/${event.slug}`}
      className="group flex flex-col overflow-hidden rounded-[22px] border-2 border-ink bg-white text-ink no-underline transition-transform duration-150 hover:-translate-y-1"
    >
      <div className="relative h-48 w-full overflow-hidden border-b-[3px] border-ink bg-ink">
        {event.cover_image ? (
          <Image
            src={event.cover_image}
            alt=""
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(min-width: 768px) 400px, 100vw"
          />
        ) : (
          <div className="skc-dots flex h-full w-full items-center justify-center bg-cream">
            <span className="font-comic text-4xl">SKC</span>
          </div>
        )}
      </div>
      <div className={`border-b-[3px] border-ink px-5 py-4 ${upcoming ? "bg-sun text-ink" : "bg-ink text-cream"}`}>
        <div className="text-xs font-extrabold tracking-[0.1em]">{upcoming ? "UPCOMING" : "PAST EDITION"}</div>
        <h3 className="font-comic m-0 mt-1 text-[28px] leading-[1.05]">{event.title}</h3>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5 text-[15px]">
        <div className="flex justify-between gap-2">
          <span>Date</span>
          <strong>{formatEventDate(event.event_date)}</strong>
        </div>
        <div className="flex justify-between gap-2">
          <span>Where</span>
          <strong className="text-right">{event.venue}</strong>
        </div>
        <p className="m-0 mt-1 line-clamp-2 text-sm leading-normal">{event.description}</p>
        <span className="mt-auto pt-2 font-extrabold">
          {upcoming ? "Schedule and tickets →" : "Relive it →"}
        </span>
      </div>
    </Link>
  );
}
