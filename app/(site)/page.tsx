import Image from "next/image";
import Link from "next/link";
import { HomeCountdown } from "@/components/site/HomeCountdown";
import { PartnerSection } from "@/components/site/PartnerSection";

// Next convention shown in the hero pill and countdown.
const NEXT_EVENT = {
  label: "SKC5 Qualifiers, Sat 17 April 2027, Dar es Salaam",
  startIso: "2027-04-17T09:00:00+03:00",
};

const SEASON = [
  { date: "17 Apr", title: "SKC5 Qualifiers", href: "/events" },
  { date: "Sat 31 Jul", title: "SKC6 Championship, day and night", href: "/events" },
  { date: "Sept", title: "Road to Comic Con Africa", href: "/competitions" },
  { date: "4 Dec", title: "SKC7 Reloaded", href: "/events" },
];

const WHATS_ON = [
  { title: "Main Stage", copy: "Cosplay, entertainment and awards.", color: "bg-brick" },
  { title: "Gaming Zone", copy: "EA SPORTS FC championship and free play.", color: "bg-cobalt" },
  {
    title: "Animation Panel Discussion",
    copy: "Tanzanian animators on the craft and the industry.",
    color: "bg-teal",
  },
  {
    title: "Comic Panel Discussion",
    copy: "Comic creators on stories, publishing and getting paid.",
    color: "bg-teal",
  },
  { title: "Artist Alley", copy: "Artists, comics, collectibles and merch.", color: "bg-sun" },
  {
    title: "Family Fan Zone",
    copy: "Kid's Lab, children's cosplay and family fun.",
    color: "bg-leaf",
  },
];

const FEATURES = [
  {
    href: "/competitions",
    eyebrow: "NATIONAL CHAMPIONSHIPS",
    title: "Cosplay, comics and EA SPORTS FC",
    copy: "Cosplay: a TZS 1,000,000 prize pool and a trip to Johannesburg. Gaming: a TZS 600,000 prize pool. Comics: TZS 100,000 for the champion, and finalists pitch to publishers. Qualify in April, win in July.",
    cta: "Enter a championship →",
    className: "bg-ink text-white shadow-[6px_6px_0_#15151A]",
  },
  {
    href: "/fanzone",
    eyebrow: "SKC FANZONE",
    title: "Your fandom. Your voice.",
    copy: "Pitch ideas, vote in fan battles and watch creators bring the winners to life.",
    cta: "Enter the FanZone →",
    className: "bg-teal text-white shadow-[6px_6px_0_#15151A]",
  },
  {
    href: "/masterclasses",
    eyebrow: "ALL YEAR ROUND",
    title: "Workshops, masterclasses and meetups",
    copy: "Learn a skill or meet your people every month, not just at the con.",
    cta: "See what's on →",
    className: "bg-sun text-ink shadow-[6px_6px_0_#15151A]",
  },
  {
    href: "/my-skc",
    eyebrow: "FOR ARTISTS AND MAKERS",
    eyebrowClass: "text-teal",
    title: "Become a creator",
    copy: "Make your creator profile in minutes, publish comics, take commissions and sell at Artist Alley. No documents needed.",
    cta: "Create your profile →",
    className: "bg-white text-ink shadow-[6px_6px_0_#0E7C86]",
  },
];

const BADGES = [
  { name: "Explorer", how: "Hit 5 event checkpoints", color: "bg-ink" },
  { name: "Collector", how: "Buy from 3 artists", color: "bg-sun" },
  { name: "Creator", how: "Finish a masterclass", color: "bg-teal" },
];

const GALLERY = [
  {
    src: "/images/gallery/skc-2026-08-05.jpg",
    alt: "A cosplayer in a white mask and long white coat posing in front of the rainbow stage curtain",
    pos: "object-[50%_30%]",
  },
  {
    src: "/images/gallery/skc-2026-08-10.jpg",
    alt: "Two performers in a choreographed sword fight on the SKC stage",
    pos: "object-[50%_40%]",
  },
  {
    src: "/images/hero/skc-hero-cosplay.jpg",
    alt: "A cosplayer with teal hair and a giant prop key posing on stage",
    pos: "object-[50%_30%]",
  },
  {
    src: "/images/gallery/skc-2026-08-15.jpg",
    alt: "A host in a printed jacket speaking on stage with contestants beside them",
    pos: "object-[70%_30%]",
  },
];

const btnBase =
  "inline-block rounded-[14px] border-[3px] border-ink px-6 py-4 text-[17px] font-extrabold text-ink no-underline";

export default function HomePage() {
  return (
    <div className="skc-redesign bg-cream text-ink">
      {/* Hero */}
      <section className="skc-dots border-b-[3px] border-ink">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-12 px-6 py-[72px]">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-[22px]">
            <div className="inline-flex self-start rounded-full border-2 border-ink bg-white px-3.5 py-2 text-sm font-bold">
              Next: {NEXT_EVENT.label}
            </div>
            <h1 className="font-comic m-0 text-[clamp(44px,6vw,80px)] leading-none">
              Your world. Your fandom.{" "}
              <span className="bg-sun px-[0.15em] [box-decoration-break:clone]">
                Your convention.
              </span>
            </h1>
            <p className="m-0 max-w-[580px] text-[19px] leading-relaxed">
              Tanzania&apos;s year-round home for comics, anime, cosplay, gaming and creative
              careers. Karibu: join free, play all year, meet us at the con.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Link href="/tickets" className={`${btnBase} bg-sun shadow-[5px_5px_0_#15151A]`}>
                Tickets from TZS 10,000
              </Link>
              <Link href="/my-skc" className={`${btnBase} bg-white`}>
                Join free with Fan Pass
              </Link>
            </div>
            <HomeCountdown
              targetIso={NEXT_EVENT.startIso}
              label="Countdown to SKC5 Qualifiers"
            />
          </div>
          <div className="relative min-w-0 flex-[1_1_420px]">
            <Image
              src="/images/hero/skc-hero-main.jpg"
              alt="A cosplayer with blue hair and a giant prop weapon walking the red carpet at SKC"
              width={1920}
              height={1280}
              priority
              className="block aspect-[4/3.4] w-full rounded-[20px] border-4 border-ink bg-ink object-cover object-[50%_40%] shadow-[10px_10px_0_#15151A]"
            />
            <div className="font-comic absolute -top-[22px] -right-2 rotate-6 rounded-xl border-[3px] border-ink bg-sun px-4 py-2.5 text-[26px] text-ink">
              KAPOW!
            </div>
          </div>
        </div>
      </section>

      {/* 2027 season strip */}
      <section aria-label="2027 season" className="bg-ink text-cream">
        <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-x-8 gap-y-4 px-6 py-7">
          {SEASON.map((s) => (
            <Link key={s.title} href={s.href} className="flex-[1_1_200px] text-cream no-underline">
              <div className="font-comic text-3xl text-sun">{s.date}</div>
              <div className="text-[15px] font-bold">{s.title}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* What's on */}
      <section id="whats-on" className="mx-auto flex max-w-[1280px] flex-col gap-8 px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-comic m-0 text-5xl leading-[1.05]">What&apos;s on at the convention</h2>
          <Link href="/events" className="py-3 font-bold text-ink underline">
            Full programme →
          </Link>
        </div>
        <div className="flex flex-wrap gap-4">
          {WHATS_ON.map((w) => (
            <article
              key={w.title}
              className="flex-[1_1_300px] overflow-hidden rounded-2xl border-2 border-ink bg-white"
            >
              <div className={`h-3 ${w.color}`} />
              <div className="flex flex-col gap-2 p-5">
                <h3 className="m-0 text-[19px] font-bold">{w.title}</h3>
                <p className="m-0 text-[15px] leading-normal">{w.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Passes */}
      <section id="passes" className="border-y-[3px] border-ink bg-sun">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-7 px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-comic m-0 text-5xl leading-[1.05]">
              Early-bird prices end 31 January
            </h2>
            <Link href="/tickets" className="py-3 font-extrabold text-ink underline">
              How prices change →
            </Link>
          </div>
          <div className="flex flex-wrap items-stretch gap-5">
            <div className="flex flex-[1_1_280px] flex-col gap-3 rounded-[18px] border-[3px] border-ink bg-ink p-[26px] text-cream shadow-[6px_6px_0_#FFF7E8]">
              <h3 className="m-0 text-[22px] font-bold">One-day ticket</h3>
              <div className="font-comic text-[40px] text-sun">From TZS 10,000</div>
              <p className="m-0 text-[15px] leading-normal">
                April and December: TZS 10,000 early bird until 31 January 2027, then 12,000, then
                15,000 in the final month. The July finals: TZS 15,000, then 18,000, then 20,000.
              </p>
              <Link
                href="/tickets"
                className="mt-auto rounded-xl border-[3px] border-cream bg-sun p-3.5 text-center font-extrabold text-ink no-underline"
              >
                Buy at early-bird price
              </Link>
            </div>
            <div className="flex flex-[1_1_280px] flex-col gap-3 rounded-[18px] border-2 border-ink bg-white p-[26px]">
              <h3 className="m-0 text-[22px] font-bold">Group promo, until 31 Jan</h3>
              <div className="flex flex-col gap-1.5 text-[17px] font-bold">
                <div className="flex justify-between text-[13px] font-extrabold">
                  <span>TZS</span>
                  <span>Apr and Dec / Jul</span>
                </div>
                <div className="flex justify-between border-b-2 border-dashed border-ink pb-1.5">
                  <span>2 people</span>
                  <span>18,000 / 27,000</span>
                </div>
                <div className="flex justify-between border-b-2 border-dashed border-ink pb-1.5">
                  <span>3 people</span>
                  <span>25,500 / 39,000</span>
                </div>
                <div className="flex justify-between">
                  <span>5 people</span>
                  <span>42,500 / 65,000</span>
                </div>
              </div>
              <Link
                href="/tickets"
                className="mt-auto rounded-xl border-[3px] border-ink bg-white p-3.5 text-center font-extrabold text-ink no-underline"
              >
                Buy for your crew
              </Link>
            </div>
            <div className="flex flex-[1_1_280px] flex-col gap-3 rounded-[18px] border-2 border-ink bg-white p-[26px]">
              <div className="flex items-center justify-between">
                <h3 className="m-0 text-[22px] font-bold">SKC Fan Pass</h3>
                <span className="rounded-full border-2 border-ink bg-sun px-2.5 py-1.5 text-[13px] font-extrabold text-ink">
                  FREE FOREVER
                </span>
              </div>
              <p className="m-0 text-[15px] leading-normal">
                Your SKC membership: Quests, XP, badges and FanZone, with your tickets stored in My
                SKC. It isn&apos;t an event ticket.
              </p>
              <Link
                href="/my-skc"
                className="mt-auto rounded-xl border-[3px] border-ink bg-white p-3.5 text-center font-extrabold text-ink no-underline"
              >
                Claim your Fan Pass
              </Link>
            </div>
          </div>
          <p className="m-0 text-[15px] font-semibold">
            Students with a student ID pay the early-bird price all season: TZS 10,000 in April and
            December, TZS 15,000 in July. Have an influencer code? Get 10% off at checkout. Pay with
            mobile money or card.
          </p>
        </div>
      </section>

      {/* Feature cards */}
      <section className="mx-auto flex max-w-[1280px] flex-wrap gap-6 px-6 py-20">
        {FEATURES.map((f) => (
          <Link
            key={f.title}
            href={f.href}
            className={`flex flex-[1_1_340px] flex-col gap-2.5 rounded-[20px] border-[3px] border-ink p-7 no-underline transition-transform duration-150 hover:-translate-y-0.5 ${f.className}`}
          >
            <span className={`text-[13px] font-extrabold tracking-[0.1em] ${f.eyebrowClass ?? ""}`}>
              {f.eyebrow}
            </span>
            <span className="font-comic text-4xl leading-[1.05]">{f.title}</span>
            <span className="text-base leading-normal">{f.copy}</span>
            <span className="mt-1.5 font-extrabold">{f.cta}</span>
          </Link>
        ))}
      </section>

      {/* Play SKC all year */}
      <section className="border-y-[3px] border-ink bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-10 px-6 py-20">
          <div className="flex flex-[1_1_440px] flex-col gap-[18px]">
            <h2 className="font-comic m-0 text-5xl leading-[1.05]">Play SKC all year</h2>
            <p className="m-0 text-lg leading-relaxed">
              Complete SKC Quests online and at event checkpoints, earn XP and badges, and keep your
              whole SKC history in one place. No app store needed.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/quest"
                className="rounded-xl bg-ink px-5 py-3.5 font-extrabold text-cream no-underline"
              >
                Start your Quest
              </Link>
              <span className="self-center text-sm font-semibold">
                Works on any phone, add it to your home screen
              </span>
            </div>
          </div>
          <div className="flex flex-[1_1_440px] flex-wrap gap-3.5">
            {BADGES.map((b) => (
              <div
                key={b.name}
                className="flex-[1_1_120px] rounded-2xl border-2 border-ink bg-cream p-[18px] text-center"
              >
                <div className={`mx-auto mb-2.5 h-16 w-16 rounded-full border-[3px] border-ink ${b.color}`} />
                <div className="font-extrabold">{b.name}</div>
                <div className="text-[13px]">{b.how}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Previously on SKC */}
      <section className="mx-auto flex max-w-[1280px] flex-col gap-7 px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-comic m-0 text-5xl leading-[1.05]">Previously on SKC…</h2>
          <Link href="/past-events" className="py-3 font-bold text-ink underline">
            Past events gallery →
          </Link>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
          {GALLERY.map((g) => (
            <Image
              key={g.src}
              src={g.src}
              alt={g.alt}
              width={800}
              height={1000}
              sizes="(min-width: 1280px) 300px, (min-width: 768px) 50vw, 100vw"
              className={`block aspect-[4/5] w-full rounded-[14px] border-[3px] border-ink bg-white object-cover ${g.pos}`}
            />
          ))}
        </div>
      </section>

      <PartnerSection />
    </div>
  );
}
