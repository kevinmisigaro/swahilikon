import Link from "next/link";
import { cn } from "@/lib/utils";

/*
 * Building blocks for the SKC redesign (Luckiest Guy + Inter, cream/ink/sun
 * palette). Pages using these wrap their root in <RedesignPage> so the scoped
 * fonts and colour remaps in globals.css apply.
 */

export function RedesignPage({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("skc-redesign bg-cream text-ink", className)}>{children}</div>;
}

export const container = "mx-auto w-full max-w-[1280px] px-6";

const SUBNAV = {
  events: {
    title: "EVENTS",
    items: [
      { href: "/events", label: "Events" },
      { href: "/masterclasses", label: "Workshops and Meetups" },
      { href: "/past-events", label: "Past editions" },
    ],
  },
  compete: {
    title: "COMPETE",
    items: [
      { href: "/competitions", label: "All competitions" },
      { href: "/quest", label: "SKC Quest" },
      { href: "/my-skc", label: "Register" },
    ],
  },
  community: {
    title: "COMMUNITY",
    items: [
      { href: "/explore", label: "Explore" },
      { href: "/fanzone", label: "FanZone" },
      { href: "/comics", label: "Comics" },
    ],
  },
  account: {
    title: "YOUR SKC",
    items: [
      { href: "/tickets", label: "Tickets" },
      { href: "/my-skc", label: "My SKC" },
      { href: "/quest", label: "SKC Quest" },
    ],
  },
} as const;

/** White section-tabs bar that sits under the main navbar. */
export function SubNav({ area, active }: { area: keyof typeof SUBNAV; active: string }) {
  const { title, items } = SUBNAV[area];
  return (
    <nav
      aria-label={`${title.charAt(0)}${title.slice(1).toLowerCase()} sections`}
      className="border-b-[3px] border-ink bg-white"
    >
      <div className="mx-auto flex max-w-[1360px] items-stretch gap-1 overflow-x-auto px-6">
        <span className="mr-1 flex flex-none items-center border-r-2 border-ink/15 pr-3 text-[13px] font-extrabold tracking-[0.08em]">
          {title}
        </span>
        {items.map((i) => {
          const on = i.href === active;
          return (
            <Link
              key={i.href + i.label}
              href={i.href}
              aria-current={on ? "page" : undefined}
              className={cn(
                "flex min-h-[52px] flex-none items-center border-b-[5px] px-3.5 text-[15px] text-ink no-underline",
                on ? "border-sun font-extrabold" : "border-transparent font-semibold",
              )}
            >
              {i.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

const heroTones = {
  ink: "bg-ink text-white",
  sun: "bg-sun text-ink",
  teal: "bg-teal text-white",
  cream: "bg-cream text-ink",
  brick: "bg-brick text-white",
} as const;

/** Full-width coloured band with eyebrow, big comic headline and lead copy. */
export function PageHero({
  tone = "cream",
  eyebrow,
  breadcrumb,
  title,
  lead,
  children,
  side,
  dots,
}: {
  tone?: keyof typeof heroTones;
  eyebrow?: string;
  breadcrumb?: { href?: string; label: string }[];
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  side?: React.ReactNode;
  dots?: boolean;
}) {
  const light = tone === "ink" || tone === "teal" || tone === "brick";
  return (
    <section className={cn("border-b-[3px] border-ink", heroTones[tone], dots && "skc-dots")}>
      <div
        className={cn(
          container,
          "flex flex-wrap items-end justify-between gap-6 py-12",
        )}
      >
        <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-3.5">
          {breadcrumb && (
            <nav aria-label="Breadcrumb" className="text-sm font-semibold">
              {breadcrumb.map((b, i) => (
                <span key={b.label}>
                  {i > 0 && " / "}
                  {b.href ? (
                    <Link href={b.href} className={cn("underline", light ? "text-white" : "text-ink")}>
                      {b.label}
                    </Link>
                  ) : (
                    b.label
                  )}
                </span>
              ))}
            </nav>
          )}
          {eyebrow && <div className="text-sm font-extrabold tracking-[0.12em]">{eyebrow}</div>}
          <h1 className="font-comic m-0 text-[clamp(40px,5vw,68px)] leading-[1.05]">{title}</h1>
          {lead && <div className="m-0 max-w-[720px] text-lg leading-relaxed">{lead}</div>}
          {children}
        </div>
        {side}
      </div>
    </section>
  );
}

export function SectionTitle({
  children,
  action,
  className,
  id,
}: {
  children: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-4", className)}>
      <h2 id={id} className="font-comic m-0 text-[40px] leading-[1.05]">
        {children}
      </h2>
      {action}
    </div>
  );
}

const btnTones = {
  sun: "bg-sun text-ink border-ink shadow-[4px_4px_0_#15151A]",
  white: "bg-white text-ink border-ink",
  ink: "bg-ink text-cream border-ink",
  ghost: "bg-transparent text-white border-cream",
} as const;

export function RdButton({
  href,
  tone = "sun",
  className,
  children,
  external,
}: {
  href: string;
  tone?: keyof typeof btnTones;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const cls = cn(
    "inline-flex items-center justify-center rounded-xl border-[3px] px-5 py-3.5 text-base font-extrabold no-underline transition-transform duration-150 hover:-translate-y-0.5",
    btnTones[tone],
    className,
  );
  if (external || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("http")) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** Plain white bordered card. */
export function Card({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article" | "aside" | "section";
}) {
  return (
    <Tag className={cn("flex flex-col gap-2.5 rounded-[18px] border-2 border-ink bg-white p-5", className)}>
      {children}
    </Tag>
  );
}

/** Arrow text link used throughout the design ("Full programme →"). */
export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const cls = cn("py-2 font-bold underline", className);
  if (href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** Black call-out card used in sidebars ("Your ticket", "This week's activity"). */
export function InkCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3 rounded-[18px] bg-ink p-6 text-cream", className)}>
      {children}
    </div>
  );
}

/** Full-width yellow band with a heading, copy and one action. */
export function SunBand({
  title,
  copy,
  action,
}: {
  title: string;
  copy: string;
  action: React.ReactNode;
}) {
  return (
    <section className="border-t-[3px] border-ink bg-sun">
      <div className={cn(container, "flex flex-wrap items-center justify-between gap-5 pt-11 pb-14")}>
        <div className="flex flex-[1_1_560px] flex-col gap-2">
          <h2 className="font-comic m-0 text-[38px] leading-[1.05]">{title}</h2>
          <p className="m-0 text-base leading-relaxed">{copy}</p>
        </div>
        {action}
      </div>
    </section>
  );
}
