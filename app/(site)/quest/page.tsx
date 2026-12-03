import type { Metadata } from "next";
import { FanPassPanel } from "@/components/site/FanPassPanel";
import { PageHero, RedesignPage, SectionTitle, SubNav, container } from "@/components/redesign/ui";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "SKC Quest" };

const STATION_COLORS = ["bg-brick", "bg-teal", "bg-sun", "bg-cobalt", "bg-leaf"];

const BADGES = [
  { name: "Explorer", how: "Finish every station", color: "bg-ink" },
  { name: "Collector", how: "Buy from 3 artists", color: "bg-sun" },
  { name: "Creator", how: "Finish a masterclass", color: "bg-teal" },
];

export default async function QuestPage() {
  const supabase = await createClient();
  const { data: checkpoints } = await supabase
    .from("quest_checkpoints")
    .select("code, title, mission_text, xp, sort_order")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  const stations = checkpoints ?? [];
  const totalXp = stations.reduce((sum, c) => sum + c.xp, 0);

  return (
    <RedesignPage>
      <SubNav area="compete" active="/quest" />
      <PageHero
        tone="ink"
        eyebrow="FREE · NO PURCHASE NEEDED"
        title="Play SKC Quest"
        lead="Visit every station, complete the mission and show your Fan Pass to checkpoint staff to earn XP. Finish them all to unlock the Explorer badge and prize eligibility."
        side={
          <div className="flex flex-col items-center rounded-[18px] border-[3px] border-cream bg-sun px-8 py-5 text-ink">
            <span className="font-comic text-[56px] leading-none">{totalXp}</span>
            <span className="text-sm font-extrabold tracking-[0.1em]">XP UP FOR GRABS</span>
          </div>
        }
      />

      <section className={`${container} flex flex-wrap gap-3 py-8`}>
        {[
          ["WHERE", "Dar es Salaam, all zones"],
          ["HOW", "Verified by staff only, no self check-in"],
          ["STATIONS", `${stations.length || "—"} checkpoints`],
        ].map(([k, v]) => (
          <div key={k} className="flex-[1_1_220px] rounded-[14px] border-2 border-ink bg-white px-4 py-3">
            <div className="text-xs font-extrabold tracking-[0.1em]">{k}</div>
            <div className="font-bold">{v}</div>
          </div>
        ))}
      </section>

      <section className={`${container} flex flex-wrap items-start gap-8 pb-16`}>
        <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-5">
          <SectionTitle>The stations</SectionTitle>
          <ol className="m-0 flex list-none flex-col gap-3 p-0">
            {stations.map((cp, i) => (
              <li
                key={cp.code}
                className="flex items-start gap-4 rounded-[14px] border-2 border-ink bg-white p-4"
              >
                <span
                  className={`font-comic flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[3px] border-ink text-2xl ${STATION_COLORS[i % STATION_COLORS.length]} ${i % STATION_COLORS.length === 2 ? "text-ink" : "text-white"}`}
                >
                  {i + 1}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="m-0 text-lg font-extrabold">{cp.title}</h3>
                    <span className="rounded-full border-2 border-ink bg-sun px-2.5 py-0.5 text-xs font-extrabold">
                      +{cp.xp} XP
                    </span>
                  </div>
                  <p className="m-0 text-[15px] leading-normal">{cp.mission_text}</p>
                </div>
              </li>
            ))}
            {stations.length === 0 && (
              <li className="rounded-[14px] border-2 border-dashed border-ink p-6 text-center font-semibold">
                Quest stations are published closer to the event.
              </li>
            )}
          </ol>
        </div>

        <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
          <h2 className="m-0 text-2xl font-extrabold">Badges</h2>
          <div className="flex flex-wrap gap-3">
            {BADGES.map((b) => (
              <div
                key={b.name}
                className="flex-[1_1_120px] rounded-2xl border-2 border-ink bg-white p-4 text-center"
              >
                <div className={`mx-auto mb-2 h-14 w-14 rounded-full border-[3px] border-ink ${b.color}`} />
                <div className="font-extrabold">{b.name}</div>
                <div className="text-[13px]">{b.how}</div>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="border-t-[3px] border-ink bg-white">
        <div className="mx-auto flex max-w-3xl flex-col gap-4 px-6 py-14">
          <h2 className="font-comic m-0 text-[40px] leading-[1.05]">Get your free Fan Pass</h2>
          <p className="m-0 text-[17px] leading-relaxed">
            No email or phone needed to play. Staff verify every completion on their own device:
            your Quest pass QR is just a lookup code, not proof of completion.
          </p>
          <FanPassPanel />
        </div>
      </section>
    </RedesignPage>
  );
}
