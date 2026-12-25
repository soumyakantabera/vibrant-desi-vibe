import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Icon, type IconName } from "./Icon";
import { BrandIcon } from "./BrandIcon";
import {
  CHAT_MSG,
  DEMO_CTA,
  DEMO_MSG,
  chatRequest,
  consultRequest,
  waLink,
  withPageTag,
} from "@/lib/whatsapp";
import { usePageLabel } from "@/lib/use-page-label";
import { isNoindex } from "@/lib/noindex";
import { COVERAGE_CITIES, COVERAGE_STATES } from "@/lib/site-facts";
import { FEATURED_GUIDES } from "@/lib/guides";
import {
  CITY_PATHS,
  CITY_STATE_PATHS,
  EXTRA_STATE_CHIPS,
  STATE_PAGE_PATHS,
} from "@/lib/city-paths";

/** Phones only: "Swipe for more" under a `.phone-swipe` row (place it right after the row). */
export function SwipeHint({ label = "Swipe for more" }: { label?: string }) {
  return (
    <div className="swipe-hint" aria-hidden="true">
      <span className="swipe-hint-pill">
        {label}
        <span className="swipe-hint-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="swipe-hint-hand">
          <Icon name="arrow-right" size={14} />
        </span>
      </span>
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  eyebrowTone = "default",
  title,
  subtitle,
  invert,
}: {
  eyebrow?: ReactNode;
  eyebrowTone?: "default" | "sun" | "coral" | "indigo" | "white";
  title: ReactNode;
  subtitle?: ReactNode;
  invert?: boolean;
}) {
  const ebClass =
    eyebrowTone === "sun"
      ? "eyebrow eyebrow-sun"
      : eyebrowTone === "coral"
        ? "eyebrow eyebrow-coral"
        : eyebrowTone === "indigo"
          ? "eyebrow eyebrow-indigo"
          : eyebrowTone === "white"
            ? "eyebrow eyebrow-white"
            : "eyebrow";
  return (
    <div className="mb-6 max-w-3xl md:mb-8">
      {eyebrow && <span className={ebClass}>{eyebrow}</span>}
      <h2 className={`section-title mt-3 ${invert ? "text-cream" : ""}`}>{title}</h2>
      {subtitle && (
        <p className={`mt-3 text-sm md:text-base ${invert ? "text-white/95" : "text-ink/85"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function FeatureCard({
  icon,
  color = "brand",
  title,
  children,
}: {
  icon: IconName;
  color?: "brand" | "sunshine" | "coral" | "indigo" | "sage";
  title: ReactNode;
  children: ReactNode;
}) {
  const ringMap = {
    brand: "bg-white text-brand-deep",
    sunshine: "bg-white text-amber-ink",
    coral: "bg-white text-terra-ink",
    indigo: "bg-white text-slate-ink",
    sage: "bg-white text-brand-deep",
  } as const;
  const cardMap = {
    brand: "border-brand/20 bg-brand-soft",
    sunshine: "border-sunshine/40 bg-amber-soft",
    coral: "border-coral/25 bg-terra-soft",
    indigo: "border-indigo-pop/25 bg-slate-soft",
    sage: "border-brand/15 bg-brand-soft",
  } as const;
  const titleMap = {
    brand: "text-brand-deep",
    sunshine: "text-amber-ink",
    coral: "text-terra-ink",
    indigo: "text-slate-ink",
    sage: "text-brand-deep",
  } as const;
  return (
    <div
      className={`card-soft flex h-full flex-col ${cardMap[color]} transition hover:-translate-y-1 hover:shadow-xl`}
    >
      <div
        className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl ${ringMap[color]}`}
      >
        <Icon name={icon} size={20} />
      </div>
      <h3 className={`mb-2 font-display text-lg font-bold ${titleMap[color]}`}>{title}</h3>
      {/* A div: some cards pass paragraphs, and a <p> inside a <p> is rewritten by
          the browser, so React then finds different markup. */}
      <div className="flex-1 text-sm leading-relaxed text-ink/85">{children}</div>
    </div>
  );
}

export const SITE_GUIDES = FEATURED_GUIDES;

export function GuidesStrip({
  eyebrow = "Guides",
  title = "Numbers in the open",
  subtitle = "What the course consultation is, which class you need, fees, how long it takes — then join if the room fits.",
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}) {
  const tones = {
    brand: {
      card: "border-brand/20 bg-brand-soft",
      icon: "bg-white text-brand-deep",
      title: "text-brand-deep",
    },
    sunshine: {
      card: "border-sunshine/40 bg-amber-soft",
      icon: "bg-white text-amber-ink",
      title: "text-amber-ink",
    },
    coral: {
      card: "border-coral/25 bg-terra-soft",
      icon: "bg-white text-terra-ink",
      title: "text-terra-ink",
    },
    indigo: {
      card: "border-indigo-pop/25 bg-slate-soft",
      icon: "bg-white text-slate-ink",
      title: "text-slate-ink",
    },
  } as const;

  return (
    <section className="section">
      <div className="container-x">
        <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <div className="phone-swipe grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {SITE_GUIDES.map((g) => {
            const tone = tones[g.color];
            return (
              <Link
                key={g.to}
                to={g.to}
                className={`group flex h-full min-w-0 flex-col rounded-2xl border p-4 transition hover:-translate-y-1 hover:shadow-xl ${tone.card}`}
              >
                <span className={`mb-3 grid h-10 w-10 place-items-center rounded-xl ${tone.icon}`}>
                  <Icon name={g.icon} size={18} />
                </span>
                <h3 className={`font-display text-base font-extrabold leading-tight ${tone.title}`}>
                  {g.title}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink/80">{g.sub}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-display font-bold text-brand-deep">
                  Read guide <Icon name="arrow-right" size={14} />
                </span>
              </Link>
            );
          })}
        </div>
        <SwipeHint label="Swipe for more guides" />
        <div className="mt-8">
          <Link to="/guides" className="btn btn-outline btn-sm">
            All English class guides <Icon name="arrow-right" size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

const CITY_TONES = [
  "border-brand/25 bg-brand-soft text-brand-deep",
  "border-sunshine/40 bg-amber-soft text-amber-ink",
  "border-coral/25 bg-terra-soft text-terra-ink",
  "border-indigo-pop/25 bg-slate-soft text-slate-ink",
] as const;

export function CoverageStrip({ invert = false }: { invert?: boolean }) {
  const label = invert ? "text-sunshine" : "text-brand-deep";
  const heading = invert ? "text-cream" : "text-ink";
  const body = invert ? "text-white/90" : "text-ink/75";
  return (
    <section className={invert ? "bg-brand-deep section-tight" : "bg-paper section-tight"}>
      <div className="container-x">
        <p className={`font-display text-[12px] font-bold uppercase tracking-wider ${label}`}>
          From Kolkata
        </p>
        <h2 className={`section-title mt-2 max-w-3xl font-display font-extrabold ${heading}`}>
          From Kolkata, live across India.
        </h2>
        <p className={`mt-2 max-w-2xl text-sm md:text-base ${body}`}>
          About 6 learners in a live batch. Same teacher. Afternoon, evening and night IST. One fee
          in rupees, the same in every city.
        </p>
        <p className={`mt-4 font-display text-[12px] font-bold uppercase tracking-wider ${label}`}>
          States
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {[...COVERAGE_STATES, ...EXTRA_STATE_CHIPS].map((state, i) => {
            const page = STATE_PAGE_PATHS[state];
            // Noindexed state pages stay reachable by address but are not linked here.
            const href = page && !isNoindex(page) ? page : undefined;
            const cls = `inline-flex min-h-11 items-center rounded-full border px-3 py-1.5 font-display text-xs font-bold md:text-sm ${CITY_TONES[i % CITY_TONES.length]}`;
            return href ? (
              <Link key={state} to={href} className={`${cls} hover:underline`}>
                {state}
              </Link>
            ) : (
              <span key={state} className={cls}>
                {state}
              </span>
            );
          })}
        </div>
        <p className={`mt-4 font-display text-[12px] font-bold uppercase tracking-wider ${label}`}>
          Cities
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {COVERAGE_CITIES.map((city, i) => {
            const page = CITY_PATHS[city] ?? CITY_STATE_PATHS[city];
            const href = page && !isNoindex(page) ? page : undefined;
            const cls = `inline-flex min-h-11 items-center rounded-full border px-3 py-1.5 font-display text-xs font-bold md:text-sm ${CITY_TONES[(i + 1) % CITY_TONES.length]}`;
            return href ? (
              <Link key={city} to={href} className={`${cls} hover:underline`}>
                {city}
              </Link>
            ) : (
              <span key={city} className={cls}>
                {city}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function WaButton({
  message,
  children,
  variant = "wa",
  size = "md",
  className = "",
  goal = "whatsapp_click",
}: {
  message: string;
  children: ReactNode;
  variant?: "wa" | "primary" | "white" | "sun" | "coral" | "demo" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Which CTA fired, so conversions can be attributed to a page position. */
  goal?: string;
}) {
  const cls = `btn btn-${variant} ${size === "lg" ? "btn-lg" : size === "sm" ? "btn-sm" : ""} ${className}`;
  const consult =
    goal === "free_consultation" ||
    children === DEMO_CTA ||
    (Array.isArray(children) && children.some((c) => c === DEMO_CTA));
  const iconSize = size === "sm" ? 16 : size === "lg" ? 18 : 16;
  const page = usePageLabel();
  // A chat button never sends the consultation request, and a consultation
  // button always asks for the booking link. Generic messages carry the page.
  const text = consult
    ? consultRequest(message)
    : message === DEMO_MSG
      ? CHAT_MSG
      : chatRequest(message);
  return (
    <a
      href={waLink(withPageTag(text, page))}
      target="_blank"
      rel="noopener noreferrer"
      className={cls}
      data-cta-goal={goal}
    >
      {variant === "wa" && !consult && (
        <BrandIcon name="whatsapp" size={iconSize} color="#053b1e" />
      )}
      {consult && <Icon name="compass" size={iconSize} />}
      <span>{children}</span>
    </a>
  );
}

export function Stat({ num, label }: { num: string; label: string }) {
  return (
    <div className="text-center">
      <div className="font-display text-4xl md:text-5xl font-extrabold text-brand-deep">{num}</div>
      <div className="text-sm md:text-base text-ink/75 mt-2 font-semibold">{label}</div>
    </div>
  );
}

export function MottoBand({ children }: { children: ReactNode }) {
  return (
    <div className="bg-brand-deep section-tight">
      <div className="container-x">
        <blockquote className="font-display text-xl md:text-3xl font-extrabold text-white leading-tight">
          {children}
        </blockquote>
      </div>
    </div>
  );
}
