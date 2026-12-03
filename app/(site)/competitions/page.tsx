import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RdButton, RedesignPage, SubNav, container } from "@/components/redesign/ui";

export const metadata: Metadata = { title: "Competitions" };

const CHAMPIONSHIPS = [
  {
    img: "/images/hero/skc-hero-cosplay.jpg",
    pos: "object-[50%_25%]",
    band: "bg-brick",
    tag: "ROAD TO COMIC CON AFRICA",
    name: "National Cosplay Championship",
    rows: [
      ["Entry", "TZS 60,000"],
      ["Cash prizes", "TZS 1,000,000"],
      ["Champion also wins", "Johannesburg trip"],
      ["April qualifiers", "Top 10 go through"],
    ],
    note: "Two event tickets included. Applications close 31 March.",
  },
  {
    img: "/images/hero/skc-hero-comic.jpg",
    pos: "object-[50%_20%]",
    band: "bg-teal",
    tag: "CREATE, COMPETE, SHOWCASE, SELL",
    name: "National Comic Competition",
    rows: [
      ["Entry", "Free"],
      ["Top 10 get", "A pitch and a certificate"],
      ["Champion wins", "TZS 100,000"],
      ["Winners also get", "Free December stall"],
      ["April round", "Top 10 go through"],
    ],
    note: "Submit a 4–8 page original comic. Entries close 30 March.",
  },
  {
    img: "/images/gallery/skc-2026-08-15.jpg",
    pos: "object-[40%_30%]",
    band: "bg-cobalt",
    tag: "PLAY, COMPETE, CONQUER",
    name: "National Gaming Championship",
    rows: [
      ["Entry", "TZS 10,000 + April ticket"],
      ["Cash prizes", "TZS 600,000"],
      ["Game", "EA SPORTS FC 27, PS5"],
      ["April qualifiers", "60 players → Top 16"],
    ],
    note: "Every player gets a free July ticket. Closes 31 March or when full.",
  },
];

const TABLE: [string, string, string, string][] = [
  ["Entry", "TZS 60,000, pay after approval", "Free", "TZS 10,000 + April ticket"],
  ["Who", "Citizens living in Tanzania, 18+, individuals", "Citizens 18+, at home or abroad; teams OK", "Citizens 18+, max 60 players"],
  ["April", "Top 10", "Top 10", "Top 16"],
  ["Prizes", "500k, 300k, 200k + Johannesburg", "500k, 300k, 200k", "300k, 200k, 100k"],
  ["Judged on", "Construction 40, accuracy 25, creativity 20, stage 15", "Originality 25, story 25, visuals 20, characters 15, art 10, impact 5", "Match results, refereed knockout"],
  ["Deadlines", "31 Jan, 28 Feb, 31 Mar", "30 Jan, 28 Feb, 30 Mar", "31 Jan, 28 Feb, 31 Mar"],
  ["December", "Champion's Homecoming; free tickets for top 3", "Showcase & Marketplace; free stall for top 3", "Winners' celebration; free tickets for top 3"],
];

const ENTRY_EMAIL = "info@swahilikomikcon.africa";

export default function CompetitionsPage() {
  return (
    <RedesignPage>
      <SubNav area="compete" active="/competitions" />
      <section className={`${container} flex flex-col gap-3.5 pt-14 pb-8`}>
        <div className="text-sm font-extrabold tracking-[0.12em]">2027 NATIONAL CHAMPIONSHIPS</div>
        <h1 className="font-comic m-0 text-[clamp(40px,5vw,68px)] leading-[1.05]">
          Qualify in April. Win in July.
        </h1>
        <p className="m-0 max-w-[780px] text-lg leading-relaxed">
          Three national championships for Tanzanian creators and players aged 18+: cosplay, comics
          and football gaming. Qualifiers on 17 April, finals on Saturday 31 July, winners
          celebrated on 4 December.
        </p>
      </section>

      <section className={`${container} flex flex-wrap items-stretch gap-5 pb-14`}>
        {CHAMPIONSHIPS.map((c) => (
          <article
            key={c.name}
            className="flex min-w-0 flex-[1_1_360px] flex-col overflow-hidden rounded-[22px] border-2 border-ink bg-white"
          >
            <Image
              src={c.img}
              alt=""
              width={800}
              height={400}
              className={`block h-[200px] w-full border-b-[3px] border-ink object-cover ${c.pos}`}
            />
            <div className={`border-b-[3px] border-ink px-5 py-[18px] text-white ${c.band}`}>
              <div className="text-xs font-extrabold">{c.tag}</div>
              <h2 className="font-comic m-0 mt-1 text-[30px] leading-[1.05]">{c.name}</h2>
            </div>
            <div className="flex flex-1 flex-col gap-2.5 p-5 text-[15px]">
              {c.rows.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-2">
                  <span>{k}</span>
                  <strong className="text-right">{v}</strong>
                </div>
              ))}
              <div className="mt-1 text-[13px] leading-normal">{c.note}</div>
              <RdButton
                href={`mailto:${ENTRY_EMAIL}?subject=${encodeURIComponent(`Entry: ${c.name} 2027`)}`}
                className="mt-auto shadow-none"
              >
                Ask about entering →
              </RdButton>
            </div>
          </article>
        ))}
      </section>

      <section className="border-y-[3px] border-ink bg-white">
        <div className={`${container} flex flex-col gap-4 py-14`}>
          <h2 className="font-comic m-0 text-[40px] leading-[1.05]">Side by side</h2>
          <div className="overflow-x-auto rounded-2xl border-[3px] border-ink">
            <table className="w-full min-w-[820px] border-collapse text-[15px]">
              <thead>
                <tr className="bg-ink text-left text-cream">
                  <th scope="col" className="w-[18%] px-3.5 py-3">
                    <span className="sr-only">Detail</span>
                  </th>
                  <th scope="col" className="px-3.5 py-3">Cosplay</th>
                  <th scope="col" className="px-3.5 py-3">Comics</th>
                  <th scope="col" className="px-3.5 py-3">Gaming</th>
                </tr>
              </thead>
              <tbody>
                {TABLE.map(([label, ...cells], i) => (
                  <tr key={label} className={`border-t-2 border-ink/15 ${i % 2 ? "bg-cream" : ""}`}>
                    <th scope="row" className="px-3.5 py-3 text-left">
                      {label}
                    </th>
                    {cells.map((c, j) => (
                      <td key={j} className="px-3.5 py-3">
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="m-0 text-sm font-semibold">
            Fair by design: independent judges and referees decide every result. Popularity votes
            and social media never count. Judges and referees are named a month before each event.
          </p>
        </div>
      </section>

      <section className={`${container} flex flex-wrap items-stretch gap-5 py-14`}>
        <a
          href={`mailto:${ENTRY_EMAIL}?subject=${encodeURIComponent("Open Call: Artist Alley / Game Developers Zone")}`}
          className="flex flex-[1.4_1_480px] flex-col gap-2 rounded-[22px] border-[3px] border-ink bg-sun p-[26px] text-ink no-underline shadow-[8px_8px_0_#15151A]"
        >
          <span className="text-[13px] font-extrabold tracking-[0.1em]">NOT COMPETING? EXHIBIT.</span>
          <span className="font-comic text-[34px] leading-[1.05]">
            Open Call: Artist Alley and Game Developers Zone
          </span>
          <span className="text-[15px] leading-relaxed">
            Free to apply. Stalls from TZS 20,000. Priority deadline 28 February 2027.
          </span>
          <span className="mt-1.5 font-extrabold">Apply to exhibit →</span>
        </a>
        <div className="flex flex-[1_1_360px] flex-col justify-center gap-3 rounded-[22px] border-2 border-ink bg-white p-[22px]">
          <strong className="text-[15px] leading-snug">
            Official partner event of the Comic Con Africa Championship of Cosplay
          </strong>
          <a
            href="https://comicconafrica.co.za/championships-of-cosplay/"
            target="_blank"
            rel="noopener"
            className="py-1.5 text-sm font-extrabold underline"
          >
            About the Johannesburg championship →
          </a>
        </div>
      </section>

      <section className="bg-ink text-cream">
        <div className={`${container} flex flex-col gap-2.5 py-14`}>
          <h2 className="font-comic m-0 text-[40px] leading-[1.05] text-sun">Hall of Champions</h2>
          <p className="m-0 max-w-[720px] text-base leading-relaxed">
            It starts here. 2026 was SKC&apos;s first national championship, and Chiza is our first
            National Cosplay Champion. In 2027 the first national comic and gaming champions join
            her.
          </p>
          <p className="m-0 text-sm leading-relaxed">
            Champions keep their titles on their My SKC profile.
          </p>
          <Link
            href="/my-skc"
            className="mt-1 self-start rounded-xl bg-sun px-5 py-3.5 font-extrabold text-ink no-underline"
          >
            Could you be next? Join with a free Fan Pass
          </Link>
        </div>
      </section>
    </RedesignPage>
  );
}
