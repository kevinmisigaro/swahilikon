import type { Metadata } from "next";
import { MySkcDashboard } from "@/components/site/MySkcDashboard";
import { PageHero, RedesignPage, SubNav, container } from "@/components/redesign/ui";

export const metadata: Metadata = { title: "My SKC" };

const PERKS = [
  { name: "Fan Pass", copy: "Free forever. Your SKC identity.", color: "bg-sun" },
  { name: "Quests and XP", copy: "Earn XP and badges at every event.", color: "bg-teal" },
  { name: "Tickets", copy: "Your orders, kept in one place.", color: "bg-brick" },
  { name: "Creators", copy: "A profile, a bio and your comics.", color: "bg-cobalt" },
];

export default function MySkcPage() {
  return (
    <RedesignPage>
      <SubNav area="account" active="/my-skc" />
      <PageHero
        tone="cream"
        dots
        eyebrow="YOUR MEMBERSHIP"
        title="My SKC"
        lead="Everyone starts with a free SKC Fan Pass. Your Quest progress, tickets, profile and comics all live here."
      />

      <section className={`${container} grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3.5 pt-10`}>
        {PERKS.map((p) => (
          <div key={p.name} className="flex items-center gap-3 rounded-2xl border-2 border-ink bg-white p-4">
            <span className={`h-10 w-10 flex-none rounded-full border-[3px] border-ink ${p.color}`} />
            <span className="flex flex-col">
              <strong className="text-base">{p.name}</strong>
              <span className="text-[13px]">{p.copy}</span>
            </span>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-5xl px-6 pt-10 pb-20">
        <MySkcDashboard />
      </section>
    </RedesignPage>
  );
}
