import type { Metadata } from "next";
import {
  ArrowLink,
  Card,
  InkCard,
  PageHero,
  RdButton,
  RedesignPage,
  SubNav,
  container,
} from "@/components/redesign/ui";

export const metadata: Metadata = { title: "FanZone" };

const GROUPS = [
  { name: "Cosplay", color: "bg-brick" },
  { name: "Comics and manga", color: "bg-teal" },
  { name: "Animation and anime", color: "bg-cobalt" },
  { name: "Gaming and esports", color: "bg-leaf" },
  { name: "Digital art", color: "bg-sun" },
  { name: "African creators", color: "bg-ink" },
];

export default function FanZonePage() {
  return (
    <RedesignPage>
      <SubNav area="community" active="/fanzone" />
      <PageHero
        tone="sun"
        eyebrow="FANZONE"
        title="Find your fandom. Share your world."
        lead="Fandom groups, fan art, cosplay and hot takes, plus fan activities all year. A safe, moderated space for SKC fans."
        side={
          <div className="flex flex-col items-start gap-2">
            <RdButton href="/my-skc" tone="ink">
              Get your free Fan Pass
            </RdButton>
            <span className="text-[13px] font-bold">You&apos;ll sign in with it to post</span>
          </div>
        }
      />

      <section className={`${container} flex flex-col gap-3.5 pt-10 pb-4`}>
        <h2 className="m-0 text-2xl font-extrabold">Fandom groups</h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-3">
          {GROUPS.map((g) => (
            <div
              key={g.name}
              className="flex flex-col gap-2 rounded-2xl border-2 border-ink bg-white p-4"
            >
              <div className={`h-10 w-10 rounded-full border-[3px] border-ink ${g.color}`} />
              <strong className="text-base">{g.name}</strong>
              <span className="self-start rounded-full border-2 border-ink bg-cream px-2.5 py-0.5 text-xs font-extrabold">
                Opening soon
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className={`${container} flex flex-wrap items-start gap-6 pt-6 pb-[72px]`}>
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-3.5">
          <div className="flex flex-col gap-2.5 rounded-[18px] border-[3px] border-ink bg-white p-5">
            <h2 className="m-0 text-xl font-extrabold">The FanZone feed is on its way</h2>
            <p className="m-0 text-[15px] leading-relaxed">
              We&apos;re launching FanZone with posts picked by the SKC team, then opening it up to
              your cosplay, fan art, theories and questions. Grab a free Fan Pass now so you&apos;re
              ready to post on day one.
            </p>
            <p className="m-0 text-[13px] leading-normal">
              When it opens: never share your phone number, school or where you live. Posts from
              under-18 accounts are checked before they appear.
            </p>
          </div>
          <div className="rounded-[14px] border-2 border-dashed border-ink p-6 text-center font-semibold">
            Posts from your fandom groups will show up here.
          </div>
        </div>

        <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
          <InkCard className="rounded-[20px]">
            <div className="text-xs font-extrabold tracking-[0.1em] text-sun">FAN ACTIVITY</div>
            <h2 className="font-comic m-0 text-[26px] leading-[1.1]">Draw a Swahili superhero</h2>
            <p className="m-0 text-sm leading-normal">
              Post your hero with #SKCHero on social media and tag SKC. Our favourites get
              featured at the next convention.
            </p>
          </InkCard>
          <Card className="rounded-[20px]">
            <h2 className="m-0 text-xl font-extrabold">More fan activities</h2>
            <ArrowLink href="/masterclasses">Next meetup in Dar es Salaam →</ArrowLink>
            <ArrowLink href="/comics">Read SKC comics →</ArrowLink>
            <ArrowLink href="/quest">Play SKC Quest →</ArrowLink>
            <ArrowLink href="/competitions">Enter a championship →</ArrowLink>
          </Card>
          <Card className="rounded-[20px]">
            <h2 className="m-0 text-xl font-extrabold">Keeping it friendly</h2>
            <p className="m-0 text-sm leading-relaxed">
              The SKC team moderates FanZone. Be kind, credit artists, and keep it family-friendly.
              Report anything that breaks the rules and we&apos;ll review it.
            </p>
          </Card>
        </aside>
      </section>
    </RedesignPage>
  );
}
