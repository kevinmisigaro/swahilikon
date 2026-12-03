"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const EMAIL = "info@swahilikomikcon.africa";
const PHONE = { show: "0766 748 888", e164: "+255766748888" };

const HOWS = [
  "Sponsor a whole event or the season",
  "Sponsor a championship: cosplay, gaming or comics",
  "Prizes, products or services (in-kind)",
  "Brand activation or a stall at an event",
  "Media or content partnership",
  "Venue or host partner",
  "Youth, education or CSR programme",
  "Something else",
];
const EVENTS = ["April (SKC5)", "July (SKC6)", "December (SKC7)", "All year"];
const CONTACTS = ["Email", "Phone call", "WhatsApp"];

const PARTNERS = [
  { name: "Comic Con Africa" },
  { name: "Alliance Française Dar es Salaam", note: "Host partner" },
  { name: "Tai Studios" },
  { name: "Nafasi Art Space" },
];

const inputClass =
  "min-h-[50px] w-full rounded-xl border-2 border-ink bg-white px-3 text-base";

function Chip({
  on,
  onClick,
  children,
  role,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
  role?: "radio";
}) {
  return (
    <button
      type="button"
      role={role}
      aria-pressed={role ? undefined : on}
      aria-checked={role ? on : undefined}
      onClick={onClick}
      className={cn(
        "min-h-11 cursor-pointer rounded-full border-2 border-ink px-3.5 text-sm font-extrabold",
        on ? "bg-ink text-cream" : "bg-white text-ink",
      )}
    >
      {children}
    </button>
  );
}

export function PartnerSection() {
  const [panel, setPanel] = useState<"" | "work" | "talk">("");
  const [f, setF] = useState({ name: "", org: "", role: "", email: "", phone: "", goals: "" });
  const [hows, setHows] = useState<boolean[]>(HOWS.map(() => false));
  const [evs, setEvs] = useState<boolean[]>(EVENTS.map(() => false));
  const [contact, setContact] = useState(0);
  const [deck, setDeck] = useState(true);
  const [ok, setOk] = useState(false);
  const [ready, setReady] = useState(false);
  const [err, setErr] = useState("");

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setF((prev) => ({ ...prev, [k]: e.target.value }));
    setErr("");
  };

  const picked = HOWS.filter((_, i) => hows[i]);
  const evPicked = EVENTS.filter((_, i) => evs[i]);
  const subject = "Partnership enquiry: " + (f.org.trim() || "new partner");
  const body = [
    "Hello SKC partnerships team,",
    "",
    "Name: " + f.name.trim(),
    "Organisation: " + f.org.trim(),
    "Role: " + (f.role.trim() || "-"),
    "Email: " + f.email.trim(),
    "Phone: " + (f.phone.trim() || "-"),
    "",
    "How we would like to work with SKC:",
    ...picked.map((x) => "- " + x),
    "",
    "Events: " + (evPicked.join(", ") || "Open to suggestions"),
    "",
    "Our goals:",
    f.goals.trim(),
    "",
    "Best way to reach me: " + CONTACTS[contact],
    deck ? "Please email me the 2027 partnership deck." : "",
    "",
    "Sent from swahilikomikcon.africa",
  ].join("\n");

  function review() {
    if (!f.name.trim()) return setErr("Add your name.");
    if (!f.org.trim()) return setErr("Add your organisation.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim())) return setErr("Add a valid email address.");
    if (!picked.length) return setErr("Choose at least one way to work with us.");
    if (f.goals.trim().length < 15) return setErr("Tell us a little about your goals.");
    if (!ok) return setErr("Tick the box so we can contact you.");
    setErr("");
    setReady(true);
  }

  return (
    <section id="partner" className="border-t-[3px] border-ink bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7 px-6 py-20">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div className="flex flex-[1_1_480px] flex-col gap-3.5">
            <h2 className="font-comic m-0 text-5xl leading-[1.05]">Partner with SKC</h2>
            <p className="m-0 text-lg leading-relaxed">
              Reach Tanzania&apos;s most engaged young creators and fans: on stage, on the floor
              and in the app all year.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setPanel(panel === "work" ? "" : "work")}
              aria-expanded={panel === "work"}
              aria-controls="sp-panel"
              className="cursor-pointer rounded-xl border-[3px] border-ink bg-ink px-5 py-4 text-base font-extrabold text-white shadow-[4px_4px_0_#15151A]"
            >
              Work with us
            </button>
            <button
              type="button"
              onClick={() => setPanel(panel === "talk" ? "" : "talk")}
              aria-expanded={panel === "talk"}
              aria-controls="sp-talk"
              className="cursor-pointer rounded-xl border-[3px] border-ink bg-white px-5 py-4 text-base font-extrabold text-ink"
            >
              Talk to us
            </button>
          </div>
        </div>

        {panel === "work" && (
          <div
            id="sp-panel"
            className="flex flex-col gap-3.5 rounded-[20px] border-[3px] border-ink bg-cream p-6 shadow-[6px_6px_0_#F7B500]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1.5">
                <h3 className="m-0 text-2xl font-extrabold">
                  Tell us how you would like to work with SKC
                </h3>
                <p className="m-0 text-[15px] leading-normal">
                  We don&apos;t publish sponsor packages. Share your goals and we will put together
                  a proposal that fits.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPanel("")}
                aria-label="Close"
                className="h-11 w-11 flex-none cursor-pointer rounded-full border-2 border-ink bg-white text-lg font-extrabold"
              >
                ×
              </button>
            </div>

            {!ready ? (
              <>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3">
                  {(
                    [
                      ["name", "Your name", "text", "name"],
                      ["org", "Organisation", "text", "organization"],
                      ["role", "Your role (optional)", "text", "organization-title"],
                      ["email", "Email", "email", "email"],
                      ["phone", "Phone (optional)", "tel", "tel"],
                    ] as const
                  ).map(([key, label, type, ac]) => (
                    <div key={key} className="flex flex-col gap-1">
                      <label htmlFor={`sp-${key}`} className="text-sm font-extrabold">
                        {label}
                      </label>
                      <input
                        id={`sp-${key}`}
                        type={type}
                        autoComplete={ac}
                        value={f[key]}
                        onChange={set(key)}
                        className={inputClass}
                      />
                    </div>
                  ))}
                </div>

                <fieldset className="m-0 flex flex-col gap-2 rounded-2xl border-2 border-ink bg-white px-3.5 py-3">
                  <legend className="px-1.5 text-sm font-extrabold">
                    How would you like to work with us? Choose all that fit.
                  </legend>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-x-4 gap-y-1.5">
                    {HOWS.map((label, i) => (
                      <label key={label} className="flex min-h-10 items-center gap-2.5 text-[15px]">
                        <input
                          type="checkbox"
                          checked={hows[i]}
                          onChange={() => {
                            setHows((h) => h.map((v, j) => (j === i ? !v : v)));
                            setErr("");
                          }}
                          className="m-0 h-[22px] w-[22px] flex-none accent-teal"
                        />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div role="group" aria-label="Which events?" className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-sm font-extrabold">Which events?</span>
                  {EVENTS.map((label, i) => (
                    <Chip
                      key={label}
                      on={evs[i]}
                      onClick={() => setEvs((e) => e.map((v, j) => (j === i ? !v : v)))}
                    >
                      {label}
                    </Chip>
                  ))}
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="sp-goals" className="text-sm font-extrabold">
                    Tell us about your goals
                  </label>
                  <textarea
                    id="sp-goals"
                    rows={4}
                    maxLength={1500}
                    value={f.goals}
                    onChange={set("goals")}
                    placeholder="Who you want to reach, what success looks like, any timing or budget notes"
                    className="resize-y rounded-xl border-2 border-ink bg-white px-3 py-2.5 text-base"
                  />
                </div>

                <div role="radiogroup" aria-label="Best way to reach you" className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-sm font-extrabold">Best way to reach you</span>
                  {CONTACTS.map((label, i) => (
                    <Chip key={label} role="radio" on={contact === i} onClick={() => setContact(i)}>
                      {label}
                    </Chip>
                  ))}
                </div>

                <label className="flex items-center gap-2.5 text-[15px]">
                  <input
                    type="checkbox"
                    checked={deck}
                    onChange={() => setDeck((d) => !d)}
                    className="m-0 h-[22px] w-[22px] flex-none accent-teal"
                  />
                  <span>Also email me the 2027 partnership deck</span>
                </label>
                <label className="flex items-start gap-2.5 text-sm leading-snug">
                  <input
                    type="checkbox"
                    checked={ok}
                    onChange={() => {
                      setOk((v) => !v);
                      setErr("");
                    }}
                    className="m-0 h-[22px] w-[22px] flex-none accent-teal"
                  />
                  <span>I agree that SKC can contact me about this enquiry.</span>
                </label>

                {err && (
                  <span role="alert" className="text-sm font-extrabold text-brick">
                    {err}
                  </span>
                )}

                <button
                  type="button"
                  onClick={review}
                  className="min-h-[52px] cursor-pointer self-start rounded-xl border-[3px] border-ink bg-sun px-5 text-base font-extrabold text-ink shadow-[4px_4px_0_#15151A]"
                >
                  Review and send
                </button>
              </>
            ) : (
              <div
                role="status"
                className="flex flex-col gap-2.5 rounded-2xl border-2 border-ink bg-white p-4 text-[15px] leading-normal"
              >
                <strong className="text-lg">Your email is ready</strong>
                <span>
                  Your email app opens with everything filled in. Just press Send. The partnerships
                  team replies within 2 working days.
                </span>
                <pre className="m-0 max-h-56 overflow-y-auto rounded-lg border-2 border-dashed border-ink bg-cream px-3 py-2.5 font-[inherit] text-sm whitespace-pre-wrap">
                  {`To: ${EMAIL}\nSubject: ${subject}\n\n${body}`}
                </pre>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}
                    className="rounded-xl border-[3px] border-ink bg-sun px-5 py-3.5 text-base font-extrabold text-ink no-underline shadow-[4px_4px_0_#15151A]"
                  >
                    Open email and send
                  </a>
                  <button
                    type="button"
                    onClick={() => setReady(false)}
                    className="min-h-[52px] cursor-pointer rounded-xl border-2 border-ink bg-white px-4 text-[15px] font-extrabold"
                  >
                    Edit my answers
                  </button>
                </div>
                <span className="text-[13px]">
                  Email doesn&apos;t open? Write to {EMAIL} or call {PHONE.show}.
                </span>
              </div>
            )}
          </div>
        )}

        {panel === "talk" && (
          <div
            id="sp-talk"
            className="flex flex-col gap-3.5 rounded-[20px] border-[3px] border-ink bg-ink p-6 text-cream"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="m-0 text-2xl font-extrabold text-sun">
                Talk to the SKC partnerships team
              </h3>
              <button
                type="button"
                onClick={() => setPanel("")}
                aria-label="Close"
                className="h-11 w-11 flex-none cursor-pointer rounded-full border-2 border-cream bg-transparent text-lg font-extrabold text-cream"
              >
                ×
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${PHONE.e164}`}
                className="flex flex-[1_1_260px] flex-col gap-1 rounded-2xl border-[3px] border-cream bg-sun px-4.5 py-4 text-ink no-underline"
              >
                <span className="text-[13px] font-extrabold">Call</span>
                <span className="font-comic text-3xl leading-tight">{PHONE.show}</span>
              </a>
              <a
                href={`https://wa.me/${PHONE.e164.replace("+", "")}`}
                target="_blank"
                rel="noopener"
                className="flex flex-[1_1_200px] flex-col gap-1 rounded-2xl border-[3px] border-cream bg-leaf px-4.5 py-4 text-ink no-underline"
              >
                <span className="text-[13px] font-extrabold">WhatsApp</span>
                <span className="text-xl font-extrabold">{PHONE.show}</span>
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex flex-[1_1_260px] flex-col gap-1 rounded-2xl border-[3px] border-cream px-4.5 py-4 text-cream no-underline"
              >
                <span className="text-[13px] font-extrabold">Email</span>
                <span className="text-lg font-extrabold">{EMAIL}</span>
              </a>
            </div>
            <span className="text-sm">Prefer to meet? Call or WhatsApp us and we will set a time.</span>
          </div>
        )}

        <h3 className="m-0 text-[22px] font-extrabold">Our partners</h3>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3.5">
          {PARTNERS.map((p) => (
            <figure
              key={p.name}
              className="m-0 flex min-h-[150px] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-ink bg-white p-3.5"
            >
              <figcaption className="text-center text-base font-extrabold">
                {p.name}
                {p.note && (
                  <>
                    <br />
                    <span className="text-[13px] text-brick">{p.note}</span>
                  </>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
