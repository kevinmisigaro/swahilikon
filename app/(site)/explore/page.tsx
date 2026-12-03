import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, RdButton, RedesignPage, SubNav, SunBand, container } from "@/components/redesign/ui";

export const metadata: Metadata = { title: "Explore" };

const SECTIONS = [
  {
    href: "/comics",
    eyebrow: "READ",
    title: "SKC comics",
    copy: "Read Tanzanian comics online, page by page, and publish your own.",
    cta: "Start reading →",
    className: "bg-ink text-white shadow-[6px_6px_0_#15151A]",
  },
  {
    href: "/competitions",
    eyebrow: "COMPETE",
    title: "National championships",
    copy: "Cosplay, comics and EA SPORTS FC. Qualify in April, win in July.",
    cta: "See the championships →",
    className: "bg-brick text-white shadow-[6px_6px_0_#15151A]",
  },
  {
    href: "/masterclasses",
    eyebrow: "LEARN",
    title: "Workshops and meetups",
    copy: "Masterclasses, hands-on workshops and fan meetups all year round.",
    cta: "See what's on →",
    className: "bg-sun text-ink shadow-[6px_6px_0_#15151A]",
  },
  {
    href: "/fanzone",
    eyebrow: "COMMUNITY",
    title: "FanZone",
    copy: "Fandom groups for cosplay, comics, anime, gaming and African creators.",
    cta: "Find your fandom →",
    className: "bg-white text-ink shadow-[6px_6px_0_#0E7C86]",
  },
];

export default function ExplorePage() {
  return (
    <RedesignPage>
      <SubNav area="community" active="/explore" />
      <PageHero
        tone="teal"
        breadcrumb={[{ href: "/", label: "Home" }, { label: "Explore" }]}
        title="Meet the creators"
        lead="The Tanzanian writers, artists, animators, cosplayers and game makers behind SKC. Find their work, their competitions and the community around them."
      >
        <RdButton href="/my-skc" className="mt-1 self-start">
          Are you a creator? Make your profile
        </RdButton>
      </PageHero>

      <section className={`${container} flex flex-col gap-6 py-14`}>
        <div className="flex flex-col gap-3 rounded-[22px] border-[3px] border-ink bg-white p-6 shadow-[6px_6px_0_#15151A] md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1.5">
            <span className="self-start rounded-full border-2 border-ink bg-sun px-2.5 py-0.5 text-xs font-extrabold">
              OPENING SOON
            </span>
            <h2 className="font-comic m-0 text-[32px] leading-[1.05]">Creator directory</h2>
            <p className="m-0 max-w-[640px] text-[15px] leading-relaxed">
              Artists, illustrators, animators, studios, cosplayers, game developers and educators,
              each with a profile, their work and a way to commission them through SKC.
            </p>
          </div>
          <RdButton href="/my-skc" tone="white">
            Set up your profile now
          </RdButton>
        </div>

        <div className="flex flex-wrap gap-6">
          {SECTIONS.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className={`flex flex-[1_1_340px] flex-col gap-2.5 rounded-[20px] border-[3px] border-ink p-7 no-underline transition-transform duration-150 hover:-translate-y-0.5 ${s.className}`}
            >
              <span className="text-[13px] font-extrabold tracking-[0.1em]">{s.eyebrow}</span>
              <span className="font-comic text-4xl leading-[1.05]">{s.title}</span>
              <span className="text-base leading-normal">{s.copy}</span>
              <span className="mt-1.5 font-extrabold">{s.cta}</span>
            </Link>
          ))}
        </div>
      </section>

      <SunBand
        title="Are you a comic creator?"
        copy="Publish on SKC and get your comics in front of Tanzanian readers, with your profile and your work in one place."
        action={
          <RdButton href="/comics" tone="ink" className="text-[17px]">
            Publish a comic
          </RdButton>
        }
      />
    </RedesignPage>
  );
}
