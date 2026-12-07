import { Link } from "@tanstack/react-router";
import {
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { Layout } from "@/components/Layout";
import { Icon, type IconName } from "@/components/Icon";
import { WaButton } from "@/components/ui-bits";
import { FaqSection } from "@/components/FaqSection";
import { usePhone } from "@/hooks/use-phone";
import { PaymentTrust } from "@/components/PaymentTrust";
import { SmartImage } from "@/components/SmartImage";
import { CountUp, VizIn } from "@/components/viz/Viz";
import { FeeText, MarketCopy } from "@/components/FeeText";
import { GdpiFee, GdpiIntlFee } from "@/components/gdpi/GdpiGolden";
import { IMG } from "@/lib/images";
import { faqAnchor } from "@/lib/anchors";
import { DEMO_CTA, WHATSAPP_DISPLAY, waLink } from "@/lib/whatsapp";
import {
  CLASS_KIND,
  GDPI,
  GDPI_FEE_LINES,
  GDPI_COUNTS,
  GDPI_FAQS,
  GDPI_FIT,
  GDPI_GUIDE_FAQS,
  GDPI_KIT,
  GDPI_MARKET,
  GDPI_MARKET_CHECKED,
  GDPI_PER_HOUR,
  GDPI_PER_ROUND,
  GDPI_PRICE_FAQS,
  GDPI_ROUNDS,
  GDPI_SCORECARD,
  GDPI_TRACKS,
  GDPI_WEEKS,
  type ClassKind,
} from "@/lib/gdpi";

/**
 * /course-gdpi-preparation
 *
 * The site's own theme, pushed harder: deep-teal photo hero, gradient-framed
 * cards (brand → teal → indigo), soft shadows, gradient tiles and big display
 * numerals. CSS: "GDPI: bold layer" in styles.css, scoped to .gdpi.
 *
 * One gradient per class type, used the same way in every infographic:
 *   private 1:1 = sunshine · GD = brand green · PI = indigo
 *   written round / current affairs = saffron · full mock = coral
 */

const KIND_STYLE: Record<ClassKind, { fill: string; text: string; sub: string; icon: IconName }> = {
  private: { fill: "g-private", text: "text-ink", sub: "text-ink/85", icon: "user" },
  gd: { fill: "g-gd", text: "text-white", sub: "text-white/90", icon: "messages" },
  pi: { fill: "g-pi", text: "text-white", sub: "text-white/90", icon: "mic" },
  wat: { fill: "g-wat", text: "text-white", sub: "text-white/90", icon: "pen" },
  mock: { fill: "g-mock", text: "text-ink", sub: "text-ink/85", icon: "target" },
};

const JUMP = [
  { href: "#map", label: "13-class map" },
  { href: "#format", label: "1:1 → group" },
  { href: "#rounds", label: "Your rounds" },
  { href: "#interview-guide", label: "Interview answers" },
  { href: "#tracks", label: "Who it's for" },
  { href: "#fee", label: "Fee ₹4,999" },
  { href: "#syllabus", label: "Week by week" },
  { href: "#faq", label: "FAQ" },
];

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

/* Existing site photos, each under its own gradient veil (CSS: .veil-*). */
const WEEK_PHOTO = [IMG.teacherWoman, IMG.groupClass, IMG.studentLaptop, IMG.interview];
const TRACK_PHOTO = [IMG.graduation, IMG.manOffice, IMG.womanOffice];

/** Full-bleed photo behind a dark band; the band's gradient sits on top. */
function BandPhoto({ src, soft = false }: { src: string; soft?: boolean }) {
  return (
    <div className="absolute inset-0 z-0" aria-hidden="true">
      <SmartImage
        src={src}
        alt=""
        fill
        sizes={soft ? "(min-width: 768px) 28rem, 100vw" : "100vw"}
      />
      <div className={`absolute inset-0 ${soft ? "band-gradient-soft" : "band-gradient"}`} />
    </div>
  );
}

/**
 * Jump-link click. Sections below render and rise as they scroll into view,
 * so a far target moves while the smooth scroll runs: scroll, then re-aim.
 */
function jumpTo(e: { preventDefault: () => void }, href: string) {
  const el = document.getElementById(href.slice(1));
  if (!el) return;
  e.preventDefault();
  history.replaceState(null, "", href);
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 700);
  window.setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 1500);
}

/* ------------------------------------------------------------------ hero */

function PassCard() {
  const rows: { k: string; v: string; dot: string }[] = [
    { k: "Duration", v: "1 month", dot: "bg-brand" },
    { k: "Live classes", v: "13 · 3–4 a week", dot: "bg-teal" },
    { k: "Week 1", v: "4 × private 1:1", dot: "bg-sunshine" },
    { k: "Weeks 2–4", v: "9 × HR, GD & panel", dot: "bg-indigo-pop" },
    { k: "Batch", v: "6–8 learners", dot: "bg-coral" },
  ];
  return (
    <VizIn eager className="brut relative overflow-hidden" aria-label="Course at a glance">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-brand-soft"
      />
      <div className="relative p-5 md:p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="brut-tag">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-wa opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-wa" />
            </span>
            Enrolling · next batch
          </span>
          <span className="brut-sticker-r rounded-2xl px-3 py-2 text-center font-display font-extrabold leading-tight text-ink shadow-[0_14px_28px_-14px_rgba(242,164,15,.95)] g-private">
            ₹0
            <span className="block text-[0.65rem] tracking-widest uppercase">admission</span>
          </span>
        </div>
        <p className="mt-3 text-xs font-bold uppercase tracking-wider text-ink/80">
          GDPI Preparation · full month
        </p>
        <p className="mt-1 brut-num text-6xl md:text-7xl g-text">
          <MarketCopy inr={<CountUp value={GDPI.fee} prefix="₹" />} usd={<GdpiIntlFee />} />
        </p>
        <p className="mt-2 text-sm font-semibold text-ink/80">
          <MarketCopy
            inr={`Inclusive of taxes · ≈ ₹${GDPI.perClass} per live class`}
            usd="One fee for all 13 live classes"
          />
        </p>
        <dl className="mt-5 grid gap-2.5 border-t border-border pt-4">
          {rows.map((r, i) => (
            <div
              key={r.k}
              className="viz-pop flex items-center justify-between gap-3"
              style={d(120 + i * 70)}
            >
              <dt className="flex items-center gap-2.5 text-sm font-semibold text-ink/80">
                <span className={`h-2.5 w-2.5 rounded-full ${r.dot}`} />
                {r.k}
              </dt>
              <dd className="font-display font-extrabold text-ink">{r.v}</dd>
            </div>
          ))}
        </dl>
        {/* The whole month as one strip of 13 gradient bars. */}
        <div className="mt-5" aria-hidden="true">
          <div className="grid grid-cols-13 items-end gap-1.5">
            {GDPI_WEEKS.flatMap((w) => w.classes).map((c, i) => (
              <span
                key={c.n}
                className={`viz-col rounded-md ${KIND_STYLE[c.kind].fill} ${c.kind === "mock" ? "h-14" : c.kind === "private" ? "h-8" : "h-11"}`}
                style={d(300 + i * 45)}
              />
            ))}
          </div>
          <div className="mt-2 grid grid-cols-[4fr_3fr_3fr_3fr] gap-1.5 text-center text-[0.7rem] font-display font-bold uppercase tracking-wider text-ink/80">
            <span>Week 1 · 1:1</span>
            <span>Week 2</span>
            <span>Week 3</span>
            <span>Week 4</span>
          </div>
        </div>
      </div>
      <div className="relative bg-gradient-to-r from-brand to-teal px-5 py-2.5 text-center text-xs font-bold tracking-wide text-white">
        No admission fee · No registration fee · One payment
      </div>
    </VizIn>
  );
}

/**
 * The page's paired buttons: ask for the full curriculum on WhatsApp, then
 * book the free consultation. Replaces a generic "Chat on WhatsApp".
 */
function CurriculumCtas({ block = false }: { block?: boolean }) {
  const w = block ? "w-full" : "";
  return (
    <>
      <WaButton
        message={GDPI.waCurriculum}
        variant="wa"
        size="lg"
        className={w}
        goal="gdpi_curriculum"
      >
        {GDPI.curriculumCta}
      </WaButton>
      <WaButton message={GDPI.waMessage} variant="sun" size="lg" className={w}>
        {DEMO_CTA}
      </WaButton>
    </>
  );
}

function Hero() {
  return (
    <section className="hero-teal relative overflow-hidden" id="overview">
      <div className="absolute inset-0 z-0">
        <SmartImage
          src={IMG.interview}
          alt="Job interview practice with a panel"
          fill
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-veil" />
      </div>
      <div className="container-x relative z-10 pt-8 pb-16 md:pt-12 md:pb-24 grid lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-14 items-center">
        <div>
          <Link
            to="/english-career"
            className="inline-flex items-center gap-1 font-display text-sm font-bold text-sunshine hover:underline"
          >
            <Icon name="arrow-right" size={14} className="rotate-180" /> English & Career Courses
          </Link>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="brut-tag brut-tag-sun">New · 1-month course</span>
            <span className="brut-tag brut-tag-glass">Freshers · Job switchers</span>
          </div>
          <h1 className="mt-5 text-5xl md:text-6xl lg:text-[4.6rem] font-extrabold text-white leading-[0.98]">
            Crack the HR round. Hold the GD. <span className="g-text-warm">Get the offer.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white">
            Built for <strong className="text-white">private-job interviews</strong>: campus
            placements, off-campus drives and job switches. One private week on your résumé and your
            English, then{" "}
            <strong className="text-white">
              three weeks of live HR rounds, GDs and manager panels
            </strong>{" "}
            in a batch of 6–8, with 4 recorded mock interviews. 13 classes. <GdpiFee />. No
            admission fee.
          </p>
          <ul className="mt-6 grid grid-cols-3 gap-3 max-w-xl">
            {[
              { n: "4", l: "private 1:1 classes", c: "g-private", t: "text-ink" },
              { n: "9", l: "group HR, GD & panel classes", c: "g-gd", t: "text-white" },
              { n: "6–8", l: "learners per batch", c: "g-pi", t: "text-white" },
            ].map((s) => (
              <li
                key={s.l}
                className={`rounded-2xl px-3 py-3 ring-1 ring-white/25 shadow-[0_20px_40px_-24px_rgba(0,0,0,.7)] ${s.c}`}
              >
                <span className={`brut-num block text-3xl md:text-4xl ${s.t}`}>{s.n}</span>
                <span className={`mt-1 block text-xs md:text-sm font-semibold leading-snug ${s.t}`}>
                  {s.l}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3" data-cta-location="hero">
            <CurriculumCtas />
          </div>
          <p className="mt-3 text-sm text-white/90">
            Or WhatsApp{" "}
            <a
              href={waLink(GDPI.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sunshine underline"
            >
              {WHATSAPP_DISPLAY}
            </a>{" "}
            · replies 10am–midnight IST · no sales calls
          </p>
          <PaymentTrust tone="dark" className="mt-4" />
        </div>
        <div className="relative mx-auto w-full max-w-[28rem]">
          <PassCard />
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = [
    "HR round",
    "Tell me about yourself",
    "Campus placements",
    "Off-campus drives",
    "Job switch",
    "Manager round",
    "Group discussion",
    "Salary & notice period",
    "Written round",
    "STAR answers",
    "Mock interviews",
    "Thank-you email",
  ];
  const run = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((w) => (
        <li
          key={w}
          className="flex items-center gap-5 px-5 font-display text-base md:text-lg font-extrabold uppercase tracking-wider text-ink"
        >
          {w}
          <span className="inline-block h-2.5 w-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-brand to-indigo-pop" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="overflow-hidden bg-gradient-to-r from-[#ffd166] via-sunshine to-[#f4a07a] py-3">
      <div className="brut-marquee">
        {run(false)}
        {run(true)}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------- jump links */

function JumpNav() {
  return (
    <nav
      aria-label="On this page"
      data-jump-links=""
      className="sticky top-16 lg:top-[72px] z-20 border-b border-border bg-white/95 backdrop-blur"
    >
      <div className="container-x flex gap-2 overflow-x-auto py-2.5 no-scrollbar">
        {JUMP.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={(e) => jumpTo(e, l.href)}
            className="shrink-0 rounded-full border border-border px-3.5 py-1.5 font-display text-sm font-bold text-ink/85 transition hover:border-brand hover:text-brand"
          >
            <FeeText text={l.label} />
          </a>
        ))}
      </div>
    </nav>
  );
}

/* ------------------------------------------------------- section header */

function BoldHeader({
  tag,
  title,
  sub,
  invert = false,
}: {
  tag: string;
  title: ReactNode;
  sub?: ReactNode;
  invert?: boolean;
}) {
  return (
    <div className="mb-8 md:mb-12 max-w-4xl">
      <span className={`brut-tag ${invert ? "brut-tag-glass" : ""}`}>{tag}</span>
      <h2
        className={`mt-4 text-[2.6rem] sm:text-5xl md:text-[4.25rem] lg:text-[4.75rem] font-extrabold leading-[0.98] tracking-[-0.02em] ${invert ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>
      {sub && (
        <p
          className={`mt-5 max-w-3xl text-lg md:text-xl leading-relaxed ${invert ? "text-white/90" : "text-ink/85"}`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------ infographic: the map */

function Legend() {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Class types">
      {(Object.keys(CLASS_KIND) as ClassKind[]).map((k) => (
        <li
          key={k}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-display font-bold uppercase tracking-wider text-ink shadow-sm"
        >
          <span className={`inline-block h-3.5 w-3.5 rounded-full ${KIND_STYLE[k].fill}`} />
          {CLASS_KIND[k].label}
        </li>
      ))}
    </ul>
  );
}

type Week = (typeof GDPI_WEEKS)[number];

/** Resting tilt of each card in a mobile deck, so the stack fans a little. */
const DECK_TILT = [-3, 2.5, -2, 3.5, -2.5];
const SWIPE_AT = 70;

/**
 * One week of the map as flashcards.
 *
 * Desktop: the week card + 3 class cards in a grid; click a class card to
 * flip it to what happens in class and what you leave with.
 * Phones: the same four cards stacked as a deck. Swipe the top card away (or
 * use the arrows/dots), tap it to flip. The last card deals the deck again.
 * Positions come in as --m-* variables that only the phone CSS reads.
 * CSS: .deck in src/styles.css.
 */
function WeekDeck({ week: w, wi }: { week: Week; wi: number }) {
  const count = w.classes.length + 1;
  const [active, setActive] = useState(0);
  const [flipped, setFlipped] = useState<boolean[]>(() => w.classes.map(() => false));
  const [dx, setDx] = useState(0);
  const drag = useRef<{ x: number; y: number; on: boolean } | null>(null);
  const swallowClick = useRef(false);

  const go = (i: number) => {
    setActive(((i % count) + count) % count);
    setDx(0);
  };
  const flip = (ci: number) => setFlipped((f) => f.map((v, j) => (j === ci ? !v : v)));
  const phone = () => window.matchMedia("(max-width: 767.98px)").matches;

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!phone() || e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, on: false };
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const g = drag.current;
    if (!g) return;
    const mx = e.clientX - g.x;
    const my = e.clientY - g.y;
    if (!g.on) {
      if (Math.abs(my) > 10 && Math.abs(my) > Math.abs(mx)) {
        drag.current = null; // a page scroll, not a swipe
        return;
      }
      if (Math.abs(mx) < 8) return;
      g.on = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setDx(mx);
  };
  const onPointerEnd = () => {
    const g = drag.current;
    drag.current = null;
    if (!g?.on) return;
    swallowClick.current = true;
    if (dx <= -SWIPE_AT) go(active + 1);
    else if (dx >= SWIPE_AT) go(active - 1);
    else setDx(0);
  };

  const place = (i: number): CSSProperties => {
    const k = i - active;
    const v = (t: string, r: string, s: number, o: number, z: number) =>
      ({
        "--m-t": t,
        "--m-r": r,
        "--m-s": String(s),
        "--m-o": String(o),
        "--m-z": String(z),
      }) as CSSProperties;
    if (k < 0) return v("-135% -2rem", "-20deg", 0.9, 0, i);
    if (k === 0) return v(`${dx}px 0`, `${dx * 0.06}deg`, 1, 1, 20);
    const depth = Math.min(k, 3);
    return v(`0 ${depth * 15}px`, `${DECK_TILT[i]}deg`, 1 - depth * 0.05, 1, 20 - k);
  };
  const cardState = (i: number) => ({
    "data-card": "",
    "data-top": i === active || undefined,
    "data-drag": (i === active && drag.current?.on) || undefined,
  });

  const nowLabel =
    active === 0 ? `Week ${w.week}` : `Class ${String(w.classes[active - 1].n).padStart(2, "0")}`;

  return (
    <div className="deck-wrap">
      <div
        className="deck md:grid md:grid-cols-[13rem_1fr] gap-3 md:gap-4 items-stretch"
        role="group"
        aria-label={`Week ${w.week}: ${w.name}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClickCapture={(e) => {
          if (!swallowClick.current) return;
          swallowClick.current = false;
          e.stopPropagation();
          e.preventDefault();
        }}
      >
        {/* Week card */}
        <div
          {...cardState(0)}
          className="deck-card viz-pop"
          style={{ ...d(wi * 140), ...place(0) }}
        >
          <div className="face g-photo g-tile relative flex h-full flex-col justify-between gap-3 overflow-hidden p-5 md:p-4">
            <SmartImage src={WEEK_PHOTO[wi]} alt="" fill sizes="(min-width: 768px) 13rem, 90vw" />
            <span aria-hidden="true" className={`absolute inset-0 veil-w${w.week}`} />
            <div className="relative">
              <span className="week-kicker">Week</span>
              <p className="week-num" data-n={w.week}>
                {w.week}
              </p>
            </div>
            <div className="relative">
              <p className="font-display text-xl md:text-base font-extrabold text-white leading-tight">
                {w.name}
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-white/90">
                {w.format}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="deck-hit md:hidden"
            aria-label={`Week ${w.week}: next card`}
            onClick={() => go(active + 1)}
          />
        </div>

        {/* Class flashcards */}
        <ol
          className={`deck-classes md:grid ${w.classes.length > 3 ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3"} gap-3 md:gap-4`}
        >
          {w.classes.map((c, ci) => {
            const s = KIND_STYLE[c.kind];
            const num = String(c.n).padStart(2, "0");
            const on = flipped[ci];
            return (
              <li
                key={c.n}
                {...cardState(ci + 1)}
                className="deck-card viz-pop"
                style={{ ...d(wi * 140 + (ci + 1) * 80), ...place(ci + 1) }}
              >
                <div className="flip" data-flipped={on || undefined}>
                  <div
                    className={`face face-front g-tile relative flex flex-col overflow-hidden p-5 ${s.fill}`}
                    aria-hidden={on || undefined}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-6 -bottom-8 brut-num text-[7rem] md:text-[9rem] opacity-[0.14] text-white"
                    >
                      {num}
                    </span>
                    <div className="relative flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-display font-extrabold uppercase tracking-wider text-ink">
                        <Icon name={s.icon} size={13} />
                        {CLASS_KIND[c.kind].short}
                      </span>
                      <span className={`brut-num text-3xl ${s.text}`}>{num}</span>
                    </div>
                    <h3
                      className={`relative mt-3 text-xl font-display font-extrabold leading-snug ${s.text}`}
                    >
                      {c.title}
                    </h3>
                    <p className={`relative mt-1 text-sm font-semibold ${s.sub}`}>{c.line}</p>
                    <div className="relative mt-auto flex items-end justify-between gap-3 pt-4">
                      <p className={`text-xs font-bold uppercase tracking-wider ${s.text}`}>
                        {c.kind === "private" ? "60 min · just you" : "90 min · 6–8 learners"}
                      </p>
                      <span className="flip-chip" aria-hidden="true">
                        <Icon name="refresh" size={13} /> Flip
                      </span>
                    </div>
                  </div>
                  <div
                    className="face face-back brut relative flex flex-col p-5"
                    aria-hidden={!on || undefined}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-display font-extrabold uppercase tracking-wider ${s.fill} ${s.text}`}
                      >
                        <Icon name={s.icon} size={13} />
                        Class {num}
                      </span>
                      <span className="text-[0.7rem] font-extrabold uppercase tracking-wider text-ink/60">
                        In class
                      </span>
                    </div>
                    <ul className="mt-3 space-y-2 md:space-y-1.5">
                      {c.items.map((it) => (
                        <li
                          key={it}
                          className="flex gap-2 text-sm md:text-[0.8rem] font-semibold leading-snug text-ink"
                        >
                          <span className="mt-0.5 shrink-0 text-brand">
                            <Icon name="check" size={14} />
                          </span>
                          {it}
                        </li>
                      ))}
                    </ul>
                    <div className="back-out mt-auto">
                      <p className="text-[0.68rem] font-extrabold uppercase tracking-wider text-ink/70">
                        You leave with
                      </p>
                      <p className="mt-0.5 font-display text-sm font-extrabold leading-snug text-ink">
                        {c.output}
                      </p>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="deck-hit"
                  aria-pressed={on}
                  aria-label={`Class ${c.n}, ${c.title}: ${on ? "show the front" : "flip to see what happens in class"}`}
                  onClick={() => flip(ci)}
                />
              </li>
            );
          })}
        </ol>
      </div>

      {/* Phone controls */}
      <div className="deck-bar md:hidden">
        <button
          type="button"
          className="deck-arrow"
          aria-label="Previous card"
          onClick={() => go(active - 1)}
        >
          <Icon name="caret-left" size={18} />
        </button>
        <div className="flex flex-col items-center gap-1.5">
          <p
            className="text-xs font-extrabold uppercase tracking-wider text-ink"
            aria-live="polite"
          >
            {nowLabel}{" "}
            <span className="text-ink/50">
              · {active + 1}/{count}
            </span>
          </p>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: count }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={i === 0 ? `Week ${w.week} card` : `Class ${w.classes[i - 1].n}`}
                aria-current={active === i || undefined}
                className="swipe-dot"
              />
            ))}
          </div>
        </div>
        <button
          type="button"
          className="deck-arrow deck-arrow-next"
          aria-label={active === count - 1 ? "Deal the week again" : "Next card"}
          onClick={() => go(active + 1)}
        >
          <Icon name={active === count - 1 ? "refresh" : "caret-right"} size={18} />
        </button>
      </div>
    </div>
  );
}

/** Slow-drifting shapes behind the class map: decoration only. */
function MapObjects() {
  return (
    <div className="map-objects" aria-hidden="true">
      <svg className="obj obj-ring" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="obj-g1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#04815b" />
            <stop offset="0.5" stopColor="#0b7f73" />
            <stop offset="1" stopColor="#2f5bea" />
          </linearGradient>
          <linearGradient id="obj-g2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffd166" />
            <stop offset="1" stopColor="#e8735b" />
          </linearGradient>
        </defs>
        <circle
          cx="50"
          cy="50"
          r="38"
          fill="none"
          stroke="url(#obj-g1)"
          strokeWidth="10"
          strokeDasharray="18 10"
        />
      </svg>
      <svg className="obj obj-star" viewBox="0 0 100 100">
        <path d="M50 4 61 39 96 50 61 61 50 96 39 61 4 50 39 39Z" fill="url(#obj-g2)" />
      </svg>
      <svg className="obj obj-squiggle" viewBox="0 0 160 40">
        <path
          d="M4 20c12-16 24-16 36 0s24 16 36 0 24-16 36 0 24 16 36 0"
          fill="none"
          stroke="#e8735b"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </svg>
      <svg className="obj obj-plus" viewBox="0 0 100 100">
        <path d="M38 6h24v32h32v24H62v32H38V62H6V38h32Z" fill="#2f5bea" />
      </svg>
      <svg className="obj obj-dots" viewBox="0 0 100 100">
        {Array.from({ length: 16 }, (_, i) => (
          <circle
            key={i}
            cx={14 + (i % 4) * 24}
            cy={14 + Math.floor(i / 4) * 24}
            r="5"
            fill="#04815b"
          />
        ))}
      </svg>
    </div>
  );
}

function ClassMap() {
  return (
    <section className="section brut-wash relative overflow-hidden" id="map">
      <MapObjects />
      <div className="container-x relative">
        <BoldHeader
          tag="Infographic · the month"
          title={
            <>
              13 classes. 4 weeks. <span className="g-text">One grid.</span>
            </>
          }
          sub="Every class has one job. Week 1 is yours alone; weeks 2–4 are the panel room. Flip any card to see what happens in that class."
        />
        <Legend />
        <p className="deck-hint mt-5" aria-hidden="true">
          <Icon name="refresh" size={14} />
          <span className="md:hidden">Swipe the deck · tap a card to flip</span>
          <span className="hidden md:inline">Click a card to flip it</span>
        </p>
        <VizIn className="mt-5 md:mt-6 space-y-8 md:space-y-4">
          {GDPI_WEEKS.map((w, wi) => (
            <WeekDeck key={w.week} week={w} wi={wi} />
          ))}
        </VizIn>
      </div>
    </section>
  );
}

/* --------------------------------------- infographic: 1:1 → round table */

function GradDefs() {
  return (
    <defs>
      <linearGradient id="gd-seat" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#059669" />
        <stop offset="1" stopColor="#0b7f73" />
      </linearGradient>
      <linearGradient id="gd-sun" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffd166" />
        <stop offset="1" stopColor="#f2a40f" />
      </linearGradient>
      <linearGradient id="gd-ring" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#04815b" />
        <stop offset="0.5" stopColor="#0b7f73" />
        <stop offset="1" stopColor="#2f5bea" />
      </linearGradient>
    </defs>
  );
}

function RoundTable() {
  const cx = 150;
  const cy = 128;
  const r = 92;
  const seats = Array.from({ length: 8 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 8 - Math.PI / 2 + Math.PI / 8;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a), filled: i < 6 };
  });
  return (
    <svg
      viewBox="0 0 300 272"
      className="w-full h-auto"
      role="img"
      aria-label="Group discussion table with 6 to 8 seats and a teacher moderating"
    >
      <GradDefs />
      <circle cx={cx} cy={cy} r={60} fill="#fef4dc" stroke="url(#gd-ring)" strokeWidth={4} />
      <text
        x={cx}
        y={cy - 4}
        textAnchor="middle"
        fontSize="15"
        fontWeight="800"
        fill="#14213d"
        fontFamily="var(--font-display)"
      >
        GD TOPIC
      </text>
      <text x={cx} y={cy + 16} textAnchor="middle" fontSize="12" fontWeight="600" fill="#14213d">
        15 min · scored
      </text>
      {seats.map((s, i) => (
        <g key={i} className="viz-dot" style={d(200 + i * 90)}>
          <circle
            cx={s.x}
            cy={s.y}
            r={18}
            fill={s.filled ? "url(#gd-seat)" : "#ffffff"}
            stroke={s.filled ? "#ffffff" : "#04815b"}
            strokeWidth={s.filled ? 3 : 2.5}
            strokeDasharray={s.filled ? undefined : "5 4"}
          />
          <text
            x={s.x}
            y={s.y + 5}
            textAnchor="middle"
            fontSize="14"
            fontWeight="800"
            fill={s.filled ? "#ffffff" : "#035e43"}
            fontFamily="var(--font-display)"
          >
            {s.filled ? i + 1 : "+"}
          </text>
        </g>
      ))}
      <g className="viz-dot" style={d(1000)}>
        <rect x={cx - 38} y={246} width={76} height={22} rx={11} fill="url(#gd-sun)" />
        <text
          x={cx}
          y={261}
          textAnchor="middle"
          fontSize="11"
          fontWeight="800"
          fill="#14213d"
          fontFamily="var(--font-display)"
        >
          TEACHER
        </text>
      </g>
    </svg>
  );
}

function OneToOne() {
  return (
    <svg
      viewBox="0 0 300 272"
      className="w-full h-auto"
      role="img"
      aria-label="One-to-one session: you and the teacher over your résumé"
    >
      <GradDefs />
      <rect
        x={66}
        y={112}
        width={168}
        height={48}
        rx={14}
        fill="#fef4dc"
        stroke="url(#gd-ring)"
        strokeWidth={3}
      />
      <text
        x={150}
        y={142}
        textAnchor="middle"
        fontSize="13"
        fontWeight="800"
        fill="#14213d"
        fontFamily="var(--font-display)"
      >
        YOUR RÉSUMÉ
      </text>
      <path
        d="M150 94 V110 M150 162 V178"
        stroke="url(#gd-ring)"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <g className="viz-dot" style={d(150)}>
        <circle cx={150} cy={58} r={36} fill="url(#gd-sun)" stroke="#ffffff" strokeWidth={4} />
        <text
          x={150}
          y={63}
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="#14213d"
          fontFamily="var(--font-display)"
        >
          TEACHER
        </text>
      </g>
      <g className="viz-dot" style={d(350)}>
        <circle cx={150} cy={214} r={36} fill="url(#gd-seat)" stroke="#ffffff" strokeWidth={4} />
        <text
          x={150}
          y={219}
          textAnchor="middle"
          fontSize="14"
          fontWeight="800"
          fill="#ffffff"
          fontFamily="var(--font-display)"
        >
          YOU
        </text>
      </g>
    </svg>
  );
}

function Format() {
  const privatePct = ((GDPI.privateClasses * GDPI.privateMinutes) / 60 / GDPI.liveHours) * 100;
  return (
    <section className="section brut-band relative overflow-hidden" id="format">
      <BandPhoto src={IMG.heroClass} />
      <div className="container-x">
        <BoldHeader
          invert
          tag="Infographic · the room"
          title={
            <>
              From <span className="g-text-warm">1</span> to{" "}
              <span className="g-text-warm">6–8</span>.
            </>
          }
          sub="Week 1 the room is you and the teacher. Then it fills up, because a GD needs real voices to compete with."
        />
        <VizIn className="grid lg:grid-cols-[1fr_auto_1fr] gap-6 items-stretch">
          <div className="brut brut-warm p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="brut-tag brut-tag-sun">Week 1 · private</span>
              <span className="brut-num text-2xl text-ink">4 × 60 min</span>
            </div>
            <div className="mx-auto mt-2 max-w-[17rem]">
              <OneToOne />
            </div>
            <p className="text-sm text-ink/85">
              Cold mock, your résumé line by line, your core answers, then a deep review of your
              English and communication. Nobody else in the room, so nothing is generic.
            </p>
          </div>
          <div className="flex items-center justify-center" aria-hidden="true">
            <span className="g-private flex h-16 w-16 rotate-90 items-center justify-center rounded-full text-ink shadow-[0_0_0_8px_rgba(255,255,255,.08),0_18px_36px_-12px_rgba(242,164,15,.8)] lg:rotate-0">
              <Icon name="arrow-right" size={30} />
            </span>
          </div>
          <div className="brut p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="brut-tag">Weeks 2–4 · group</span>
              <span className="brut-num text-2xl g-text">9 × 90 min</span>
            </div>
            <div className="mx-auto mt-2 max-w-[17rem]">
              <RoundTable />
            </div>
            <p className="text-sm text-ink/85">
              6 seats always filled, up to 8. Every learner speaks in every GD and sits in the
              interview hot seat.
            </p>
          </div>
        </VizIn>

        <VizIn className="mt-10 brut p-6 md:p-7">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink/80">
                Total live time
              </p>
              <p className="font-display text-lg font-extrabold text-ink">
                Teacher in the room, live
              </p>
            </div>
            <p className="brut-num text-5xl md:text-6xl g-text">17.5 hrs</p>
          </div>
          <div className="mt-5 flex h-16 gap-1.5 overflow-hidden rounded-2xl">
            <div
              className="viz-bar g-private flex items-center rounded-l-2xl px-4 font-display font-extrabold text-ink"
              style={{ width: `${privatePct}%`, ...d(100) }}
            >
              4 h
            </div>
            <div
              className="viz-bar g-gd flex items-center rounded-r-2xl px-4 font-display font-extrabold text-white"
              style={{ width: `${100 - privatePct}%`, ...d(350) }}
            >
              13.5 h in the GDPI room
            </div>
          </div>
          <div className="mt-2 flex justify-between text-xs font-bold uppercase tracking-wider text-ink/80">
            <span>Private 1:1</span>
            <span>Group · 6–8 learners</span>
          </div>
        </VizIn>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- tracks */

function Tracks() {
  const head = ["g-pi", "g-gd", "g-mock"] as const;
  return (
    <section className="section bg-paper" id="tracks">
      <div className="container-x">
        <BoldHeader
          tag="Who it's for"
          title={
            <>
              Freshers and switchers. <span className="g-text">One room.</span>
            </>
          }
          sub="Most learners are freshers facing placement drives or working people switching jobs. Written rounds, GDs and extempore are shared; the hot seat splits by track, so a fresher is asked about projects and internships, and a switcher about results and notice period."
        />
        <VizIn className="grid md:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_1fr] gap-5 md:gap-6">
          {GDPI_TRACKS.map((t, i) => {
            const main = t.tag === "Main track";
            return (
              <article
                key={t.key}
                className={`viz-pop brut brut-hover flex flex-col overflow-hidden ${main ? "track-main" : "md:col-span-2 lg:col-span-1"}`}
                style={d(i * 110)}
              >
                <div className="g-photo relative flex min-h-[11rem] flex-col justify-end overflow-hidden px-6 py-5">
                  <SmartImage
                    src={TRACK_PHOTO[i]}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                  <span aria-hidden="true" className={`absolute inset-0 ${t.veil}`} />
                  <span className="relative inline-flex self-start rounded-full bg-white/90 px-2.5 py-1 text-xs font-display font-extrabold uppercase tracking-wider text-ink">
                    {t.tag}
                  </span>
                  <h3
                    className={`relative mt-3 font-extrabold text-white ${main ? "text-[1.7rem]" : "text-2xl"}`}
                  >
                    {t.title}
                  </h3>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm text-ink/85">{t.who}</p>
                  <p className="mt-4 font-display text-xs font-extrabold uppercase tracking-wider text-brand-deep">
                    The panel asks
                  </p>
                  <ul className="mt-2 space-y-2.5">
                    {t.asks.map((a) => (
                      <li
                        key={a}
                        className="flex items-start gap-2.5 text-sm font-semibold text-ink"
                      >
                        <span
                          className={`mt-1 inline-block h-3 w-3 shrink-0 rounded-full ${head[i]}`}
                        />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </VizIn>
        <div className="mt-10 grid md:grid-cols-[1.1fr_1fr] gap-8 items-center">
          <div className="brut overflow-hidden">
            <SmartImage
              src={IMG.groupClass}
              alt="Learners in a live online group class"
              className="h-64 md:h-80 w-full"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
          <div>
            <p className="font-display text-3xl md:text-4xl font-extrabold text-ink leading-tight">
              Mixed batch. <span className="g-text">Split hot seat.</span>
            </p>
            <p className="mt-3 text-ink/85">
              Mixed tracks make GDs better: a final-year student heading for a placement drive and a
              sales executive switching jobs argue the same topic from different sides. When the
              interview starts, the questions come from your own résumé.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------- infographic: scorecard */

function ScoreRows({ rows, fill }: { rows: readonly { k: string; d: string }[]; fill: string }) {
  return (
    <ul className="mt-2 divide-y divide-border">
      {rows.map((r, i) => (
        <li key={r.k} className="grid grid-cols-[1fr_auto] items-center gap-3 py-3.5">
          <div>
            <p className="font-display text-lg font-extrabold text-ink">{r.k}</p>
            <p className="text-sm text-ink/80">{r.d}</p>
          </div>
          <div className="flex gap-1" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((n) => (
              <span
                key={n}
                className={`viz-pop h-5 w-5 rounded-md ${n <= 5 - (i % 3) ? fill : "bg-muted ring-1 ring-inset ring-border"}`}
                style={d(i * 90 + n * 50)}
              />
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Scorecard() {
  return (
    <section className="section bg-white" id="scorecard">
      <div className="container-x">
        <BoldHeader
          tag="Infographic · how you're marked"
          title={
            <>
              Same scorecard, <span className="g-text">every class.</span>
            </>
          }
          sub="Each group round and each mock interview is marked 1–5 on the same five lines. Week 4 is marked on the same sheet as week 2, so you can see what changed."
        />
        <VizIn className="grid md:grid-cols-2 gap-6">
          <div className="brut p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="brut-tag">
                <Icon name="messages" size={13} /> GD scorecard
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-ink/80">
                1–5 each
              </span>
            </div>
            <ScoreRows rows={GDPI_SCORECARD.gd} fill="g-gd" />
          </div>
          <div className="brut p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="brut-tag">
                <Icon name="mic" size={13} /> PI scorecard
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-ink/80">
                1–5 each
              </span>
            </div>
            <ScoreRows rows={GDPI_SCORECARD.pi} fill="g-pi" />
          </div>
        </VizIn>
        <p className="mt-4 text-sm text-ink/80">
          The filled boxes show what a filled-in sheet looks like. They are not a learner's score.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------- infographic: count back */

function CountBack() {
  const steps = [
    { day: "Day 1", t: "Join", s: "Private class 1 · cold mock", c: "g-private", txt: "text-ink" },
    {
      day: "Day 1–7",
      t: "Private week",
      s: "Question bank + core answers",
      c: "g-private",
      txt: "text-ink",
    },
    { day: "Day 8–21", t: "HR · GD · written", s: "6 group classes", c: "g-gd", txt: "text-white" },
    { day: "Day 22–28", t: "Full mocks", s: "Recorded panels + kit", c: "g-mock", txt: "text-ink" },
    { day: "Day 29+", t: "Your interview", s: "Walk in rehearsed", c: "g-pi", txt: "text-white" },
  ];
  return (
    <section className="section brut-wash" id="when">
      <div className="container-x">
        <BoldHeader
          tag="Infographic · when to join"
          title={
            <>
              Count back <span className="g-text">4 weeks</span> from your interview.
            </>
          }
          sub="Start when you start applying or a placement drive is announced: job-switch interviews often come within 1–2 weeks of applying. Interview sooner than 4 weeks? Ask on WhatsApp before you pay."
        />
        <VizIn className="brut p-2 md:p-2.5">
          <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2">
            {steps.map((s, i) => (
              <li
                key={s.day}
                className={`viz-pop relative rounded-[1.1rem] p-5 ${s.c}`}
                style={d(i * 120)}
              >
                <p
                  className={`font-display text-xs font-extrabold uppercase tracking-wider ${s.txt}`}
                >
                  {s.day}
                </p>
                <p className={`mt-2 brut-num text-[1.7rem] ${s.txt}`}>{s.t}</p>
                <p className={`mt-2 text-sm font-semibold ${s.txt}`}>{s.s}</p>
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-md lg:flex"
                  >
                    <Icon name="arrow-right" size={14} />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </VizIn>
      </div>
    </section>
  );
}

/* ---------------------------------------------- infographic: fee slip */

/* --------------------------------------- infographic: rounds by exam */

const ROUND_COLS: { kind: ClassKind; label: string; short: string }[] = [
  { kind: "wat", label: "Written test", short: "Written" },
  { kind: "gd", label: "GD / group exercise", short: "GD" },
  { kind: "pi", label: "Interview", short: "Interview" },
];

const ROUND_GROUPS = [
  {
    track: "jobs",
    label: "Private-company hiring",
    icon: "trend",
    tone: "round-group-jobs",
    photo: IMG.womanOffice,
    veil: "veil-coral",
  },
  {
    track: "other",
    label: "Also helps with",
    icon: "compass",
    tone: "round-group-other",
    photo: IMG.graduation,
    veil: "veil-navy",
  },
] as const;

/** Group header in the official look: a site photo under the track's veil. */
function RoundBand({ g }: { g: (typeof ROUND_GROUPS)[number] }) {
  return (
    <span className="round-band g-photo">
      <SmartImage src={g.photo} alt="" fill sizes="(min-width: 768px) 70vw, 100vw" />
      <span aria-hidden="true" className={`absolute inset-0 ${g.veil}`} />
      <span className="relative inline-flex items-center gap-2 text-white">
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-white/20">
          <Icon name={g.icon} size={16} />
        </span>
        {g.label}
      </span>
    </span>
  );
}

/** A filled round pill, or a dashed empty slot when the exam has no such round. */
function RoundPill({ kind, on, delay }: { kind: ClassKind; on: boolean; delay: number }) {
  const col = ROUND_COLS.find((c) => c.kind === kind)!;
  const s = KIND_STYLE[kind];
  if (!on)
    return (
      <span className="round-pill round-pill-off">
        <span aria-hidden="true">{col.short}</span>
        <span className="sr-only">{col.label}: not held</span>
      </span>
    );
  return (
    <span className={`viz-dot round-pill ${s.fill}`} style={d(delay)}>
      <Icon name={s.icon} size={15} />
      <span aria-hidden="true">{col.short}</span>
      <span className="sr-only">{col.label}: yes</span>
    </span>
  );
}

/** Which second round each exam runs, as a colour matrix. Data: GDPI_ROUNDS. */
function Rounds() {
  return (
    <section className="section bg-white" id="rounds">
      <div className="container-x">
        <BoldHeader
          tag="Infographic · your rounds"
          title={
            <>
              Know your round. <span className="g-text">Train for that one.</span>
            </>
          }
          sub="Private-company hiring usually ends in manager and HR interviews, often after a written test and a GD in campus and mass-hiring drives. Job switchers mostly go straight to the interviews. The course trains all three rounds, and gives the interview the most time."
        />
        {/* Colour key for the phone cards; the table has coloured headers. */}
        <ul className="mb-5 flex flex-wrap gap-2 md:hidden" aria-label="Round types">
          {ROUND_COLS.map((c) => (
            <li
              key={c.kind}
              className={`round-key ${KIND_STYLE[c.kind].fill} ${KIND_STYLE[c.kind].text}`}
            >
              <Icon name={KIND_STYLE[c.kind].icon} size={15} /> {c.label}
            </li>
          ))}
        </ul>

        {/* Tablet and desktop: a matrix. */}
        <VizIn className="brut overflow-hidden hidden md:block">
          <table className="w-full text-left">
            <caption className="sr-only">Rounds in private-company hiring, by route</caption>
            <thead>
              <tr className="round-headrow">
                <th
                  scope="col"
                  className="p-4 md:p-5 font-display text-xs font-extrabold uppercase tracking-wider text-ink/70"
                >
                  Hiring route
                </th>
                {ROUND_COLS.map((c) => (
                  <th key={c.kind} scope="col" className="p-3 text-center">
                    <span
                      className={`round-head ${KIND_STYLE[c.kind].fill} ${KIND_STYLE[c.kind].text}`}
                    >
                      <Icon name={KIND_STYLE[c.kind].icon} size={14} /> {c.label}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            {ROUND_GROUPS.map((g) => (
              <tbody key={g.track} className={g.tone}>
                <tr>
                  <th scope="colgroup" colSpan={4} className="p-0">
                    <RoundBand g={g} />
                  </th>
                </tr>
                {GDPI_ROUNDS.filter((r) => r.track === g.track).map((r, i) => (
                  <tr key={r.who} className="round-row">
                    <th scope="row" className="p-4 md:px-5 align-top font-normal">
                      <span className="block font-display text-base md:text-lg font-extrabold text-ink">
                        {r.who}
                      </span>
                      <span className="mt-0.5 block text-sm text-ink/80">{r.note}</span>
                      <span className="round-when">
                        <Icon name="calendar" size={12} /> {r.when}
                      </span>
                    </th>
                    {ROUND_COLS.map((c, ci) => (
                      <td key={c.kind} className="p-3 text-center align-middle">
                        <RoundPill
                          kind={c.kind}
                          on={r.rounds.includes(c.kind)}
                          delay={i * 70 + ci * 40}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </VizIn>

        {/* Phones: one card per exam, no sideways scroll. */}
        <VizIn className="grid gap-3 md:hidden">
          {ROUND_GROUPS.map((g) => (
            <div key={g.track} className={`grid gap-3 ${g.tone}`}>
              <p className="overflow-hidden rounded-2xl">
                <RoundBand g={g} />
              </p>
              {GDPI_ROUNDS.filter((r) => r.track === g.track).map((r, i) => (
                <article key={r.who} className="viz-pop brut round-card p-4" style={d(i * 70)}>
                  <h3 className="font-display text-lg font-extrabold text-ink">{r.who}</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {ROUND_COLS.map((c, ci) => (
                      <RoundPill
                        key={c.kind}
                        kind={c.kind}
                        on={r.rounds.includes(c.kind)}
                        delay={i * 70 + ci * 40}
                      />
                    ))}
                  </div>
                  <p className="mt-2 text-sm text-ink/80">{r.note}</p>
                  <p className="round-when">
                    <Icon name="calendar" size={12} /> {r.when}
                  </p>
                </article>
              ))}
            </div>
          ))}
        </VizIn>
        <p className="mt-4 text-sm text-ink/75">
          The usual shape, not one employer's rules: the recruiter's mail is the final word. We
          train how you answer in English, not technical or subject content.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------ infographic: interview answers */

/** The usual order of private-company rounds, with the steps each lane sits. */
const FLOW: { k: string; kind: ClassKind; fresher: boolean; switcher: boolean }[] = [
  { k: "Test", kind: "wat", fresher: true, switcher: false },
  { k: "GD", kind: "gd", fresher: true, switcher: false },
  { k: "Manager", kind: "pi", fresher: true, switcher: true },
  { k: "HR", kind: "mock", fresher: true, switcher: true },
  { k: "Offer", kind: "private", fresher: true, switcher: true },
];

function VizRoundsFlow() {
  const lanes = [
    { k: "Freshers", on: (f: (typeof FLOW)[number]) => f.fresher },
    { k: "Job switchers", on: (f: (typeof FLOW)[number]) => f.switcher },
  ];
  return (
    <figure className="guide-viz">
      {lanes.map((l, li) => (
        <div key={l.k} className="guide-lane">
          <p className="guide-lane-k">{l.k}</p>
          <ol className="guide-chain" aria-label={`${l.k}: usual rounds`}>
            {FLOW.map((f, i) =>
              l.on(f) ? (
                <li
                  key={f.k}
                  className={`viz-pop ${KIND_STYLE[f.kind].fill} ${KIND_STYLE[f.kind].text}`}
                  style={d(li * 200 + i * 70)}
                >
                  {f.k}
                </li>
              ) : (
                <li key={f.k} className="is-off">
                  <span aria-hidden="true">{f.k}</span>
                  <span className="sr-only">{f.k}: usually skipped</span>
                </li>
              ),
            )}
          </ol>
        </div>
      ))}
      <figcaption>Usual order. Each employer sets its own.</figcaption>
    </figure>
  );
}

/** A segmented bar: parts of one answer, sized by share of the time. */
function TimeBar({
  parts,
  caption,
}: {
  parts: { k: string; v: string; w: number; d: string; kind: ClassKind }[];
  caption: string;
}) {
  return (
    <figure className="guide-viz">
      <div className="guide-bar">
        {parts.map((p, i) => (
          <div
            key={p.k}
            className={`viz-bar ${KIND_STYLE[p.kind].fill} ${KIND_STYLE[p.kind].text}`}
            style={{ width: `${p.w}%`, ...d(i * 120) }}
          >
            <span className="font-display font-extrabold">{p.k}</span>
            <span className="text-[0.7rem] font-bold opacity-90">{p.v}</span>
          </div>
        ))}
      </div>
      <dl className="guide-legend">
        {parts.map((p) => (
          <div key={p.k}>
            <dt>
              <span className={`guide-sw ${KIND_STYLE[p.kind].fill}`} aria-hidden="true" />
              {p.k}
            </dt>
            <dd>{p.d}</dd>
          </div>
        ))}
      </dl>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function VizIntro() {
  return (
    <TimeBar
      caption="A 90-second answer, by part"
      parts={[
        { k: "Present", v: "~20 s", w: 24, d: "Who you are now, in one line", kind: "private" },
        { k: "Past", v: "~45 s", w: 48, d: "Two proofs, with numbers", kind: "gd" },
        { k: "Future", v: "~25 s", w: 28, d: "Why this role is next", kind: "pi" },
      ]}
    />
  );
}

function VizStar() {
  return (
    <TimeBar
      caption="Share of a 2-minute answer"
      parts={[
        { k: "S", v: "15%", w: 15, d: "Situation: the context", kind: "wat" },
        { k: "T", v: "15%", w: 15, d: "Task: what you had to do", kind: "private" },
        { k: "A", v: "50%", w: 50, d: "Action: what you did", kind: "gd" },
        { k: "R", v: "20%", w: 20, d: "Result: what changed", kind: "pi" },
      ]}
    />
  );
}

const HR_GROUPS: { k: string; kind: ClassKind; qs: string[] }[] = [
  {
    k: "About you",
    kind: "private",
    qs: ["Tell me about yourself", "Your strengths", "Your weaknesses"],
  },
  {
    k: "The job",
    kind: "gd",
    qs: ["Why this company?", "Why this role?", "Why should we hire you?", "Five years from now?"],
  },
  { k: "The hard one", kind: "wat", qs: ["Why are you leaving, or the gap?"] },
  { k: "Money and close", kind: "pi", qs: ["Salary expectations", "Any questions for us?"] },
];

function VizHr() {
  let n = 0;
  return (
    <figure className="guide-viz">
      <div className="grid gap-2.5 sm:grid-cols-2">
        {HR_GROUPS.map((g) => (
          <div key={g.k} className="guide-group">
            <p className={`guide-group-head ${KIND_STYLE[g.kind].fill} ${KIND_STYLE[g.kind].text}`}>
              <Icon name={KIND_STYLE[g.kind].icon} size={13} /> {g.k}
            </p>
            <ol className="guide-qs" start={n + 1}>
              {g.qs.map((q) => {
                n += 1;
                return <li key={q}>{q}</li>;
              })}
            </ol>
          </div>
        ))}
      </div>
      <figcaption>The ten that come up most, in four groups</figcaption>
    </figure>
  );
}

const GUIDE_VIZ = { rounds: VizRoundsFlow, intro: VizIntro, star: VizStar, hr: VizHr } as const;

const INTERVIEW_GUIDES = [
  {
    to: "/english-for-campus-placements-india",
    label: "English for campus placements",
    icon: "users",
  },
  {
    to: "/spoken-english-for-freshers-india",
    label: "Spoken English for freshers",
    icon: "school",
  },
  {
    to: "/english-for-it-professionals-india",
    label: "English for IT professionals",
    icon: "computer",
  },
] as const;

/**
 * Answer-first interview guide: the questions job seekers search for and ask
 * assistants, each answered in full beside a diagram. In the page's FAQPage
 * JSON-LD and llms output (GDPI_GUIDE_FAQS), so the text matches everywhere.
 */
function InterviewGuide() {
  return (
    <section className="section brut-wash" id="interview-guide">
      <div className="container-x">
        <BoldHeader
          tag="Infographic · job interview answers"
          title={
            <>
              The answers interviewers want, <span className="g-text">drawn.</span>
            </>
          }
          sub="Four questions every fresher and job switcher asks before an interview, answered in full. These are the shapes we drill in class, on your own résumé."
        />
        <div className="grid gap-4 md:grid-cols-2 md:items-start">
          {GDPI_GUIDE_FAQS.map((f, i) => (
            <DiagramFaqCard
              key={f.q}
              q={f.q}
              a={f.a}
              Viz={GUIDE_VIZ[f.viz]}
              i={i}
              prefix="guide-faq"
              level="h3"
            />
          ))}
        </div>
        <nav aria-label="Interview guides" className="mt-6 flex flex-wrap items-center gap-2">
          <span className="font-display text-sm font-extrabold uppercase tracking-wider text-ink/75">
            Read next
          </span>
          {INTERVIEW_GUIDES.map((g) => (
            <Link
              key={g.to}
              to={g.to}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-1.5 font-display text-sm font-bold text-ink/85 transition hover:border-brand hover:text-brand"
            >
              <Icon name={g.icon} size={14} /> {g.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

/* -------------------------------------------------- what you get, counted */

/** Colour and icon per count, in GDPI_COUNTS order. */
const COUNT_STYLE: { kind: ClassKind; icon: IconName }[] = [
  { kind: "pi", icon: "video" },
  { kind: "wat", icon: "pen" },
  { kind: "gd", icon: "messages" },
  { kind: "mock", icon: "speak" },
  { kind: "private", icon: "user" },
];

/** Rounds you sit and get marked on (the hours of one-to-one are not a round). */
const COUNT_ROUNDS = GDPI_COUNTS.slice(0, 4).reduce((n, c) => n + Number(c.n), 0);

function Counts() {
  return (
    <section className="section brut-wash" id="counts">
      <div className="container-x">
        <BoldHeader
          tag="Counted, per learner"
          title={
            <>
              Not “unlimited”. <span className="g-text">Counted.</span>
            </>
          }
          sub="Interview programmes are sold by the number of mocks. Here is ours, for one learner, in one month."
        />
        <VizIn className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
          {GDPI_COUNTS.map((c, i) => {
            const st = COUNT_STYLE[i] ?? COUNT_STYLE[0];
            const lead = i === 0;
            const s = lead ? KIND_STYLE.gd : KIND_STYLE[st.kind];
            return (
              <div
                key={c.t}
                className={`viz-pop brut-hover g-tile count-tile ${
                  lead ? "g-photo col-span-2 md:col-span-1" : s.fill
                }`}
                style={d(i * 90)}
              >
                {lead ? (
                  <>
                    <SmartImage
                      src={IMG.interview}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 20vw, 100vw"
                    />
                    <span aria-hidden="true" className="absolute inset-0 z-[-1] veil-count" />
                  </>
                ) : null}
                <span aria-hidden="true" className="count-ghost">
                  <Icon name={st.icon} size={130} />
                </span>
                <span aria-hidden="true" className="count-icon">
                  <Icon name={st.icon} size={20} />
                </span>
                <p className={`mt-4 brut-num text-5xl md:text-6xl ${s.text}`}>{c.n}</p>
                <p className={`mt-2 font-display font-extrabold leading-snug ${s.text}`}>{c.t}</p>
                <p className={`mt-1 text-sm font-medium ${s.sub}`}>{c.d}</p>
              </div>
            );
          })}
        </VizIn>
        {/* The month as one bar: each round coloured by type. */}
        <VizIn className="brut g-photo relative mt-4 md:mt-5 overflow-hidden p-4 md:p-5">
          <BandPhoto src={IMG.groupClass} />
          <div className="relative z-10 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="font-display font-extrabold text-white">
              <span className="brut-num text-3xl text-sunshine">{COUNT_ROUNDS}</span> recorded,
              marked rounds + 4 hours one-to-one
            </p>
            <p className="text-sm font-semibold text-white/90">
              <FeeText text="In 30 days · ₹4,999 · no admission fee" />
            </p>
          </div>
          <div className="count-bar relative z-10 mt-3" aria-hidden="true">
            {GDPI_COUNTS.slice(0, 4).flatMap((c, i) =>
              Array.from({ length: Number(c.n) }, (_, k) => (
                <span
                  key={`${i}-${k}`}
                  className={`viz-pop ${KIND_STYLE[COUNT_STYLE[i].kind].fill}`}
                  style={d(200 + (i * 4 + k) * 45)}
                />
              )),
            )}
          </div>
        </VizIn>
      </div>
    </section>
  );
}

/* ------------------------------------------- price guide: chart + FAQs */

const MARKET_MAX = 30000;
const pct = (v: number) => `${(v / MARKET_MAX) * 100}%`;
/** Bars this share of the axis or wider print their price inside. */
const INSIDE_AT = 0.25;

/** Short chart labels, keyed by GDPI_MARKET[].k. */
const MARKET_SHORT: Record<string, string> = {
  "AI mock-interview apps": "AI mock apps",
  "A single mock interview": "One mock interview",
  "Multi-mock GD-PI packages": "Multi-mock packages",
  "Premium and one-to-one programmes": "Premium 1:1",
};

const PRICE_GUIDES = [
  {
    to: "/english-for-campus-placements-india",
    label: "English for campus placements",
    icon: "users",
  },
  {
    to: "/spoken-english-for-freshers-india",
    label: "Spoken English for freshers",
    icon: "school",
  },
  { to: "/english-class-fees-india", label: "English class fees in India", icon: "rupee" },
  {
    to: "/before-you-pay-spoken-english-course",
    label: "Before you pay for any course",
    icon: "check",
  },
] as const;

/** One compact chart: every band on a ₹0–₹30,000 axis, our fee as a gold line. */
function MarketChart() {
  const fee = GDPI.fee;
  const rows = [...GDPI_MARKET].sort((a, b) => a.lo - b.lo);
  return (
    <VizIn className="brut market-card p-4 md:p-6">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-display font-extrabold text-ink">Price bands, ₹0–₹30,000</p>
        <p className="market-legend" aria-hidden="true">
          <span className="is-under">Less than ours</span>
          <span className="is-over">More than ours</span>
          <span className="is-ours">₹4,999</span>
        </p>
      </div>
      <ul
        className="market-chart"
        aria-label="Price ranges for GDPI and interview preparation in India"
        style={{ "--ours": pct(fee) } as CSSProperties}
      >
        <li className="market-row market-ours">
          <div className="market-label">
            <span className="inline-flex items-center gap-1.5 font-display font-extrabold text-[#8a4a00]">
              <Icon name="star" size={13} filled /> This course
            </span>
            <span className="text-xs font-semibold text-[#8a4a00]">taxes included</span>
          </div>
          <div className="market-track" aria-hidden="true">
            <span className="market-pin" style={{ left: pct(fee) }}>
              ₹4,999
            </span>
          </div>
          <span className="sr-only">₹4,999 inclusive of taxes</span>
        </li>
        {rows.map((m, i) => {
          const under = m.hi < fee;
          const inside = (m.hi - m.lo) / MARKET_MAX >= INSIDE_AT;
          const value = under ? m.v : `${m.v} · ${(m.lo / fee).toFixed(1)}×+`;
          return (
            <li key={m.k} className={`market-row ${under ? "is-under" : "is-over"}`}>
              <div className="market-label">
                <span className="font-display font-extrabold text-ink">
                  {MARKET_SHORT[m.k] ?? m.k}
                </span>
                <span className="text-xs font-medium text-ink/70">
                  {m.note}
                  {inside ? (
                    <span className="md:hidden font-extrabold text-coral-deep"> · {value}</span>
                  ) : null}
                </span>
              </div>
              <div className="market-track" aria-hidden="true">
                <span
                  className="viz-bar market-bar"
                  style={{
                    left: pct(m.lo),
                    width: `max(0.6rem, ${pct(m.hi - m.lo)})`,
                    ...d(i * 90),
                  }}
                >
                  {inside ? (
                    <span className="market-val is-in hidden md:inline">{value}</span>
                  ) : null}
                </span>
                {inside ? null : (
                  <span className="market-val" style={{ left: `calc(${pct(m.hi)} + 0.45rem)` }}>
                    {value}
                  </span>
                )}
              </div>
              <span className="sr-only">
                {m.k}: {m.v}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="market-axis" aria-hidden="true">
        {[0, 5000, 10000, 15000, 20000, 25000, 30000].map((v) => (
          <span key={v} style={{ left: pct(v) }}>
            {v === 0 ? "₹0" : `₹${v / 1000}k`}
          </span>
        ))}
      </div>
    </VizIn>
  );
}

/** Price staircase: each band's starting price, ours in gold. */
function VizLadder() {
  const steps = [
    ...GDPI_MARKET.map((m) => ({ k: MARKET_SHORT[m.k] ?? m.k, lo: m.lo, ours: false })),
    { k: "This course", lo: GDPI.fee, ours: true },
  ].sort((a, b) => a.lo - b.lo);
  return (
    <div className="faq-ladder" aria-hidden="true">
      {steps.map((s, i) => (
        <div
          key={s.k}
          className={`faq-step ${s.ours ? "is-ours" : s.lo < GDPI.fee ? "is-under" : "is-over"}`}
        >
          <span className="faq-step-val">₹{s.lo.toLocaleString("en-IN")}</span>
          <span
            className="viz-col faq-step-bar"
            style={{ height: `${18 + Math.sqrt(s.lo / MARKET_MAX) * 82}%`, ...d(i * 70) }}
          />
          <span className="faq-step-k">{s.k}</span>
        </div>
      ))}
    </div>
  );
}

/** Per-unit price tiles, and our per-round price against one bought mock. */
function VizUnit() {
  // Calm: two pale brand tiles; the per-round price in sunshine, matching its pin below.
  const tiles = [
    { v: GDPI.perClass, k: "per live class", tone: "unit-tile" },
    { v: GDPI_PER_HOUR, k: "per live hour", tone: "unit-tile" },
    { v: GDPI_PER_ROUND, k: "per marked round", tone: "unit-tile is-key" },
  ];
  const max = 1000;
  return (
    <div aria-hidden="true">
      <div className="grid grid-cols-3 gap-2">
        {tiles.map((t, i) => (
          <div key={t.k} className={`viz-pop ${t.tone}`} style={d(i * 80)}>
            <p className="unit-num brut-num text-2xl">₹{t.v}</p>
            <p className="unit-k text-xs font-bold leading-tight">{t.k}</p>
          </div>
        ))}
      </div>
      <div className="faq-unit-track mt-3">
        <span
          className="viz-bar faq-unit-range"
          style={{ left: `${(399 / max) * 100}%`, width: `${((999 - 399) / max) * 100}%` }}
        >
          One mock bought alone: ₹399–₹999
        </span>
        <span className="faq-unit-pin" style={{ left: `${(GDPI_PER_ROUND / max) * 100}%` }}>
          ₹{GDPI_PER_ROUND}
        </span>
      </div>
    </div>
  );
}

/** Quoted price + 18% GST against our all-in fee. */
function VizGst() {
  const base = 5999;
  const gst = Math.round(base * 0.18);
  const max = base + gst;
  const w = (v: number) => `${(v / max) * 100}%`;
  return (
    <div className="grid gap-2.5" aria-hidden="true">
      <div>
        <p className="text-xs font-bold text-ink/75">A ₹5,999 package, quoted before GST</p>
        <div className="faq-gst-row">
          <span className="viz-bar faq-gst-base" style={{ width: w(base) }}>
            ₹5,999
          </span>
          <span className="viz-bar faq-gst-tax" style={{ width: w(gst), ...d(300) }}>
            +₹{gst.toLocaleString("en-IN")}
          </span>
        </div>
        <p className="mt-1 text-right text-xs font-extrabold text-coral-deep">
          ₹{max.toLocaleString("en-IN")} at checkout
        </p>
      </div>
      <div>
        <p className="text-xs font-bold text-ink/75">GDPI Preparation</p>
        <div className="faq-gst-row">
          <span className="viz-bar faq-gst-ours" style={{ width: w(GDPI.fee), ...d(150) }}>
            ₹4,999 · taxes in
          </span>
        </div>
      </div>
    </div>
  );
}

const COVERS = {
  cols: ["AI app", "One mock", "This course"],
  rows: [
    { k: "Human panel", v: [false, true, true] },
    { k: "Group discussion", v: [false, false, true] },
    { k: "Written round marked by a teacher", v: [false, false, true] },
    { k: "Questions from your own form", v: [false, true, true] },
  ],
};

/** What each option covers, as a small tick matrix. */
function VizCovers() {
  return (
    <table className="faq-covers w-full text-left text-xs" aria-hidden="true">
      <thead>
        <tr>
          <th />
          {COVERS.cols.map((c, i) => (
            <th key={c} className={i === 2 ? "is-ours" : undefined}>
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {COVERS.rows.map((r, ri) => (
          <tr key={r.k}>
            <th scope="row">{r.k}</th>
            {r.v.map((on, ci) => (
              <td key={ci}>
                <span
                  className={`viz-dot faq-tick ${on ? (ci === 2 ? "is-ours" : "is-on") : "is-off"}`}
                  style={d(ri * 60 + ci * 40)}
                >
                  <Icon name={on ? "check" : "x-circle"} size={15} />
                </span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const PRICE_VIZ = { ladder: VizLadder, unit: VizUnit, gst: VizGst, covers: VizCovers } as const;

/**
 * One question answered beside a small diagram (price questions, interview
 * answers). Desktop: always open. Phones: an accordion whose closed state
 * still shows the top of the answer, fading out, so the card reads as a
 * preview rather than a bare question. The answer is always in the DOM, so the
 * FAQPage JSON-LD stays matched to visible text for crawlers.
 */
function DiagramFaqCard({
  q,
  a,
  Viz,
  i,
  prefix,
  level = "h5",
}: {
  q: string;
  a: string;
  Viz: () => ReactNode;
  i: number;
  prefix: string;
  level?: "h3" | "h5";
}) {
  const phone = usePhone();
  const [open, setOpen] = useState(i === 0);
  const shut = phone && !open;
  const bodyId = `${prefix}-body-${i}`;
  const H = level;
  const inner = (
    <>
      <span className="flex items-start gap-2.5">
        <span className="price-faq-num" aria-hidden="true">
          {i + 1}
        </span>
        <span className="font-display font-extrabold leading-snug text-ink">{q}</span>
      </span>
      {phone ? (
        <Icon
          name="caret-right"
          size={16}
          className={`mt-1 shrink-0 text-brand-deep transition-transform duration-300 ${open ? "-rotate-90" : "rotate-90"}`}
        />
      ) : null}
    </>
  );
  return (
    <article id={faqAnchor(q)} className={`price-faq ${shut ? "is-shut" : ""}`}>
      <H className="text-base">
        {phone ? (
          <button
            type="button"
            className="price-faq-head w-full text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-brand/30"
            aria-expanded={open}
            aria-controls={bodyId}
            onClick={() => setOpen((o) => !o)}
          >
            {inner}
          </button>
        ) : (
          <span className="price-faq-head">{inner}</span>
        )}
      </H>
      <div id={bodyId} className="price-faq-body">
        <div className="p-4 pt-3">
          <VizIn>
            <Viz />
          </VizIn>
          <p className="mt-3 text-sm leading-relaxed text-ink/85">{a}</p>
        </div>
      </div>
      {shut ? (
        <button
          type="button"
          className="price-faq-more"
          aria-expanded={false}
          aria-controls={bodyId}
          onClick={() => setOpen(true)}
        >
          Read the answer <Icon name="caret-right" size={14} className="rotate-90" />
        </button>
      ) : null}
    </article>
  );
}

/**
 * Price guide, answer-first like the guide pages: a short answer, one chart,
 * then the price questions with a small chart each. The questions are in the
 * page's FAQPage JSON-LD (src/lib/seo.ts), so they are visible here in full.
 */
function PriceGuide() {
  return (
    <div className="mt-14 md:mt-20" id="price-guide">
      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr] lg:items-end">
        <div>
          <span className="brut-tag">Price guide · checked {GDPI_MARKET_CHECKED}</span>
          <h3 className="mt-4 text-4xl md:text-5xl font-extrabold leading-[1.02] tracking-[-0.02em] text-ink">
            What interview prep costs <span className="g-text">in India</span>
          </h3>
          <p className="mt-2 text-ink/80">
            Public prices from providers&apos; own pages. Bands, not brands.
            <MarketCopy
              inr={null}
              usd={
                <>
                  {" "}
                  These are rupee prices for learners in India. Outside India this course is{" "}
                  <GdpiIntlFee />.
                </>
              }
            />
          </p>
        </div>
        {/* Official look: gradient frame with a site photo beside the answer. */}
        <div className="brut grid overflow-hidden sm:grid-cols-[9rem_1fr]">
          <div className="g-photo relative min-h-[6.5rem]">
            <BandPhoto src={IMG.heroGrad} soft />
            <div className="relative z-10 flex h-full flex-col justify-end p-4">
              <p className="brut-num text-3xl text-white">₹4,999</p>
              <p className="text-xs font-bold text-white">taxes included</p>
            </div>
          </div>
          <div className="p-4 md:p-5">
            <p className="font-display text-xs font-extrabold uppercase tracking-[0.14em] text-brand-deep">
              Short answer
            </p>
            <p className="mt-1.5 font-medium leading-relaxed text-ink">
              From ₹99 for an AI mock app to about ₹30,000 for premium one-to-one. Multi-mock
              packages run ₹5,999–₹17,999. GDPI Preparation is ₹4,999 with taxes, for 15 marked
              rounds and 4 hours one-to-one.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <MarketChart />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_17rem]">
        <div>
          <h4 className="font-display text-2xl md:text-3xl font-extrabold text-ink">
            Price questions
          </h4>
          <div className="mt-3 grid gap-3 md:grid-cols-2 md:items-start">
            {GDPI_PRICE_FAQS.map((f, i) => (
              <DiagramFaqCard
                key={f.q}
                q={f.q}
                a={f.a}
                Viz={PRICE_VIZ[f.viz]}
                i={i}
                prefix="price-faq"
              />
            ))}
          </div>
        </div>
        <nav aria-label="Related guides" className="price-guides g-gd g-tile">
          <p className="inline-flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-wider text-white">
            <Icon name="book" size={16} />
            Read the guides
          </p>
          <ul className="mt-3 grid gap-2">
            {PRICE_GUIDES.map((g) => (
              <li key={g.to}>
                <Link to={g.to} className="price-guide-link">
                  <span className="price-guide-icon" aria-hidden="true">
                    <Icon name={g.icon} size={16} />
                  </span>
                  <span className="min-w-0 flex-1">{g.label}</span>
                  <Icon name="arrow-right" size={14} className="shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- fee */

const FEE_LINE_STYLE: { icon: IconName; kind: ClassKind }[] = [
  { icon: "shield", kind: "gd" },
  { icon: "clipboard", kind: "wat" },
  { icon: "book", kind: "pi" },
  { icon: "video", kind: "mock" },
  { icon: "calendar", kind: "private" },
];

const FEE_TILES = [
  { v: "₹0", k: "admission fee", kind: "private" },
  { v: `₹${GDPI.perClass}`, k: "≈ per live class", kind: "gd" },
  { v: `₹${GDPI_PER_HOUR}`, k: "≈ per live hour", kind: "pi" },
] as const;

function Fee() {
  return (
    <section className="section fee-wash" id="fee">
      <div className="container-x">
        <div className="grid lg:grid-cols-[1fr_1.05fr] gap-10 items-center">
          <div>
            <BoldHeader
              tag="Fee · no admission fee"
              title={
                <>
                  One fee. <span className="g-text">Nothing hidden.</span>
                </>
              }
              sub={
                <FeeText text="₹4,999 covers the whole month: 4 private classes, 9 group classes, the question bank, the written-round marking and every recording. Inclusive of taxes." />
              }
            />
            <VizIn className="fee-tiles grid grid-cols-3 gap-3 max-w-lg">
              {FEE_TILES.map((t, i) => {
                const s = KIND_STYLE[t.kind];
                return (
                  <div
                    key={t.k}
                    // Per-class and per-hour figures are rupee maths: India only.
                    className={`viz-pop brut-hover g-tile count-tile ${s.fill} ${t.v === "₹0" ? "" : "lws-inr"}`}
                    style={d(i * 90)}
                  >
                    <p className={`brut-num text-3xl md:text-5xl ${s.text}`}>
                      <FeeText text={t.v} />
                    </p>
                    <p className={`mt-1 text-xs md:text-sm font-bold ${s.text}`}>{t.k}</p>
                  </div>
                );
              })}
            </VizIn>
            <PaymentTrust className="mt-6" />
          </div>
          <VizIn className="brut brut-sticker-r relative mx-auto w-full max-w-md overflow-hidden">
            {/* Official look: a site photo under the gradient veil. */}
            <div className="fee-slip-head g-photo">
              <BandPhoto src={IMG.womanLaptop} soft />
              <div className="relative z-10 flex w-full items-end justify-between gap-3">
                <div>
                  <p className="inline-flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-wider text-white">
                    <Icon name="clipboard" size={16} /> Fee slip
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    GDPI Preparation · paid once
                  </p>
                </div>
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold text-white backdrop-blur-sm">
                  1 month · 13 classes
                </span>
              </div>
            </div>
            <div className="relative p-6 md:p-7">
              <ul className="divide-y divide-dashed divide-border">
                {GDPI_FEE_LINES.map((l, i) => {
                  const st = FEE_LINE_STYLE[i] ?? FEE_LINE_STYLE[0];
                  const s = KIND_STYLE[st.kind];
                  const free = l.v === "₹0";
                  return (
                    <li
                      key={l.k}
                      className="viz-pop flex items-center justify-between gap-3 py-3"
                      style={d(i * 90)}
                    >
                      <span className="flex items-center gap-3">
                        <span className={`fee-line-icon ${s.fill} ${s.text}`} aria-hidden="true">
                          <Icon name={st.icon} size={16} />
                        </span>
                        <span className="text-sm font-semibold text-ink">{l.k}</span>
                      </span>
                      <span className={`fee-val ${free ? "is-free" : "is-paid"}`}>
                        {free ? "Free" : <FeeText text={l.v} />}
                        {free ? <span className="sr-only"> (₹0)</span> : null}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="fee-total g-private mt-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-ink">Total</p>
                  <p className="text-xs font-semibold text-ink/85">inclusive of taxes</p>
                </div>
                <p className="brut-num text-5xl md:text-6xl text-ink">
                  <GdpiFee />
                </p>
              </div>
              <div className="mt-5" data-cta-location="fee">
                <WaButton
                  message={GDPI.waSeat}
                  variant="wa"
                  size="lg"
                  className="w-full"
                  goal="gdpi_seat"
                >
                  Ask for the next batch
                </WaButton>
              </div>
            </div>
          </VizIn>
        </div>
        <PriceGuide />
      </div>
    </section>
  );
}

/* ------------------------------------------------------- take-home kit */

/** Colour per kit item, by topic: GD green, written round saffron, interview blue. */
const KIT_KIND: ClassKind[] = ["mock", "private", "pi", "gd", "wat", "mock", "pi", "private"];

function Kit() {
  return (
    <section className="section kit-wash" id="kit">
      <div className="container-x">
        <BoldHeader
          tag="What you walk out with"
          title={
            <>
              <span className="g-text">8 things</span> in your folder by week 4.
            </>
          }
        />
        <VizIn as="ul" className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {/* Lead card in the official look: photo, veil, gradient frame. */}
          <li className="viz-pop brut brut-hover col-span-2 overflow-hidden lg:row-span-2">
            <div className="g-photo relative flex h-full min-h-[15rem] flex-col justify-end p-6 md:p-7">
              <SmartImage
                src={IMG.girlReading}
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <span aria-hidden="true" className="absolute inset-0 veil-green" />
              <span className="relative inline-flex self-start rounded-full bg-white/90 px-2.5 py-1 text-xs font-display font-extrabold uppercase tracking-wider text-ink">
                Your interview folder
              </span>
              <p className="relative mt-3 font-display text-2xl md:text-3xl font-extrabold leading-tight text-white">
                Built from your own form. Yours to keep after week 4.
              </p>
              <p className="relative mt-2 text-sm font-semibold text-white/90">
                Recordings, marked essays and your answers, in one place for the real panel.
              </p>
            </div>
          </li>
          {GDPI_KIT.map((k, i) => {
            const kind = KIT_KIND[i] ?? "gd";
            const s = KIND_STYLE[kind];
            return (
              <li
                key={k.t}
                className={`viz-pop brut-hover g-tile kit-card ${s.fill} p-5 md:p-6`}
                style={d(120 + i * 70)}
              >
                <span aria-hidden="true" className="kit-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-white/25 shadow-[inset_0_0_0_1px_rgba(255,255,255,.4)] ${s.text}`}
                >
                  <Icon name={k.icon} size={22} />
                </span>
                <p
                  className={`mt-4 font-display text-lg md:text-xl font-extrabold leading-tight ${s.text}`}
                >
                  {k.t}
                </p>
                <p className={`mt-1 text-sm font-medium ${s.sub}`}>{k.d}</p>
              </li>
            );
          })}
        </VizIn>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ week by week */

function WeekHead({ w }: { w: Week }) {
  return (
    <>
      <span
        className={`brut-num flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl ${w.week === 1 ? "g-private text-ink" : "g-gd text-white"}`}
      >
        {w.week}
      </span>
      <span className="flex-1">
        <span className="block font-display text-xl md:text-2xl font-extrabold text-ink">
          Week {w.week}: {w.name}
        </span>
        <span className="block text-sm font-semibold text-ink/80">
          {w.format} · {w.goal}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="brut-caret flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft font-display text-2xl font-extrabold leading-none text-brand-deep"
      >
        +
      </span>
    </>
  );
}

function WeekClasses({ w }: { w: Week }) {
  return (
    <div className="grid md:grid-cols-3 gap-4 border-t border-border p-4 md:p-5">
      {w.classes.map((c) => {
        const s = KIND_STYLE[c.kind];
        return (
          <article
            key={c.n}
            className="flex flex-col rounded-2xl bg-paper p-5 ring-1 ring-inset ring-border"
          >
            <div className="flex items-center gap-2">
              <span className={`inline-block h-3.5 w-3.5 rounded-full ${s.fill}`} />
              <span className="font-display text-xs font-extrabold uppercase tracking-wider text-ink">
                Class {c.n} · {CLASS_KIND[c.kind].label}
              </span>
            </div>
            <h3 className="mt-2 text-lg font-display font-extrabold text-ink">{c.title}</h3>
            <ul className="mt-2 space-y-1.5">
              {c.items.map((it) => (
                <li key={it} className="flex gap-2 text-sm text-ink/90">
                  <Icon name="check" size={15} className="mt-0.5 shrink-0 text-brand" />
                  {it}
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-3 text-sm font-bold text-ink">
              <span className="mr-1 rounded-full g-private px-2 py-0.5 text-xs uppercase tracking-wider">
                Output
              </span>
              {c.output}
            </p>
          </article>
        );
      })}
    </div>
  );
}

/** Closed height of a week on phones; keep in step with .week-peek-body in styles.css. */
const WEEK_PEEK = "11rem";

/**
 * One syllabus week. Desktop keeps the native disclosure. On phones a closed
 * week still shows the top of its first class, fading out, with a button to
 * see every class. Every class stays in the DOM either way.
 */
function SyllabusWeek({ w }: { w: Week }) {
  const phone = usePhone();
  const [open, setOpen] = useState(w.week === 1);
  const card = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const bodyId = `syllabus-week-${w.week}`;

  // Animate max-height between the peek and the real content height. When the
  // transition ends, an open week drops the limit so it reflows on rotate, and
  // a shut one hands back to the stylesheet's peek height.
  const toggle = (next: boolean) => {
    const el = body.current;
    if (el && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.maxHeight = `${next ? el.offsetHeight : el.scrollHeight}px`;
      void el.offsetHeight;
      el.style.maxHeight = next ? `${el.scrollHeight}px` : WEEK_PEEK;
    }
    if (!next) {
      // Closing a long week from inside it: bring its header back into view.
      const top = card.current?.getBoundingClientRect().top ?? 0;
      if (top < 0) card.current?.scrollIntoView({ block: "start", behavior: "smooth" });
    }
    setOpen(next);
  };

  if (!phone) {
    return (
      <details className={`brut group ${w.week === 1 ? "brut-warm" : ""}`} open={w.week === 1}>
        <summary className="flex cursor-pointer list-none items-center gap-4 rounded-[1.3rem] p-4 md:p-5">
          <WeekHead w={w} />
        </summary>
        <WeekClasses w={w} />
      </details>
    );
  }

  return (
    <div
      ref={card}
      className={`brut week-peek scroll-mt-24 ${w.week === 1 ? "brut-warm" : ""} ${open ? "is-open" : "is-shut"}`}
    >
      <button
        type="button"
        className="flex w-full cursor-pointer items-center gap-4 rounded-[1.3rem] p-4 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-brand/30"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => toggle(!open)}
      >
        <WeekHead w={w} />
      </button>
      <div
        id={bodyId}
        ref={body}
        className="week-peek-body"
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.style.maxHeight = open ? "none" : "";
        }}
      >
        <WeekClasses w={w} />
      </div>
      {open ? null : (
        <button
          type="button"
          className="week-peek-more"
          aria-expanded={false}
          aria-controls={bodyId}
          onClick={() => toggle(true)}
        >
          See all {w.classes.length} classes{" "}
          <Icon name="caret-right" size={14} className="rotate-90" />
        </button>
      )}
    </div>
  );
}

function Syllabus() {
  return (
    <section className="section bg-white" id="syllabus">
      <div className="container-x">
        <BoldHeader
          tag="Syllabus · week by week"
          title={
            <>
              What happens in <span className="g-text">each class.</span>
            </>
          }
          sub="Open a week to see every class, what you practise and what you take away."
        />
        <div className="space-y-5">
          {GDPI_WEEKS.map((w) => (
            <SyllabusWeek key={w.week} w={w} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- fit + compare */

function Fit() {
  return (
    <section className="section brut-wash" id="fit">
      <div className="container-x">
        <BoldHeader
          tag="Honest fit check"
          title={
            <>
              Is this the <span className="g-text">right room?</span>
            </>
          }
        />
        <div className="grid md:grid-cols-2 gap-6">
          <div className="brut p-6">
            <span className="brut-tag">
              <Icon name="check" size={13} /> Join if
            </span>
            <ul className="mt-4 space-y-3">
              {GDPI_FIT.yes.map((y) => (
                <li key={y} className="flex gap-3 font-semibold text-ink">
                  <span className="g-gd flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white">
                    <Icon name="check" size={14} />
                  </span>
                  {y}
                </li>
              ))}
            </ul>
          </div>
          <div className="brut brut-warm p-6">
            <span className="brut-tag brut-tag-sun">
              <Icon name="ban" size={13} /> Not for you if
            </span>
            <ul className="mt-4 space-y-3">
              {GDPI_FIT.no.map((n) => (
                <li key={n} className="flex gap-3 font-semibold text-ink">
                  <span className="g-mock flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-ink">
                    <Icon name="close" size={14} />
                  </span>
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 brut-sm p-5 grid md:grid-cols-[auto_1fr_auto] gap-4 items-center">
          <span className="brut-tag">English itself the gap?</span>
          <p className="text-sm text-ink/90">
            <strong className="text-ink">This course assumes you can speak in sentences.</strong> If
            you cannot hold a conversation in English yet, start with Basic Spoken English, then
            join this course in your interview month.
          </p>
          <Link
            to="/course-spoken-english"
            className="inline-flex items-center gap-1 font-display font-bold text-brand-deep hover:underline"
          >
            Basic Spoken English <Icon name="arrow-right" size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- final CTA */

function FinalCta() {
  return (
    <section className="section brut-band relative overflow-hidden" data-cta-location="final">
      <BandPhoto src={IMG.speaking} />
      <div className="container-x grid lg:grid-cols-[1.3fr_1fr] gap-8 items-center">
        <div>
          <span className="brut-tag brut-tag-glass">Seats are 6–8 per batch</span>
          <h2 className="mt-4 text-[2.6rem] sm:text-5xl md:text-[4.25rem] lg:text-[4.75rem] font-extrabold text-white leading-[0.98] tracking-[-0.02em]">
            Rehearse the interview <span className="g-text-warm">before</span> it's real.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-white/90">
            <FeeText text="1 month · 4 private + 9 group classes · ₹4,999 inclusive of taxes · no admission fee." />
          </p>
        </div>
        <div className="brut p-6">
          <p className="font-display text-xl font-extrabold text-ink">
            Tell us your interview date
          </p>
          <p className="mt-1 text-sm text-ink/85">
            We'll reply with the next batch start, slot times and whether 4 weeks fits before your
            interview.
          </p>
          <div className="mt-4 flex flex-col gap-3">
            <CurriculumCtas block />
          </div>
        </div>
      </div>
    </section>
  );
}

export function GdpiPage() {
  return (
    <Layout
      waMessage={GDPI.waMessage}
      fabChat={{ label: "Full curriculum", message: GDPI.waCurriculum, goal: "gdpi_curriculum" }}
    >
      <div className="gdpi">
        <Hero />
        <Marquee />
        <JumpNav />
        <ClassMap />
        <Format />
        <Rounds />
        <InterviewGuide />
        <Tracks />
        <Scorecard />
        <CountBack />
        <Counts />
        <Fee />
        <Kit />
        <Syllabus />
        <Fit />
        <FaqSection
          faqs={GDPI_FAQS}
          title="Job Interview & GD Preparation: Questions & Answers"
          waMessage={GDPI.waMessage}
          className="section bg-white"
          peek
          promise={GDPI.promise}
          cta={
            <div className="flex flex-wrap justify-center gap-3">
              <CurriculumCtas />
            </div>
          }
        />
        <FinalCta />
      </div>
    </Layout>
  );
}
