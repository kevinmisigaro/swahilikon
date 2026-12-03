import Image from "next/image";
import Link from "next/link";

const EXPLORE = [
  { href: "/events", label: "Events" },
  { href: "/competitions", label: "Competitions" },
  { href: "/masterclasses", label: "Workshops & masterclasses" },
  { href: "/explore", label: "Creators" },
  { href: "/comics", label: "Comics" },
  { href: "/fanzone", label: "FanZone" },
  { href: "/past-events", label: "Past events" },
];

const ACCOUNT = [
  { href: "/tickets", label: "Tickets" },
  { href: "/my-skc", label: "My SKC & Fan Pass" },
  { href: "/quest", label: "SKC Quest" },
];

const linkClass = "py-1.5 text-cream underline hover:decoration-[3px]";

export function Footer() {
  return (
    <footer className="skc-redesign bg-ink text-cream">
      <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-x-16 gap-y-8 px-6 py-12">
        <div className="flex flex-[1_1_260px] flex-col gap-3">
          <Image
            src="/images/logo.png"
            alt="Swahili Komik Con"
            width={485}
            height={220}
            className="h-16 w-auto self-start"
          />
          <p className="m-0 text-sm leading-relaxed">
            Dar es Salaam, Tanzania
            <br />
            Creative production by Tai Studios
          </p>
        </div>
        <nav aria-label="Explore SKC" className="flex flex-[0_1_200px] flex-col gap-0.5">
          <div className="mb-1.5 font-extrabold">SKC</div>
          {EXPLORE.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass}>
              {l.label}
            </Link>
          ))}
        </nav>
        <nav aria-label="Your SKC" className="flex flex-[0_1_200px] flex-col gap-0.5">
          <div className="mb-1.5 font-extrabold">Your SKC</div>
          {ACCOUNT.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-[0_1_260px] flex-col gap-0.5">
          <div className="mb-1.5 font-extrabold">Contact</div>
          <a href="mailto:info@swahilikomikcon.africa" className={linkClass}>
            info@swahilikomikcon.africa
          </a>
          <Link href="/#partner" className={linkClass}>
            Partner with SKC
          </Link>
        </div>
      </div>
      <div className="mx-auto max-w-[1280px] border-t border-cream/20 px-6 py-[18px] text-[13px]">
        © 2026 Swahili Komik Con. Organised by Tai Plus Co. Limited. All rights reserved.
      </div>
    </footer>
  );
}
