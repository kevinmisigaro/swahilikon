import type { Metadata } from "next";
import Image from "next/image";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import {
  ArrowLink,
  PageHero,
  RedesignPage,
  SectionTitle,
  SubNav,
  container,
} from "@/components/redesign/ui";
import { formatEventDate } from "@/lib/utils";
import { getPastEvents } from "@/lib/data/events";
import { SKC_AUG_2026_GALLERY } from "@/lib/data/gallery";

export const metadata: Metadata = { title: "Past Events" };

const PRESS = [
  {
    href: "https://www.thecitizen.co.tz/tanzania/news/national/swahili-komikcon-champions-tanzania-s-rising-comics-animation-and-gaming-movement-5543348",
    source: "THE CITIZEN, 31 JULY 2026",
    title: "Swahili KomikCon champions Tanzania's rising comics, animation and gaming movement",
  },
  {
    href: "https://www.thecitizen.co.tz/tanzania/magazines/cosplay-creativity-and-culture-collide-at-swahili-komik-con-meetup-in-dar-es-salaam-5493652",
    source: "THE CITIZEN, 12 JUNE 2026",
    title: "Cosplay, creativity and culture collide at Swahili Komik Con meetup in Dar es Salaam",
  },
  {
    href: "https://www.thecitizen.co.tz/tanzania/magazines/swahili-komik-con-where-geek-culture-finds-its-voice-in-swahili-5105966",
    source: "THE CITIZEN, 4 JULY 2025",
    title: "Swahili Komik Con: Where geek culture finds its voice in Swahili",
  },
];

export default async function PastEventsPage() {
  const pastEvents = await getPastEvents();
  const headline = pastEvents[0];
  const [lead, ...rest] = SKC_AUG_2026_GALLERY;

  return (
    <RedesignPage>
      <SubNav area="events" active="/past-events" />
      <PageHero
        tone="cream"
        dots
        breadcrumb={[{ href: "/events", label: "Events" }, { label: "Previously on SKC" }]}
        title="Previously on SKC…"
        lead="SKC1 started it all in 2025. Relive the cosplay, the crowd and the stage moments from every edition since."
      />

      {headline && (
        <section className={`${container} flex flex-wrap items-start gap-8 py-14`}>
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
            <span className="text-[13px] font-extrabold tracking-[0.1em]">LATEST EDITION</span>
            <h2 className="font-comic m-0 text-5xl leading-[1.05]">{headline.title}</h2>
            <div className="flex flex-wrap gap-3">
              {[
                ["DATE", formatEventDate(headline.event_date)],
                ["WHERE", headline.venue],
              ].map(([k, v]) => (
                <div key={k} className="flex-[1_1_160px] rounded-[14px] border-2 border-ink bg-white px-4 py-3">
                  <div className="text-xs font-extrabold tracking-[0.1em]">{k}</div>
                  <div className="font-bold">{v}</div>
                </div>
              ))}
            </div>
            <p className="m-0 text-[17px] leading-relaxed">{headline.description}</p>
            <div className="flex flex-col gap-1.5 rounded-[14px] border-2 border-dashed border-ink p-4 text-[15px]">
              <strong>Were you there?</strong>
              <span>
                Send your best photos to{" "}
                <a href="mailto:info@swahilikomikcon.africa?subject=Photos" className="font-bold underline">
                  info@swahilikomikcon.africa
                </a>
                . We&apos;ll add them here with your name.
              </span>
            </div>
          </div>
          <figure className="m-0 flex min-w-0 flex-[1_1_420px] flex-col gap-2">
            <Image
              src={lead}
              alt={`${headline.title}: on stage`}
              width={1306}
              height={980}
              className="block aspect-[4/3] w-full rounded-[20px] border-4 border-ink object-cover shadow-[8px_8px_0_#15151A]"
            />
            <figcaption className="text-sm font-bold">{headline.title}, Dar es Salaam</figcaption>
          </figure>
        </section>
      )}

      <section aria-labelledby="gallery-title" className="border-y-[3px] border-ink bg-white">
        <div className={`${container} flex flex-col gap-6 py-14`}>
          <SectionTitle id="gallery-title" action={<ArrowLink href="/events">Be part of the next one →</ArrowLink>}>
            From the SKC archive
          </SectionTitle>
          <GalleryGrid images={rest} altPrefix="Swahili Komik Con, 2 August 2026" />
        </div>
      </section>

      <section aria-labelledby="press-title" className={`${container} flex flex-col gap-6 py-14`}>
        <SectionTitle id="press-title">In the news</SectionTitle>
        <div className="flex flex-wrap gap-4">
          {PRESS.map((p) => (
            <a
              key={p.href}
              href={p.href}
              target="_blank"
              rel="noopener"
              className="flex flex-[1_1_300px] flex-col gap-2 rounded-[18px] border-2 border-ink bg-white p-5 text-ink no-underline transition-transform duration-150 hover:-translate-y-0.5"
            >
              <span className="text-xs font-extrabold tracking-[0.1em] text-brick">{p.source}</span>
              <strong className="text-lg leading-snug">{p.title}</strong>
              <span className="text-sm">By Beatrice Materu</span>
              <span className="mt-auto font-extrabold">Read the article →</span>
            </a>
          ))}
        </div>
      </section>
    </RedesignPage>
  );
}
