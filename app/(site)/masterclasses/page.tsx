import type { Metadata } from "next";
import Image from "next/image";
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

export const metadata: Metadata = { title: "Workshops & Meetups" };

const EMAIL = "info@swahilikomikcon.africa";
const WHATSAPP = "255766748888";

const KINDS = [
  {
    name: "Masterclasses",
    copy: "Expert-led sessions on comics, animation, games and the creative business.",
    color: "bg-brick",
  },
  {
    name: "Workshops",
    copy: "Hands-on making: drawing, cosplay crafting, digital art and animation.",
    color: "bg-teal",
  },
  {
    name: "Meetups",
    copy: "Cosplay meetups, watch parties and gaming nights. Mostly free, always friendly.",
    color: "bg-sun",
  },
];

const NEXT = {
  title: "Anime screening: Lupin III, The Castle of Cagliostro",
  copy: "Our last meetup of 2026 is a big-screen anime night. Come in cosplay if you like, bring friends, and celebrate the year with the community.",
  when: "Thursday 10 December 2026",
  time: "18:00 to 22:00",
  where: "Little Theatre, Oysterbay, Dar es Salaam",
  with: "Presented with the Embassy of Japan in Tanzania, JFF Theater and Anime Aura TZ.",
};

export default function MasterclassesPage() {
  const reserveText = `Hi SKC, I'd like to reserve a free seat for the ${NEXT.title} on ${NEXT.when}. Name: `;

  return (
    <RedesignPage>
      <SubNav area="events" active="/masterclasses" />
      <section className="skc-dots border-b-[3px] border-ink">
        <div className={`${container} flex flex-wrap items-center gap-12 py-14`}>
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-4">
            <div className="text-sm font-extrabold tracking-[0.12em]">
              SCHOOL OF CREATIVES, SKC MEETUPS
            </div>
            <h1 className="font-comic m-0 text-[clamp(40px,5vw,68px)] leading-[1.05]">
              Learn and meet up, all year round
            </h1>
            <p className="m-0 max-w-[580px] text-lg leading-relaxed">
              Masterclasses and workshops to build your creative skills, and meetups to find your
              people between conventions.
            </p>
            <div className="flex flex-wrap gap-3">
              <RdButton href="#next-event">See what&apos;s on</RdButton>
              <RdButton
                href={`mailto:${EMAIL}?subject=${encodeURIComponent("Host a session at SKC")}`}
                tone="white"
              >
                Host a session
              </RdButton>
            </div>
          </div>
          <div className="relative min-w-0 flex-[1_1_380px]">
            <Image
              src="/images/hero/skc-hero-crowd.jpg"
              alt="Fans in the audience at an SKC event"
              width={1920}
              height={1200}
              priority
              className="block aspect-[4/3] w-full rounded-[20px] border-4 border-ink object-cover shadow-[8px_8px_0_#15151A]"
            />
          </div>
        </div>
      </section>

      <section className={`${container} flex flex-wrap gap-4 py-12`}>
        {KINDS.map((k) => (
          <div
            key={k.name}
            className="flex-[1_1_280px] overflow-hidden rounded-2xl border-2 border-ink bg-white"
          >
            <div className={`h-3 ${k.color}`} />
            <div className="flex flex-col gap-2 p-5">
              <h2 className="font-comic m-0 text-[28px] leading-none">{k.name}</h2>
              <p className="m-0 text-[15px] leading-normal">{k.copy}</p>
            </div>
          </div>
        ))}
      </section>

      <section aria-labelledby="next-event" className="border-y-[3px] border-ink bg-teal text-white">
        <div className={`${container} flex flex-wrap items-start gap-8 py-14`}>
          <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-3.5">
            <span className="self-start rounded-full border-2 border-ink bg-sun px-3 py-1 text-xs font-extrabold text-ink">
              NEXT EVENT, FREE ENTRY
            </span>
            <h2 id="next-event" className="font-comic m-0 text-[40px] leading-[1.05]">
              {NEXT.title}
            </h2>
            <p className="m-0 text-[17px] leading-relaxed">{NEXT.copy}</p>
            <div className="flex flex-wrap gap-3">
              {[
                ["WHEN", NEXT.when],
                ["TIME", NEXT.time],
                ["WHERE", NEXT.where],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex-[1_1_180px] rounded-[14px] border-2 border-cream px-4 py-3"
                >
                  <div className="text-xs font-extrabold tracking-[0.1em]">{k}</div>
                  <div className="font-bold">{v}</div>
                </div>
              ))}
            </div>
            <span className="text-sm">{NEXT.with}</span>
          </div>
          <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3 rounded-[20px] border-[3px] border-ink bg-white p-6 text-ink shadow-[6px_6px_0_#15151A]">
            <h3 className="m-0 text-[22px] font-extrabold">Reserve your free seat</h3>
            <p className="m-0 text-[15px] leading-normal">
              Entry is free, but seats are limited. Message us your name and how many seats (up to
              2) and we&apos;ll keep them for you. Under 13s come with an adult who stays all
              evening.
            </p>
            <RdButton href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(reserveText)}`}>
              Reserve on WhatsApp
            </RdButton>
            <RdButton
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Seat reservation: ${NEXT.title}`)}`}
              tone="white"
            >
              Reserve by email
            </RdButton>
          </div>
        </div>
      </section>

      <section id="calendar" className={`${container} flex flex-wrap items-start gap-8 py-16`}>
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
          <SectionTitle>Coming up</SectionTitle>
          <div className="rounded-[14px] border-2 border-dashed border-ink p-6 text-center font-semibold">
            Masterclass and workshop dates, hosts and prices are posted here once they&apos;re
            confirmed. Get a free Fan Pass and we&apos;ll keep you posted.
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <h2 className="font-comic m-0 text-[32px] leading-[1.05]">Past meetups</h2>
            <span className="text-[13px] font-extrabold tracking-[0.1em]">FEBRUARY 2026, MEETUP</span>
            <h3 className="m-0 text-xl font-bold">Anime Meetup at the Goethe-Institut</h3>
            <p className="m-0 text-[15px] leading-relaxed">
              A special edition of the Goethe-Institut&apos;s Deutsch Kijiweni, run with Anime Aura.
              Fans came in cosplay and face paint, posed at the anime wall and met the community
              before the 2026 competitions began.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
              <span>
                <strong>Where:</strong> Goethe-Institut, Dar es Salaam
              </span>
              <span>
                <strong>With:</strong> Anime Aura
              </span>
            </div>
          </div>
        </div>

        <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
          <InkCard>
            <h2 className="m-0 text-xl font-bold">Your learning path</h2>
            <p className="m-0 text-[15px] leading-normal">
              Sessions you attend count towards your SKC Quest XP and badges in My SKC.
            </p>
            <RdButton href="/my-skc" className="shadow-none">
              Get a free Fan Pass
            </RdButton>
          </InkCard>
          <Card>
            <h2 className="m-0 text-xl font-bold">Host a workshop or meetup</h2>
            <p className="m-0 text-[15px] leading-normal">
              Creators, studios and fan clubs can run sessions under the SKC banner. We help with
              space, promotion and bookings.
            </p>
            <ArrowLink href={`mailto:${EMAIL}?subject=${encodeURIComponent("Host a session at SKC")}`}>
              Propose a session →
            </ArrowLink>
          </Card>
          <Card>
            <h2 className="m-0 text-xl font-bold">Meetups near you</h2>
            <p className="m-0 text-[15px] leading-normal">
              Dar es Salaam every month. Want one in your city? Tell us in the FanZone.
            </p>
            <ArrowLink href="/fanzone">Go to the FanZone →</ArrowLink>
          </Card>
        </aside>
      </section>
    </RedesignPage>
  );
}
