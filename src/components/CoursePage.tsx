import type { ReactNode } from "react";
import { CourseExamples, CourseFacts } from "@/components/course/CourseFacts";
import { BrochureBand } from "@/components/Brochure";
import { Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { CourseSessions } from "@/components/TotalSessions";
import { SectionHeader } from "@/components/ui-bits";
import { Icon, type IconName } from "@/components/Icon";
import { SmartImage } from "@/components/SmartImage";
import { Reveal } from "@/components/Reveal";
import { CourseIncluded } from "@/components/package/PackageSections";
import { CourseEducator } from "@/components/CourseEducator";
import { EDUCATORS, educatorForCourse } from "@/lib/educators";
import type { LanguageCourse } from "@/lib/basic-language-courses";
import { COURSE_STORY } from "@/lib/course-story";
import {
  CourseAnswer,
  CourseFit,
  CourseInClass,
  CourseStories,
  CourseTimeline,
} from "@/components/course/CourseStory";
import { LanguageBridge } from "@/components/course/LanguageBridge";
import { LanguageSlips } from "@/components/course/LanguageSlips";
import { MonthlyExam } from "@/components/course/MonthlyExam";
import { MonthPlan } from "@/components/course/MonthPlan";
import { MONTH_PLAN } from "@/lib/month-plan";
import { COURSE_FEE, LINEUP, type CourseSlug, type FeeSlug } from "@/lib/fees";

const isPackageSlug = (slug: string): slug is FeeSlug => slug in COURSE_FEE;
import { CourseSnapshot, RoadSign } from "@/components/snapshots/CourseSnapshots";
import { CourseLadder, Roadmap, type CourseVisuals } from "@/components/CourseVisuals";
import { COURSE_LINES } from "@/lib/course-lines";
import { HeroPoints, HeroStats } from "@/components/HeroFacts";
import { ROOM_FACT } from "@/lib/hero-facts";
import { ConsultCta } from "@/components/ConsultCta";
import { LevelBar } from "@/components/LevelBar";
import { waConsult } from "@/lib/whatsapp";
import { RATING } from "@/lib/rating";
import { courseFaqs } from "@/lib/course-faqs";
import { examAnswer } from "@/lib/monthly-exam";
import { FaqItem } from "@/components/FaqSection";

export type Module = { title: string; items: string[] };
export type Project = { title: string; brief: string; deliverable: string };

/** A short block in the learner's own language (Hindi / Bengali courses). */
export type NativeSection = {
  lang: "hi" | "bn";
  /** Section id on the page (`#hindi`, `#bengali`), also used by deep links. */
  anchor: string;
  /** English label for that anchor in deep-link lists. */
  linkLabel: string;
  label: string;
  heading: string;
  intro: string;
  points: string[];
  faqs: { q: string; a: string }[];
  cta: string;
  waMessage: string;
};

/** A short English section, e.g. Hindi and Bengali support in Communication Fundamentals. */
export type SupportSection = {
  /** Section id; old Hindi and Bengali course addresses redirect to it. */
  anchor: string;
  heading: string;
  body: string;
  points: string[];
};

export type CourseData = {
  slug: string;
  /** Minimum level, shown in the first screen so beginners see it before anything else. */
  entry?: string;
  support?: SupportSection;
  /** Fee and package this course shares, when it is a variant of another course. */
  feeSlug?: FeeSlug;
  /** Native-language block; the page stays English-primary. */
  native?: NativeSection[];
  title: string;
  /** Used inside headings when the full title is too long for them. */
  shortName?: string;
  tagline: string;
  category: string;
  categoryColor: "brand" | "indigo";
  icon: IconName;
  heroImage: string;
  midImage: string;
  footerImage: string;
  duration: string;
  durationQualifier?: string;
  continueNote?: string;
  format: string;
  price: string;
  liveNote?: string;
  snapshotBatchBig?: string;
  snapshotBatchSmall?: string;
  waDemo?: string;
  outcomes: string[];
  modules: Module[];
  projects?: Project[];
  faqs?: { q: string; a: string }[];
  /** Class split, month-by-month roadmap and coverage map. */
  visuals?: CourseVisuals;
  /** Who should already be able to do what before joining (Course.coursePrerequisites). */
  prerequisites?: string;
  metaDescription: string;
};

const RELATED_GUIDES: Record<string, { href: string; title: string; description: string }[]> = {
  "spoken-english": [
    {
      href: "/english-class-fees-india",
      title: "English class fees in India",
      description: "What each course costs, and what other providers charge.",
    },
    {
      href: "/course-spoken-english-hindi",
      title: "Basic Spoken English: Hindi to English",
      description: "Where Hindi speakers get stuck, and the first month explained in Hindi.",
    },
    {
      href: "/course-spoken-english-bengali",
      title: "Basic Spoken English: Bengali to English",
      description: "Where Bengali speakers get stuck, and the first month explained in Bengali.",
    },
    {
      href: "/spoken-english-in-hindi",
      title: "Spoken English in Hindi (हिंदी में)",
      description: "Word order, common mistakes and fees, written in Hindi.",
    },
    {
      href: "/spoken-english-in-bengali",
      title: "Spoken English in Bengali (বাংলায়)",
      description: "Word order, common mistakes and fees, written in Bengali.",
    },
    {
      href: "/blog/basic-spoken-english-or-communication-fundamentals",
      title: "Basic or Fundamentals: which first?",
      description: "Two starting courses side by side, and three questions to decide.",
    },
    {
      href: "/english-speaking-level-test",
      title: "1-minute English level check",
      description: "See where you would start before you book. No sign-up.",
    },
    {
      href: "/course-communication-fundamentals",
      title: "Next step: Communication Fundamentals",
      description: "3 classes a week in English, once simple sentences come easily.",
    },
    {
      href: "/how-long-to-learn-spoken-english",
      title: "How long spoken English takes",
      description: "Course lengths and what each one gets you to.",
    },
    {
      href: "/spoken-business-or-interactive-english",
      title: "Which English class do I need?",
      description: "Five courses, one table: find your gap.",
    },
  ],
  "spoken-english-hindi": [
    {
      href: "/spoken-english-in-hindi",
      title: "Spoken English in Hindi (हिंदी में)",
      description: "Word order, common mistakes and fees, written in Hindi.",
    },
    {
      href: "/blog/stop-translating-from-hindi-when-speaking-english",
      title: "Stop translating from Hindi",
      description: "How to start the sentence in English instead of moving it across.",
    },
    {
      href: "/course-communication-fundamentals",
      title: "Next step: Communication Fundamentals",
      description: "3 classes a week in English, once simple sentences come easily.",
    },
    {
      href: "/english-speaking-level-test",
      title: "1-minute English level check",
      description: "See where you would start before you book. No sign-up.",
    },
    {
      href: "/course-spoken-english-bengali",
      title: "More comfortable in Bengali?",
      description: "The same course in a separate Bengali batch.",
    },
  ],
  "spoken-english-bengali": [
    {
      href: "/spoken-english-in-bengali",
      title: "Spoken English in Bengali (বাংলায়)",
      description: "Word order, common mistakes and fees, written in Bengali.",
    },
    {
      href: "/blog/english-mistakes-bengali-speakers-make",
      title: "English mistakes Bengali speakers make",
      description: "The slips that stay for years, and how to correct them.",
    },
    {
      href: "/course-communication-fundamentals",
      title: "Next step: Communication Fundamentals",
      description: "3 classes a week in English, once simple sentences come easily.",
    },
    {
      href: "/english-speaking-level-test",
      title: "1-minute English level check",
      description: "See where you would start before you book. No sign-up.",
    },
    {
      href: "/spoken-english-classes-kolkata",
      title: "Our office in Kolkata",
      description: "Visit by appointment. Every class is live online.",
    },
    {
      href: "/course-spoken-english-hindi",
      title: "More comfortable in Hindi?",
      description: "The same course in a separate Hindi batch.",
    },
  ],
  "communication-fundamentals": [
    {
      href: "/free-english-speaking-practice-vs-paid-class",
      title: "Used an English app and still freeze?",
      description: "What an app cannot copy, and which class comes next.",
    },
    {
      href: "/blog/i-understand-english-but-cannot-speak",
      title: "I understand English but cannot speak: how to fix it",
      description: "Why the words do not come out, and what to practise first.",
    },
    {
      href: "/english-class-fees-india",
      title: "English class fees in India",
      description: "What each course costs, and what other providers charge.",
    },
    {
      href: "/english-speaking-level-test",
      title: "1-minute English level check",
      description: "See where you would start before you book. No sign-up.",
    },
    {
      href: "/how-to-speak-english-fluently",
      title: "How to speak English fluently",
      description: "Speaking minutes, not 30-day ads. Drills plus when a live class helps.",
    },
    {
      href: "/spoken-business-or-interactive-english",
      title: "Which English class do I need?",
      description: "Fundamentals, Intermediate or Interactive: pick the bottleneck, not all three.",
    },
    {
      href: "/spoken-english-classes-kolkata",
      title: "Spoken English classes in Kolkata",
      description: "Live online from our Kolkata office: slots, fees and Bengali-speaker errors.",
    },
    {
      href: "/blog/5-speaking-habits-that-killed-my-hesitation",
      title: "5 speaking habits that reduce hesitation",
      description: "Practical exercises for building retrieval speed and speaking confidence.",
    },
  ],
  "intermediate-english": [
    {
      href: "/course-business-english",
      title: "Business English: which course fits your work",
      description: "Meetings, client calls, updates and emails, matched to a course and fee.",
    },
    {
      href: "/blog/english-mistakes-at-work",
      title: "How to avoid grammar mistakes while speaking",
      description: "The errors experienced professionals repeat, and a two-week way to stop yours.",
    },
    {
      href: "/intermediate-spoken-english-course-india",
      title: "Intermediate or advanced: which is right for you?",
      description: "Find your level, then see what the 4 months cover and what they do not.",
    },
    {
      href: "/spoken-business-or-interactive-english",
      title: "Fundamentals, Intermediate or Interactive?",
      description: "One test: can you finish a sentence, and does it come out right?",
    },
    {
      href: "/blog/5-email-phrases-that-sound-more-professional",
      title: "5 email phrases that sound more professional",
      description: "Clearer work emails, with before-and-after examples.",
    },
    {
      href: "/english-institute-comparison-india",
      title: "Compare fees with other providers",
      description: "One-to-one and group options for working adults, and when they fit better.",
    },
    {
      href: "/how-to-speak-english-fluently",
      title: "How to speak English fluently",
      description:
        "Free drills for the days between classes: shadowing, recordings, 60-second turns.",
    },
    {
      href: "/blog/5-speaking-habits-that-killed-my-hesitation",
      title: "5 speaking habits that reduce hesitation",
      description: "Cut the um, ah, like: the same filler drills used in the Foundation phase.",
    },
  ],
  "interactive-speaking": [
    {
      href: "/free-english-speaking-practice-vs-paid-class",
      title: "Used an English app and still freeze?",
      description: "What an app cannot copy, and which class comes next.",
    },
    {
      href: "/course-business-english",
      title: "Business English: which course fits your work",
      description: "Meetings, client calls, updates and emails, matched to a course and fee.",
    },
    {
      href: "/blog/how-to-speak-to-senior-management-in-english",
      title: "Speaking to senior management",
      description: "Status, risk, ask: a 45-second update and lines for when they interrupt.",
    },
    {
      href: "/blog/english-for-new-managers",
      title: "English for new managers",
      description: "Giving work, giving feedback and saying no to your team.",
    },
    {
      href: "/blog/appraisal-discussion-in-english",
      title: "Appraisal discussion in English",
      description: "Your results in two sentences each, and how to ask for a raise.",
    },
    {
      href: "/interactive-english-class-hesitation",
      title: "How to stop hesitating when you speak",
      description: "You know the words. You go silent. Talk every hour, on purpose.",
    },
    {
      href: "/spoken-business-or-interactive-english",
      title: "Which English class do I need?",
      description: "Interactive assumes there is language to retrieve. Spoken first if not.",
    },
    {
      href: "/blog/5-speaking-habits-that-killed-my-hesitation",
      title: "5 speaking habits that reduce hesitation",
      description: "Low-stakes practice ideas you can use between live classes.",
    },
    {
      href: "/english-for-client-calls-india",
      title: "How to speak on client calls",
      description: "Names, numbers, next step: clarity, not a fake accent.",
    },
    {
      href: "/english-for-presentations-india",
      title: "Explain your work in 3 minutes",
      description: "One outcome, three beats, one ask. Standups and client decks.",
    },
    {
      href: "/english-for-working-professionals-india",
      title: "English while you work",
      description: "Afternoon, evening and night IST. Live class; recording is revision.",
    },
    {
      href: "/workplace-english-course-online-india",
      title: "Workplace English guide",
      description: "Who needs workplace training, what to practise and when not to buy a course.",
    },
    {
      href: "/blog/english-for-office-meetings",
      title: "How to speak in meetings with confidence",
      description: "Practical phrases for updates, clarification, disagreement and decisions.",
    },
    {
      href: "/blog/english-for-bpo-customer-support",
      title: "English for BPO and customer support",
      description: "Call handling, complaint language, recovery phrases and clear next steps.",
    },
    {
      href: "/english-institute-comparison-india",
      title: "Compare fees with other providers",
      description: "One-to-one and group options for working adults, and when they fit better.",
    },
    {
      href: "/blog/bpo-to-client-facing-role-roadmap",
      title: "BPO to client-facing role roadmap",
      description: "A practical communication and career progression plan.",
    },
  ],
};

function SupportBlock({ support }: { support: SupportSection }) {
  return (
    <section
      id={support.anchor}
      aria-labelledby={`${support.anchor}-heading`}
      className="section scroll-mt-32"
    >
      <div className="container-x grid max-w-5xl gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
        <div>
          <h2 id={`${support.anchor}-heading`} className="section-title font-bold text-ink">
            {support.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink/85 md:text-lg">{support.body}</p>
        </div>
        <div>
          <ol className="grid grid-cols-3 gap-2" aria-label="How Hindi and Bengali help works">
            {[
              {
                tag: "EN",
                label: "You speak",
                sub: "and get stuck",
                cls: "bg-white border-border",
              },
              {
                tag: "हिं · বাং",
                label: "Teacher explains",
                sub: "one short line",
                cls: "bg-amber-soft border-sunshine/45",
              },
              {
                tag: "EN",
                label: "You say it again",
                sub: "in English",
                cls: "bg-brand-soft border-brand/25",
              },
            ].map((st, i) => (
              <li
                key={st.label}
                className={`relative flex flex-col items-center rounded-2xl border p-3 text-center ${st.cls}`}
              >
                <span
                  className="font-display text-lg font-extrabold text-ink"
                  lang={i === 1 ? "hi" : "en"}
                >
                  {st.tag}
                </span>
                <strong className="mt-1 font-display text-xs font-extrabold leading-tight text-ink">
                  {st.label}
                </strong>
                <span className="text-xs text-ink/70">{st.sub}</span>
                {i < 2 && (
                  <span
                    className="absolute -right-2 top-1/2 z-10 grid h-5 w-5 -translate-y-1/2 place-items-center rounded-full bg-ink text-white"
                    aria-hidden="true"
                  >
                    <Icon name="arrow-right" size={11} />
                  </span>
                )}
              </li>
            ))}
          </ol>
          <ul className="mt-4 flex flex-col gap-2">
            {support.points.slice(1).map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm text-ink/85">
                <Icon name="check" size={17} className="mt-0.5 shrink-0 text-brand-deep" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/**
 * Jump-link click. Sections lower down render as they scroll into view, so a
 * far target (the FAQ) moves while the smooth scroll runs. Scroll once, then
 * re-aim after those sections have rendered.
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

export function CoursePage({
  data,
  language,
  related,
}: {
  data: CourseData;
  /** Set on the pages of Basic Spoken English for one teaching language. */
  language?: LanguageCourse;
  /** Optional cross-sell shown above the syllabus; only pages that pass it change. */
  related?: ReactNode;
}) {
  const shownTagline = data.tagline;
  const feeKey = data.feeSlug ?? data.slug;
  const story =
    language?.story ?? (feeKey in COURSE_STORY ? COURSE_STORY[feeKey as CourseSlug] : null);
  const name = data.shortName ?? data.title;
  // Section headings: people search "intermediate english course", and the full
  // name takes four lines on a phone.
  const headName = data.slug === "intermediate-english" ? "Intermediate English" : name;
  // The course's own teacher; a course with none assigned shows the lead educator.
  const teacher = educatorForCourse(feeKey) ?? (story ? EDUCATORS.sunanda : undefined);
  const waPrimary = data.waDemo ?? waConsult(data.title);
  const facts = isPackageSlug(feeKey) ? LINEUP[feeKey] : null;
  const faqs = courseFaqs(data);
  return (
    <Layout waMessage={waPrimary} footerImage={data.footerImage} levelLink>
      {/* HERO */}
      <section className="hero-teal relative overflow-hidden" id="overview">
        <div className="absolute inset-0 z-0">
          <SmartImage src={data.heroImage} fill priority sizes="100vw" />
          <div className="absolute inset-0 hero-veil" />
        </div>
        <div className="container-x pt-4 pb-8 md:pt-8 md:pb-20 grid gap-5 md:gap-10 items-center lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div className="hero-bob hero-copy min-w-0 text-cream">
            <Link
              to="/english-career"
              className="inline-flex min-h-[48px] items-center gap-1 font-display text-sm font-semibold text-sunshine hover:underline"
            >
              <Icon name="arrow-right" size={14} className="rotate-180" /> All courses
            </Link>
            <h1 className="mt-1 text-[2.35rem] font-extrabold leading-[1.04] text-cream md:text-6xl">
              {data.title}
              {story && (
                <span className="mt-2 block font-display text-lg font-bold leading-snug text-white md:text-2xl">
                  {story.searchLine}
                </span>
              )}
            </h1>
            <p className="mt-3 max-w-xl font-display text-lg font-bold text-sunshine md:text-xl">
              {language?.heroLine ?? facts?.heroLine ?? shownTagline}
            </p>
            {facts?.minLevel && <LevelBar min={facts.minLevel} className="mt-3 md:mt-5" />}
            {facts && (
              <>
                <HeroPoints
                  items={COURSE_LINES[facts.slug].map((l) =>
                    language
                      ? { ...l, lead: l.lead.replace("Hindi or Bengali", language.name) }
                      : l,
                  )}
                />
                <HeroStats
                  label={`${facts.name}: fee, classes, batch and length`}
                  items={[
                    { value: facts.display, label: "a month, taxes included" },
                    {
                      value: `${facts.perWeek} a week`,
                      label: `live online classes, ${facts.classMinutes} minutes each`,
                    },
                    ROOM_FACT,
                    {
                      value: `${facts.sessions} sessions`,
                      label: `in ${facts.stayShort}, extend if you need`,
                    },
                  ]}
                />
              </>
            )}
            <div id="fees" className="mt-5 max-w-2xl md:mt-6" data-cta-location="hero">
              <ConsultCta
                message={waPrimary}
                chatMessage={waPrimary}
                tone="dark"
                facts={false}
                levelTest
                courseSlug={feeKey}
              />
            </div>
            <p className="mt-3 hidden flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/90 sm:flex">
              <a
                href={RATING.readUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-1.5 font-semibold text-sunshine hover:underline"
              >
                <Icon name="star" size={15} /> {RATING.value} · {RATING.count} {RATING.source}{" "}
                reviews
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="clock" size={15} /> A teacher replies on WhatsApp within 24 hours.
              </span>
            </p>
          </div>
          {language ? (
            <RoadSign lang={language.lang} />
          ) : (
            isPackageSlug(feeKey) && <CourseSnapshot slug={feeKey} />
          )}
        </div>
      </section>

      {/* Jump links: serious buyers go straight to fees, syllabus and questions. */}
      <nav
        aria-label="On this page"
        data-jump-links=""
        className="sticky top-16 lg:top-[72px] z-20 border-b border-border bg-white/95 backdrop-blur"
      >
        <div className="container-x flex gap-2 overflow-x-auto py-2.5 text-sm font-display font-bold no-scrollbar">
          {[
            facts && { href: "#sessions", label: `${facts.sessions} sessions` },
            data.native && {
              href: "#learn-from",
              label: language ? `From ${language.name}` : "हिंदी · বাংলা",
            },
            language && { href: "#slips", label: "Common slips" },
            story && { href: "#for-you", label: "For you?" },
            !language && isPackageSlug(feeKey) && { href: "#course-facts", label: "Facts" },
            story && { href: "#in-class", label: "In a class" },
            !language && isPackageSlug(feeKey) && { href: "#examples", label: "Examples" },
            isPackageSlug(feeKey) &&
              MONTH_PLAN[feeKey] && { href: "#month-plan", label: "Weekly plan" },
            facts?.months && { href: "#monthly-exam", label: "Monthly exam" },
            { href: "#syllabus", label: "Syllabus" },
            isPackageSlug(feeKey) && { href: "#included", label: "Fees" },
            faqs.length > 0 && { href: "#faq", label: "FAQ" },
          ]
            .filter((l): l is { href: string; label: string } => Boolean(l))
            .map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => jumpTo(e, l.href)}
                className="inline-flex min-h-[48px] shrink-0 items-center rounded-xl border border-border px-3.5 text-ink/85 hover:border-brand hover:text-brand sm:min-h-[40px]"
              >
                {l.label}
              </a>
            ))}
        </div>
      </nav>

      {/* The template (strategy, "Template for every course page"): answer,
          for you / not for you, inside a class, honest timeline, teacher,
          stories, fee box, FAQ, check your level. */}
      <div className="course-bands">
        {facts && <CourseSessions slug={feeKey as CourseSlug} name={headName} />}

        {story && <CourseAnswer slug={feeKey as CourseSlug} story={story} />}

        {data.native && <LanguageBridge native={data.native} />}

        {language && <LanguageSlips course={language} />}

        {story && <CourseFit slug={feeKey as CourseSlug} story={story} name={headName} />}

        {!language && isPackageSlug(feeKey) && <CourseFacts slug={feeKey} name={headName} />}

        {data.support && <SupportBlock support={data.support} />}

        {story && <CourseInClass slug={feeKey as CourseSlug} story={story} name={headName} />}

        {!language && isPackageSlug(feeKey) && <CourseExamples slug={feeKey} />}

        {isPackageSlug(feeKey) && <MonthPlan slug={feeKey} plan={language?.plan} name={headName} />}

        {facts?.months && (
          <MonthlyExam
            title={`${headName}: an exam at the end of every month`}
            answer={examAnswer(data.title)}
            paper={`${name}, month 1`}
            topics={
              (
                language?.plan ?? (isPackageSlug(feeKey) ? MONTH_PLAN[feeKey] : undefined)
              )?.weeks.map((w) => w.title) ?? data.modules.slice(0, 4).map((m) => m.title)
            }
            months={facts.months}
          />
        )}

        {/* Syllabus on its timeline, one section. */}
        {data.visuals && (
          <Roadmap
            name={name}
            visuals={data.visuals}
            modules={data.modules}
            lead={story ? <CourseTimeline slug={feeKey as CourseSlug} /> : undefined}
          />
        )}

        <BrochureBand on="auto" />

        {/* OUTCOMES */}
        <section className="section" id="outcomes">
          <div className="container-x grid lg:grid-cols-[1fr_1.2fr] gap-10 items-center">
            <div className="hidden md:block">
              <SmartImage
                src={data.midImage}
                className="rounded-2xl shadow-md h-[360px] w-full"
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
            </div>
            <div>
              <SectionHeader
                eyebrow="What You'll Achieve"
                eyebrowTone="sun"
                title={`What you can do after ${headName}`}
                subtitle={
                  facts
                    ? `What you can do by the end of the ${facts.sessions} sessions, in ${facts.stayShort}. Extend month by month if you need more time.`
                    : undefined
                }
              />
              <ul className="grid sm:grid-cols-2 gap-3">
                {data.outcomes.map((o) => (
                  <li
                    key={o}
                    className="flex items-start gap-3 p-4 bg-white rounded-xl border border-border"
                  >
                    <span className="mt-0.5 h-6 w-6 rounded-full bg-brand text-white flex items-center justify-center shrink-0">
                      <Icon name="check" size={14} />
                    </span>
                    <span className="text-ink/85 text-sm leading-relaxed">{o}</span>
                  </li>
                ))}
              </ul>
              <ConsultCta
                message={waPrimary}
                chatMessage={waPrimary}
                facts={false}
                className="mt-6"
              />
            </div>
          </div>
        </section>

        {/* The teacher, named, with a photo. */}
        {teacher && (
          <CourseEducator
            educator={teacher}
            slug={feeKey}
            courseTitle={data.title}
            name={headName}
          />
        )}

        {story && <CourseStories slug={feeKey as CourseSlug} />}

        {/* Fee box: what the fee includes, the fee, then Book a consultation. */}
        {isPackageSlug(feeKey) && <CourseIncluded slug={feeKey} />}

        {related && <div className="container-x py-8 md:py-10">{related}</div>}

        <CourseLadder highlight={feeKey} />

        {data.projects && data.projects.length > 0 && (
          <section className="section" id="projects">
            <div className="container-x">
              <SectionHeader
                eyebrow="Capstone Projects"
                eyebrowTone="sun"
                title="Two India-Context Projects in This Course"
                subtitle="You don't just learn: you ship. Every learner builds these two portfolio-grade projects with direct teacher feedback during class or outside class when genuinely needed."
              />
              <Reveal stagger className="grid md:grid-cols-2 gap-5">
                {data.projects.map((p, i) => (
                  <article key={p.title} className="card-soft border-brand/20">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="h-10 w-10 rounded-xl bg-sunshine text-ink font-display font-extrabold flex items-center justify-center">
                        P{i + 1}
                      </span>
                      <h3 className="text-ink text-lg font-display font-bold">{p.title}</h3>
                    </div>
                    <p className="text-ink/85 text-sm leading-relaxed">{p.brief}</p>
                    <p className="mt-3 text-sm text-ink/90">
                      <strong className="text-brand">Deliverable:</strong> {p.deliverable}
                    </p>
                  </article>
                ))}
              </Reveal>
            </div>
          </section>
        )}

        {(RELATED_GUIDES[data.slug]?.length ?? 0) > 0 && (
          <section className="section" id="guides">
            <div className="container-x">
              <SectionHeader
                eyebrow="Guides"
                eyebrowTone="indigo"
                title={`Read before you join ${headName}`}
                subtitle="Short lessons to read before your consultation or between classes."
              />
              <ul className="grid gap-2 md:grid-cols-2 md:gap-4">
                {RELATED_GUIDES[data.slug].map((guide) => (
                  <li key={guide.href}>
                    <a
                      href={guide.href}
                      className="group flex h-full min-h-[52px] items-center justify-between gap-3 rounded-xl border border-border bg-white px-4 py-2.5 md:p-5"
                    >
                      <span>
                        <span className="block font-display text-base font-bold leading-snug text-ink group-hover:text-brand">
                          {guide.title}
                        </span>
                        <span className="mt-1.5 hidden text-sm text-ink/85 md:block">
                          {guide.description}
                        </span>
                      </span>
                      <Icon name="arrow-right" size={16} className="shrink-0 text-brand" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {faqs.length > 0 && (
          <section className="section" id="faq">
            <div className="container-x grid lg:grid-cols-[1fr_1.4fr] gap-10">
              <div>
                <SectionHeader
                  eyebrow="FAQs"
                  title={`${headName}: questions and answers`}
                  subtitle="Anything else? Message anytime: WhatsApp replies 10am–midnight IST."
                />
                <div className="hidden md:block">
                  <SmartImage
                    src={data.footerImage}
                    className="rounded-2xl shadow-md h-60 w-full"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                  />
                </div>
              </div>
              <div className="space-y-3">
                {/* Open by default: the answers stay in the DOM either way, but an
                  expanded first answer is what search and AI snippets quote. */}
                {faqs.map((f, i) => (
                  <FaqItem key={f.q} f={f} open={i === 0} />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
}
