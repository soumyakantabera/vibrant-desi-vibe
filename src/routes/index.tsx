import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { Deferred } from "@/components/Deferred";
import { FaqSection } from "@/components/FaqSection";
import { GoogleG } from "@/components/BrandIcon";
import { Icon, type IconName } from "@/components/Icon";
import { SmartImage } from "@/components/SmartImage";
import { ConsultCta } from "@/components/ConsultCta";
import { ProofVideo } from "@/components/ProofVideo";
import { ClassAvatar, TeacherIllustration, type AvatarLook } from "@/components/ClassAvatar";
import { GoogleProof } from "@/components/package/MarketSections";
import { IMG, imageSources } from "@/lib/images";
import { HOME_FAQS } from "@/content/faqs/home";
import { pageHead } from "@/lib/seo";
import { RATING } from "@/lib/rating";
import { DEMO_MSG } from "@/lib/whatsapp";
import { HEADLINE_LEAD, HEADLINE_FOCUS, SUBLINE } from "@/lib/positioning";

import {
  LINEUP,
  SELL_ORDER,
  FROM_FEE,
  DEMO_FEE,
  type CourseFacts,
  type CourseSlug,
} from "@/lib/fees";
import { EDUCATORS, EDUCATOR_ORDER, educatorHref } from "@/lib/educators";
import { COURSE_ICON } from "@/lib/course-icon";
import { PROOF_MEDIA } from "@/lib/proof-media";

const heroSources = imageSources(IMG.heroClass);

export const Route = createFileRoute("/")({
  component: Home,
  head: () => {
    const head = pageHead("/");
    return {
      ...head,
      links: [
        ...head.links,
        // The hero photo is the largest thing in the first screen: preload the
        // AVIF that <picture> in SmartImage will choose. A browser without
        // AVIF ignores a typed preload and loads the fallback normally.
        ...(heroSources.avif
          ? [
              {
                rel: "preload",
                as: "image",
                href: heroSources.avif,
                type: "image/avif",
                fetchPriority: "high",
              },
            ]
          : [{ rel: "preload", as: "image", href: IMG.heroClass, fetchPriority: "high" }]),
      ],
    };
  },
});

/*
 * The homepage, top to bottom on a phone (wording cleanup, December 2026).
 * Each block answers the visitor's next question: who is this for, what do I
 * get, how does it work, can I trust it, what does it cost, what do I do now.
 *
 *  1 Hero            2 Who it is for     3 Choose your course
 *  4 How it works    5 Inside a class    6 Our values
 *  7 Proof           8 Teachers          9 What's included
 * 10 FAQ            11 Final call to action (ConsultOffer, from Layout)
 *
 * Blocks with real media (teacher video, class clip, learner stories) read
 * src/lib/proof-media.ts and are left out while their slot is empty.
 */
function Home() {
  return (
    <Layout waMessage={DEMO_MSG} footerImage={IMG.graduation}>
      <Hero />
      <WhoFor />
      <Deferred id="home-courses">
        <Courses />
        <HowItWorks />
      </Deferred>
      <Deferred id="home-class">
        <InsideClass />
        <Values />
      </Deferred>
      <Deferred id="home-proof">
        <Stories />
        <GoogleProof />
        <Teachers />
      </Deferred>
      <Deferred id="home-end">
        <Included />
        <FaqSection
          faqs={HOME_FAQS}
          eyebrow="Before you book"
          title="Six questions people ask first"
          subtitle={null}
          waMessage={DEMO_MSG}
        />
      </Deferred>
    </Layout>
  );
}

/* 1 ─ Hero ─────────────────────────────────────────────────────────────── */

/** What we teach, as four tiles. No fee here: the hero sells the consultation. */
const HERO_TILES: { icon: IconName; bg: string; ico: string; top: string; sub: string }[] = [
  {
    icon: "translate",
    bg: "bg-tile-violet",
    ico: "text-tile-violet",
    top: "Four monthly courses",
    sub: "From first sentences in Hindi or Bengali to speaking under pressure",
  },
  {
    icon: "messages",
    bg: "bg-tile-saffron",
    ico: "text-tile-saffron",
    top: "4-week interview course",
    sub: "Interviews and group discussion",
  },
  {
    icon: "users",
    bg: "bg-tile-blue",
    ico: "text-tile-blue",
    top: "About 6 learners",
    sub: "In each monthly batch",
  },
  {
    icon: "calendar",
    bg: "bg-tile-red",
    ico: "text-tile-red",
    top: "2 or 3 times a week",
    sub: "Monthly batches meet live online",
  },
];

function Hero() {
  const video = PROOF_MEDIA.teacherVideo;
  return (
    <section className="hero-teal relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <SmartImage src={IMG.heroClass} fill priority sizes="100vw" />
        <div className="absolute inset-0 hero-veil" />
      </div>
      <div className="container-x relative grid grid-cols-1 items-center gap-8 pt-8 pb-10 md:pt-10 md:pb-12 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <div className="min-w-0 max-w-3xl text-cream max-sm:flex max-sm:flex-col">
          <span className="eyebrow eyebrow-white hero-eyebrow max-sm:self-start">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-sage opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
            </span>{" "}
            A teacher hears you before you join
          </span>
          <h1 className="mt-3 font-extrabold text-cream">
            {HEADLINE_LEAD} <span className="text-sunshine">{HEADLINE_FOCUS}</span>
          </h1>
          <p className="mt-3 text-base font-semibold text-white md:text-lg">{SUBLINE}</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/90">
            Learn With Smile teaches spoken English online to learners aged 16 and above across
            India.
          </p>
          {/* Phones: under the buttons, so Book a consultation stays on the first screen. */}
          <ul className="mt-4 grid max-w-2xl grid-cols-2 gap-2 max-sm:order-last sm:gap-3">
            {HERO_TILES.map((t) => (
              <li
                key={t.top}
                className={`flex min-w-0 flex-col gap-2 rounded-xl p-3 text-white sm:flex-row sm:gap-3 ${t.bg}`}
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white ${t.ico}`}
                  aria-hidden="true"
                >
                  <Icon name={t.icon} size={20} />
                </span>
                <span className="min-w-0">
                  <strong className="block font-display text-sm font-extrabold leading-tight">
                    {t.top}
                  </strong>
                  <span className="mt-1 block text-xs font-semibold leading-snug">{t.sub}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-6" data-cta-location="hero">
            {/* The tiles carry the facts, so only the voice-note line is
                left here. The desktop snapshot stands in for it; with a teacher
                video in its place, keep it on every screen. */}
            <ConsultCta
              tone="dark"
              levelTest
              factsClassName={video ? "" : "lg:hidden"}
              factItems={[]}
            />
          </div>
          <a
            href={RATING.readUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-4 hidden sm:inline-flex ${video ? "" : "lg:hidden"} min-h-[48px] items-center gap-2 rounded-full bg-white/10 px-3.5 text-sm font-semibold text-white hover:bg-white/15`}
          >
            <span className="flex text-sunshine" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Icon key={i} name="star" size={14} variant="fill" />
              ))}
            </span>
            {`${RATING.value} from ${RATING.count} ${RATING.source} reviews`}
          </a>
        </div>
        {video ? <ProofVideo video={video} className="w-full" /> : <HeroSnapshot />}
      </div>
    </section>
  );
}

/* Desktop only: a picture of a class beside the call to action, so the facts
   sit on the first screen. A white "class window" tilted with its left side
   up, floating over a brand-green card. People are SVG illustrations, not
   photos of real learners. No fee here: the hero sells the consultation. */
const SNAP_FACTS: { icon: IconName; top: string; sub: string; tone: string }[] = [
  { icon: "teacher", top: "Same teacher", sub: "2 or 3 live classes a week", tone: "snap-green" },
  {
    icon: "messages",
    top: "1-minute rounds",
    sub: "Record, replay, fix a sentence",
    tone: "snap-blue",
  },
  { icon: "mic", top: "Voice-note review", sub: "In writing within 24 hours", tone: "snap-sun" },
  {
    icon: "rocket",
    top: "Bolo app practice",
    sub: "Weekly review by a teacher",
    tone: "snap-violet",
  },
];

const SEATS: { name: string; bg: string; look: AvatarLook; you?: boolean }[] = [
  {
    name: "You",
    bg: "var(--slate-soft)",
    you: true,
    look: {
      skin: "#b97a52",
      hair: "#1c1410",
      shirt: "#2f5bea",
      accent: "#1f3d8f",
      style: "short",
      outfit: "hoodie",
      headphones: true,
      speaking: true,
    },
  },
  {
    name: "Riya",
    bg: "var(--terra-soft)",
    look: {
      skin: "#d9a27c",
      hair: "#24170f",
      shirt: "#cc3a55",
      accent: "#f2a40f",
      style: "braid",
      outfit: "dupatta",
      earrings: true,
    },
  },
  {
    name: "Arjun",
    bg: "var(--teal-soft)",
    look: {
      skin: "#9c6644",
      hair: "#14110f",
      shirt: "#0b7f73",
      style: "curly",
      outfit: "tee",
      glasses: true,
    },
  },
  {
    name: "Priya",
    bg: "var(--amber-soft)",
    look: {
      skin: "#c98b62",
      hair: "#2b1a12",
      shirt: "#c84b00",
      style: "wavy",
      outfit: "tee",
      earrings: true,
      headphones: true,
    },
  },
  {
    name: "Rahul",
    bg: "var(--plum-soft)",
    look: {
      skin: "#a8704b",
      hair: "#1a1310",
      shirt: "#7a5af0",
      style: "side",
      outfit: "shirt",
    },
  },
];

function HeroSnapshot() {
  const lead = EDUCATORS[EDUCATOR_ORDER[0]];
  const team = EDUCATOR_ORDER.map((id) => EDUCATORS[id]);
  return (
    <div className="snap-stage relative hidden lg:block" aria-label="Inside a live class">
      <div className="snap-back" aria-hidden="true" />
      <aside className="hero-snapshot relative rounded-2xl bg-white p-4">
        <div className="snap-window rounded-2xl p-2.5">
          <div className="flex items-center justify-between gap-3 px-1 pb-2">
            <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
              </span>
              Live class · batch of about 6
            </span>
            <span className="snap-timer">1:00 round</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="snap-seat">
              <TeacherIllustration className="h-full w-full" />
              <span className="snap-name">Teacher</span>
            </div>
            {SEATS.map((seat) => (
              <div
                key={seat.name}
                className={`snap-seat ${seat.you ? "snap-speaking" : ""}`}
                style={{ background: seat.bg }}
              >
                <ClassAvatar
                  look={seat.look}
                  className="absolute inset-x-0 bottom-0 h-[88%] w-full"
                />
                {seat.you && (
                  <span className="snap-bars" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                )}
                <span className="snap-name">{seat.you ? "You · speaking" : seat.name}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-3 px-1 font-display text-[17px] font-extrabold leading-snug">
          Small batch, so <span className="snap-mark">you speak in every class.</span>
        </p>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {SNAP_FACTS.map((f) => (
            <li key={f.top} className={`snap-chip ${f.tone}`}>
              <span className="snap-ico" aria-hidden="true">
                <Icon name={f.icon} size={16} />
              </span>
              <span className="min-w-0">
                <strong className="block text-[13px] font-extrabold leading-tight">{f.top}</strong>
                <span className="snap-sub block text-[12px] leading-snug">{f.sub}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link to="/educator" className="snap-cta snap-cta-team group">
            <span className="flex shrink-0 -space-x-2.5" aria-hidden="true">
              {team.map((e) => (
                <img
                  key={e.id}
                  src={e.image}
                  alt={e.name}
                  width={26}
                  height={26}
                  loading="lazy"
                  className="h-[26px] w-[26px] rounded-full object-cover ring-2 ring-white"
                />
              ))}
            </span>
            <span className="min-w-0 leading-tight">
              <strong className="block whitespace-nowrap text-[13px] font-extrabold">
                Our teachers
              </strong>
              <span className="snap-cta-sub block text-[12px] font-semibold">
                {lead.name.split(" ")[0]} and team
              </span>
            </span>
            <span className="snap-arrow" aria-hidden="true">
              <Icon name="arrow-right" size={14} />
            </span>
          </Link>
          <a
            href={RATING.readUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="snap-cta snap-cta-google group"
          >
            <GoogleG className="h-7 w-7 shrink-0 rounded-full bg-white p-1 shadow-md" />
            <span className="min-w-0 leading-tight">
              <strong className="flex items-center gap-1 text-[13px] font-extrabold">
                {RATING.value}
                <span className="snap-stars flex" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Icon key={i} name="star" size={11} variant="fill" />
                  ))}
                </span>
              </strong>
              <span className="snap-cta-sub block text-[12px] font-semibold">
                {RATING.count} {RATING.source} reviews
              </span>
            </span>
            <span className="snap-arrow" aria-hidden="true">
              <Icon name="arrow-right" size={14} className="-rotate-45" />
            </span>
          </a>
        </div>
      </aside>
    </div>
  );
}

/* 2 ─ Who it is for ───────────────────────────────────────────────────── */

/* Each reader sees their own problem and the course for it, and the card links
   to that course page (25 December 2026). */
const AUDIENCE: {
  icon: IconName;
  who: string;
  when: string;
  slug: CourseSlug;
  cls: string;
  ico: string;
}[] = [
  {
    icon: "translate",
    who: "Hindi or Bengali speakers",
    when: "You need help with your first sentences",
    slug: "spoken-english",
    cls: "bg-terra-soft",
    ico: "text-coral",
  },
  {
    icon: "school",
    who: "Students and freshers",
    when: "You understand English, then go quiet",
    slug: "communication-fundamentals",
    cls: "bg-brand-soft",
    ico: "text-brand",
  },
  {
    icon: "target",
    who: "Job seekers and self-employed people",
    when: "You freeze in interviews, calls and pitches",
    slug: "interactive-speaking",
    cls: "bg-amber-soft",
    ico: "text-amber-ink",
  },
  {
    icon: "messages",
    who: "Working professionals",
    when: "The same mistakes return in emails and meetings",
    slug: "intermediate-english",
    cls: "bg-slate-soft",
    ico: "text-indigo-pop",
  },
];

/** The buyer's problem on each course card, in place of the slogan. */
const PROBLEM: Record<CourseSlug, string> = {
  "spoken-english": "For you if you cannot make simple English sentences yet.",
  "communication-fundamentals": "For you if you understand English but cannot speak it.",
  "intermediate-english": "For you if you speak at work but repeat the same mistakes.",
  "interactive-speaking": "For you if you freeze in meetings, calls and interviews.",
  "gdpi-preparation": "For you if you have an interview or GD date.",
};

const NOT_FOR = ["Not daily classes", "Not outside India"];

function WhoFor() {
  return (
    <section className="bg-white section-tight" aria-labelledby="who-for">
      <div className="container-x">
        <h2 id="who-for" className="section-title max-w-2xl">
          Who it is for
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {AUDIENCE.map((a) => (
            <li key={a.who}>
              <Link
                to={LINEUP[a.slug].path}
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl p-4 md:p-5 ${a.cls}`}
              >
                <Icon
                  name={a.icon}
                  size={56}
                  className={`pointer-events-none absolute -right-4 -bottom-4 opacity-[0.12] ${a.ico}`}
                />
                <Icon name={a.icon} size={22} className={a.ico} />
                <strong className="mt-3 block font-display text-base font-extrabold leading-tight text-ink md:text-lg">
                  {a.who}
                </strong>
                <span className="mt-1 mb-3 block text-sm leading-snug text-ink/80">{a.when}</span>
                <span className="mt-auto text-sm font-bold leading-snug text-brand-deep underline underline-offset-4">
                  {LINEUP[a.slug].name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="What it is not">
          {NOT_FOR.map((n) => (
            <li
              key={n}
              className="inline-flex items-center gap-1.5 label-shape border border-coral/35 bg-white px-3 py-1.5 text-[13px] font-bold text-terra-ink"
            >
              <Icon name="ban" size={14} /> {n}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 3 ─ Choose your course ──────────────────────────────────────────────── */

function feeParts(c: CourseFacts): { big: string; small: string } {
  return c.perWeek === null
    ? { big: c.display, small: "once, all-inclusive" }
    : { big: c.display, small: "a month, all-inclusive" };
}

function Courses() {
  return (
    <section id="pricing" className="section scroll-mt-20 bg-paper" data-cta-location="pricing">
      <div className="container-x">
        <span className="eyebrow">Five live courses</span>
        <h2 className="section-title mt-3 max-w-2xl">Choose your course</h2>
        <p className="mt-2 text-sm font-semibold text-ink/70 md:text-base">
          A teacher tells you which course is yours before you join.
        </p>
        <ul id="all-courses" className="mt-8 grid gap-4 lg:grid-cols-5 lg:gap-4">
          {SELL_ORDER.map((slug) => {
            const c = LINEUP[slug];
            const golden = slug === "gdpi-preparation";
            const fee = feeParts(c);
            return (
              <li key={slug}>
                <Link
                  to={c.path}
                  className={`group flex h-full flex-col rounded-2xl border-2 p-5 transition hover:-translate-y-0.5 hover:shadow-xl ${
                    golden
                      ? "border-sunshine bg-amber-soft"
                      : "border-transparent bg-white shadow-md"
                  }`}
                  {...(golden ? { "data-golden-course": "" } : {})}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-full ${
                        golden ? "bg-sunshine text-ink" : "bg-brand text-white"
                      }`}
                    >
                      <Icon name={COURSE_ICON[slug]} size={18} />
                    </span>
                    {golden ? (
                      <span className="rounded-full bg-ink px-2.5 py-1 text-[12px] font-extrabold uppercase tracking-wide text-sunshine">
                        Golden course
                      </span>
                    ) : (
                      <span className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-bold text-brand-deep">
                        {c.minLevel ? `From ${c.minLevel}` : c.startLabel}
                      </span>
                    )}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-extrabold leading-snug text-ink">
                    {c.name}
                  </h3>
                  <p className="mt-1 text-[15px] font-semibold leading-snug text-brand-deep">
                    {PROBLEM[slug]}
                  </p>
                  <p className="mt-3 mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink/75">
                    <Icon name="calendar" size={15} /> {c.formatShort}
                  </p>
                  <span className="mt-auto flex flex-wrap items-end justify-between gap-x-3 gap-y-2 border-t border-ink/10 pt-4">
                    <span>
                      <strong className="block font-display text-2xl font-extrabold leading-none text-ink">
                        {fee.big}
                      </strong>
                      <span className="whitespace-nowrap text-xs font-semibold text-ink/65">
                        {fee.small}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-bold text-brand-deep group-hover:underline">
                      See course <Icon name="arrow-right" size={15} />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink/70">
          <span className="inline-flex items-center gap-1.5">
            <Icon name="rupee" size={15} /> Fees in rupees, taxes included
          </span>
          <Link
            to="/english-class-fees-india"
            className="inline-flex min-h-[48px] items-center font-semibold text-brand-deep underline underline-offset-4"
          >
            Compare all fees
          </Link>
        </p>
      </div>
    </section>
  );
}

/* 4 ─ How it works ───────────────────────────────────────────────────── */

const STEPS: { icon: IconName; title: string; sub: string; to?: string }[] = [
  {
    icon: "clipboard",
    title: "1-minute self-check",
    sub: "See your likely level on your phone",
    to: "/english-speaking-level-test",
  },
  {
    icon: "headset",
    title: "Consultation or voice note",
    sub: "Live with an English teacher. Or a 2-minute voice note, reviewed within 24 hours.",
  },
  {
    icon: "users",
    title: "Join your batch",
    sub: "Your course, batch and fee come to you in writing on WhatsApp",
  },
];

function HowItWorks() {
  return (
    <section className="bg-white section-tight" aria-labelledby="how">
      <div className="container-x">
        <h2 id="how" className="section-title">
          How it works
        </h2>
        <ol className="mt-7 grid gap-3 md:grid-cols-3 md:gap-5">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-4 rounded-2xl bg-paper p-4 md:flex-col md:p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-deep font-display text-xl font-extrabold text-sunshine-light">
                {i + 1}
              </span>
              <span className="min-w-0">
                <strong className="flex items-center gap-2 font-display text-lg font-extrabold text-ink">
                  <Icon name={s.icon} size={18} className="shrink-0 text-brand" /> {s.title}
                </strong>
                <span className="mt-1 block text-sm leading-snug text-ink/75">{s.sub}</span>
                {s.to && (
                  <Link
                    to={s.to}
                    className="inline-flex min-h-[48px] items-center gap-1 text-sm font-bold text-brand-deep underline underline-offset-4"
                  >
                    Check your level <Icon name="arrow-right" size={14} />
                  </Link>
                )}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 5 ─ Inside a class ─────────────────────────────────────────────────── */

const CLASS_LINES = [
  { big: "Every class", small: "you speak, not once at the end" },
  { big: "About 6", small: "learners, so the teacher hears each of you" },
  { big: "Topics come back", small: "every few weeks, so you keep what you learn" },
];

function InsideClass() {
  const clip = PROOF_MEDIA.classClip;
  return (
    <section id="inside-a-class" className="scroll-mt-24 bg-brand-deep section-tight text-white">
      <div
        className={`container-x grid gap-8 ${clip ? "lg:grid-cols-[1fr_1.1fr] lg:items-center" : ""}`}
      >
        <div>
          <span className="eyebrow eyebrow-white">Inside a class</span>
          <h2 className="section-title mt-3 text-white">You speak. The teacher corrects you.</h2>
          <ul
            className={`mt-7 grid gap-px overflow-hidden rounded-2xl bg-white/15 ${clip ? "" : "md:grid-cols-3"}`}
          >
            {CLASS_LINES.map((l) => (
              <li key={l.big} className="bg-brand-deep p-5 md:p-6">
                <strong className="block font-display text-3xl font-extrabold leading-none text-sunshine md:text-4xl">
                  {l.big}
                </strong>
                <span className="mt-2 block text-[15px] leading-snug text-white/85">{l.small}</span>
              </li>
            ))}
          </ul>
        </div>
        {clip && <ProofVideo video={clip} />}
      </div>
    </section>
  );
}

/* 6 ─ Our values ─────────────────────────────────────────────────────── */

const VALUES: { title: string; means: string; proof: string; to: string }[] = [
  {
    title: "Same teacher, small batch",
    means: "Someone who knows your English and tracks your progress.",
    proof: "Meet the teachers",
    to: "#teachers",
  },
  {
    title: "You speak, not just listen",
    means: "Every class is built around your speaking time.",
    proof: "Inside a class",
    to: "#inside-a-class",
  },
  {
    title: "Honest from the first call",
    means:
      "A teacher hears you before you pay and tells you if a course is not right for you yet. Every course says how long most learners need.",
    proof: "The level check",
    to: "/english-speaking-level-test",
  },
  {
    title: "Respect for your time",
    means:
      "Built for students' and working adults' evenings: 2 or 3 classes a week, online, and topics that come back so nothing is wasted.",
    proof: "Class formats",
    to: "#all-courses",
  },
  {
    title: "Fair, all-inclusive fees",
    means: "One monthly fee, taxes included. No loans, no auto-debit, no hidden costs.",
    proof: "The fees page",
    to: "/english-class-fees-india",
  },
];

function Values() {
  return (
    <section className="section bg-white" aria-labelledby="values">
      <div className="container-x grid gap-6 lg:grid-cols-[0.8fr_1.4fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow eyebrow-sun">Our values</span>
          <h2 id="values" className="section-title mt-3">
            Five promises you can check
          </h2>
        </div>
        <ol className="divide-y divide-ink/10 border-y border-ink/10">
          {VALUES.map((v, i) => (
            <li
              key={v.title}
              className="grid grid-cols-[2.75rem_1fr] gap-x-3 py-5 md:grid-cols-[5.5rem_1fr]"
            >
              <span
                className="whitespace-nowrap font-display text-3xl font-extrabold leading-none text-brand md:text-5xl"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <strong className="block font-display text-lg font-extrabold text-ink md:text-xl">
                  {v.title}
                </strong>
                <span className="mt-1 block text-[15px] leading-relaxed text-ink/75">
                  {v.means}
                </span>
                <a
                  href={v.to}
                  className="inline-flex min-h-[48px] items-center gap-1 text-sm font-bold text-brand-deep underline underline-offset-4"
                >
                  <Icon name="check" size={14} /> {v.proof}
                </a>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 7 ─ Proof: learner stories (only when real ones exist) ─────────────── */

function Stories() {
  const stories = PROOF_MEDIA.stories.filter((s) => s.permission);
  if (stories.length === 0) return null;
  return (
    <section className="section bg-brand-soft" aria-labelledby="stories">
      <div className="container-x">
        <span className="eyebrow">Learner stories</span>
        <h2 id="stories" className="section-title mt-3">
          Where they were stuck, and what changed
        </h2>
        <ul className="mt-7 grid gap-4 md:grid-cols-2">
          {stories.map((s) => (
            <li key={s.name} className="rounded-2xl bg-white p-5 shadow-md md:p-6">
              <span className="flex items-center gap-3">
                {s.photo && (
                  <img
                    src={s.photo}
                    alt={`${s.name}, Learn With Smile learner`}
                    width={48}
                    height={48}
                    loading="lazy"
                    className="h-12 w-12 rounded-full object-cover"
                  />
                )}
                <span>
                  <strong className="block font-display font-extrabold text-ink">{s.name}</strong>
                  <span className="text-sm text-ink/70">{s.role}</span>
                </span>
              </span>
              <dl className="mt-4 grid gap-2 text-[15px]">
                <div className="rounded-xl bg-terra-soft px-3 py-2">
                  <dt className="text-xs font-bold uppercase tracking-wide text-terra-ink">
                    Before
                  </dt>
                  <dd className="text-ink">{s.problem}</dd>
                </div>
                <div className="rounded-xl bg-brand-soft px-3 py-2">
                  <dt className="text-xs font-bold uppercase tracking-wide text-brand-deep">
                    After
                  </dt>
                  <dd className="text-ink">{s.result}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 8 ─ Teachers ───────────────────────────────────────────────────────── */

const TEACHER_LINE: Record<string, string> = {
  sunanda: "Lead educator · Intermediate English Communication",
  janvi: "Interactive Speaking",
  aryakanya: "Communication Fundamentals",
  sneha: "GDPI & Interview Preparation",
};

function Teachers() {
  const founder = PROOF_MEDIA.founder;
  return (
    <section id="teachers" className="section scroll-mt-24 bg-white" aria-labelledby="teachers-h">
      <div className="container-x">
        <span className="eyebrow eyebrow-indigo">Teachers</span>
        <h2 id="teachers-h" className="section-title mt-3">
          The same teacher for your whole course
        </h2>
        <ul
          className={`mt-7 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 ${founder ? "lg:grid-cols-5" : ""}`}
        >
          {founder && (
            <li>
              <img
                src={founder.photo}
                alt={founder.name}
                loading="lazy"
                className="aspect-square w-full rounded-2xl object-cover"
              />
              <strong className="mt-3 block font-display font-extrabold text-ink">
                {founder.name}
              </strong>
              <span className="block text-sm leading-snug text-ink/70">{founder.line}</span>
            </li>
          )}
          {EDUCATOR_ORDER.map((id) => {
            const e = EDUCATORS[id];
            return (
              <li key={id}>
                <a href={educatorHref(e)} className="group block">
                  <span className="block overflow-hidden rounded-2xl bg-paper">
                    <SmartImage
                      src={e.image}
                      alt={e.name}
                      ratio="1/1"
                      sizes="(min-width: 1024px) 20vw, 45vw"
                      imgClassName="transition duration-300 group-hover:scale-[1.03]"
                    />
                  </span>
                  <strong className="mt-3 block font-display font-extrabold text-ink group-hover:underline">
                    {e.name}
                  </strong>
                  <span className="block text-sm leading-snug text-ink/70">
                    {TEACHER_LINE[id] ?? e.jobTitle}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* 9 ─ What's included ────────────────────────────────────────────────── */

const INCLUDED: { icon: IconName; top: string; sub: string; to?: string }[] = [
  { icon: "mic", top: "Live classes", sub: "2 or 3 a week, with the same teacher" },
  { icon: "review", top: "Weekly teacher review", sub: "of your reading and speaking" },
  {
    icon: "book",
    top: "Practice materials and the Bolo app",
    sub: "whenever you want, between classes",
  },
  { icon: "shield", top: "Pay month by month", sub: "no auto-debit, no loan" },
  {
    icon: "play",
    top: `${DEMO_FEE.display} Demo Class`,
    sub: "adjusted in your fee if you join within 48 hours",
    to: "/course-demo-session",
  },
];

function Included() {
  return (
    <section className="section bg-paper" aria-labelledby="included">
      <div className="container-x grid gap-4 lg:grid-cols-[1fr_1.6fr] lg:items-stretch lg:gap-5">
        <div className="flex flex-col justify-between gap-5 rounded-2xl bg-brand-deep p-6 text-white md:p-8">
          <div>
            <span className="eyebrow eyebrow-white">What's included</span>
            <h2 id="included" className="section-title mt-3 text-white">
              What one monthly fee includes
            </h2>
          </div>
          <p>
            <span className="block text-sm font-semibold text-white/85">From</span>
            <strong className="block font-display text-5xl font-extrabold leading-none">
              {FROM_FEE.display}
            </strong>
            <span className="mt-1 block font-semibold text-sunshine-light">
              a month, taxes included
            </span>
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {INCLUDED.map((it, n) => {
            const body = (
              <>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-soft text-brand-deep">
                  <Icon name={it.icon} size={19} />
                </span>
                <span className="min-w-0">
                  <strong className="block font-display font-extrabold leading-snug text-ink">
                    {it.top}
                  </strong>
                  <span className="block text-sm leading-snug text-ink/70">{it.sub}</span>
                </span>
              </>
            );
            return (
              <li
                key={it.top}
                className={`rounded-2xl bg-white shadow-md ${n === INCLUDED.length - 1 ? "sm:col-span-2" : ""}`}
              >
                {it.to ? (
                  <Link
                    to={it.to}
                    className="flex h-full items-start gap-3 rounded-2xl p-4 hover:bg-brand-soft/40"
                  >
                    {body}
                  </Link>
                ) : (
                  <span className="flex h-full items-start gap-3 p-4">{body}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
