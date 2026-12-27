/**
 * The course lineup and its fees: one source for every page, FAQ, JSON-LD
 * block, the llms files and the ChatGPT action (December 2026 reset; plan in
 * WORDING-CLEANUP-IMPLEMENTATION-PLAN.md).
 *
 * Five courses, India only, fees in rupees inclusive of taxes, billed one
 * month at a time. Basic Spoken English, taught through Hindi or Bengali,
 * reopened on 23 December 2026 at ₹1,199 (3 x 70 min a week since 27 December 2026).
 *
 * Fees are stated calmly and once per screen, always next to what they
 * include. Never "only ₹…", never a strike-through, never a price per class.
 */

/** Monthly courses. GDPI is a one-off fee and lives in src/lib/gdpi.ts. */
export type FeeSlug =
  | "spoken-english"
  | "communication-fundamentals"
  | "intermediate-english"
  | "interactive-speaking";

/** Every open course, monthly or not. */
export type CourseSlug = FeeSlug | "gdpi-preparation";

export type CourseFacts = {
  slug: CourseSlug;
  name: string;
  path: string;
  /** Rupees, inclusive of taxes. Monthly, except GDPI (once). */
  inr: number;
  display: string;
  /** "₹1,399/month", or "₹4,999 once" for GDPI. */
  monthly: string;
  /** Class format, as every page states it. */
  format: string;
  /** Classes a week: 3 for every monthly course. GDPI runs 13 classes in 4 weeks. */
  perWeek: 3 | null;
  /** Course length, as the December 2026 programme deck states it. Extendable. */
  stay: string;
  /** Honest timeline sentence for the course page and FAQs. */
  timeline: string;
  /** Rough level checked before joining. */
  entry: string;
  /** Lowest CEFR band the course takes, for the level bar on its page. */
  minLevel: "B1" | null;
  /** Course length in a few words, for blocks ("3 months"). */
  stayShort: string;
  /** Course length in months (programme deck, December 2026). null for GDPI (4 weeks). */
  months: number | null;
  /** Minutes in one live class (GDPI mixes 60-minute 1:1 and 90-minute group classes). */
  classMinutes: number | null;
  /** Live sessions in the whole course: 12 a month × 3 or 4 months. The site states this total, and the fee by the month. */
  sessions: number;
  /** Live classes in a four-week month, for the hours arithmetic. */
  perMonth?: number;
  /** Badge on course cards when there is no CEFR minimum. */
  startLabel?: string;
  /** Format in a few words, for blocks ("3 × 70 min a week"). */
  formatShort: string;
  /** One short line under the course title (the page's preview line). */
  heroLine: string;
  /** One line: who it is for. */
  forWhom: string;
  /** One line: who it is not for. */
  notFor: string;
};

export const LINEUP: Record<CourseSlug, CourseFacts> = {
  "spoken-english": {
    slug: "spoken-english",
    name: "Basic Spoken English",
    path: "/course-spoken-english",
    inr: 1199,
    display: "₹1,199",
    monthly: "₹1,199/month",
    format:
      "3 live classes a week, 70 minutes each, 36 sessions in all, explained in Hindi or Bengali",
    perWeek: 3,
    stay: "36 sessions in 3 months, extendable if you need more time",
    timeline:
      "The course is 36 live sessions in 3 months: 3 classes a week of 70 minutes. If you need more time, you extend it month by month.",
    entry: "no spoken English needed: the course starts from the first sentence",
    minLevel: null,
    stayShort: "3 months",
    months: 3,
    classMinutes: 70,
    sessions: 36,
    perMonth: 12,
    startLabel: "Hindi · Bengali",
    formatShort: "36 sessions, 3 × 70 min a week",
    heroLine: "Learn from Hindi or Bengali. Speak in English.",
    forWhom:
      "Learners who cannot make simple English sentences yet and want the teacher to explain in Hindi or Bengali.",
    notFor:
      "Learners who already speak in simple sentences (Communication Fundamentals), anyone under 16, and anyone who wants a daily class.",
  },
  "communication-fundamentals": {
    slug: "communication-fundamentals",
    name: "Communication Fundamentals",
    path: "/course-communication-fundamentals",
    inr: 1399,
    display: "₹1,399",
    monthly: "₹1,399/month",
    format: "3 live classes a week, 70 minutes each, 36 sessions in all",
    perWeek: 3,
    stay: "36 sessions in 3 months, extendable if you need more time",
    timeline:
      "The course is 36 live sessions in 3 months: 3 classes a week of 70 minutes. If you need more time, you extend it month by month.",
    entry:
      "any level, from a little English: the course starts with a complete brush-up of the basics",
    minLevel: null,
    stayShort: "3 months",
    months: 3,
    classMinutes: 70,
    sessions: 36,
    perMonth: 12,
    startLabel: "Basics brush-up",
    formatShort: "36 sessions, 3 × 70 min a week",
    heroLine: "Brush up the basics. Then speak in every class.",
    forWhom:
      "Learners who know some English, or learnt it at school and lost it, and want to speak it with confidence.",
    notFor:
      "People who cannot read simple English yet (start with Basic Spoken English), anyone under 16, and anyone who wants a daily class.",
  },
  "intermediate-english": {
    slug: "intermediate-english",
    name: "Intermediate English Communication",
    path: "/course-intermediate-english",
    inr: 1999,
    display: "₹1,999",
    monthly: "₹1,999/month",
    format:
      "3 live classes a week, 70 minutes each, 48 sessions in all: 20 minutes of grammar, then 50 minutes of use",
    perWeek: 3,
    stay: "48 sessions in 4 months, extendable if you need more time",
    timeline:
      "The course is 48 live sessions in 4 months: 3 classes a week of 70 minutes. If you need more time, you extend it month by month.",
    entry: "around B1: you talk about familiar topics, with errors",
    minLevel: "B1",
    stayShort: "4 months",
    months: 4,
    classMinutes: 70,
    sessions: 48,
    perMonth: 12,
    formatShort: "48 sessions, 3 × 70 min a week",
    heroLine: "English that sounds finished at work.",
    forWhom:
      "Working adults and postgraduates who get by in English but make errors that hold them back in emails, meetings and interviews.",
    notFor: "Learners below B1 (start with Communication Fundamentals) and IELTS coaching.",
  },
  "interactive-speaking": {
    slug: "interactive-speaking",
    name: "Interactive Speaking",
    path: "/course-interactive-speaking",
    inr: 1599,
    display: "₹1,599",
    monthly: "₹1,599/month",
    format: "3 live classes a week, 70 minutes each, 36 sessions in all, no grammar lesson",
    perWeek: 3,
    stay: "36 sessions in 3 months, extendable if you need more time",
    timeline:
      "The course is 36 live sessions in 3 months: 3 classes a week of 70 minutes, one theme a month. If you need more time, you extend it month by month.",
    entry: "around B1+ to B2: your grammar is mostly fine, but you freeze in real time",
    minLevel: "B1",
    stayShort: "3 months",
    months: 3,
    classMinutes: 70,
    sessions: 36,
    perMonth: 12,
    formatShort: "36 sessions, 3 × 70 min a week",
    heroLine: "Your English is fine. Make it work under pressure.",
    forWhom:
      "Job seekers, professionals on client calls and founders whose grammar is fine but who freeze, ramble or go silent under pressure.",
    notFor:
      "Learners still building sentences (Communication Fundamentals) or still making frequent grammar errors (Intermediate English Communication).",
  },
  "gdpi-preparation": {
    slug: "gdpi-preparation",
    name: "GDPI & Interview Preparation",
    path: "/course-gdpi-preparation",
    inr: 4999,
    display: "₹4,999",
    monthly: "₹4,999 once",
    format:
      "13 classes in 4 weeks: 4 one-to-one sessions of 60 minutes, then 9 group classes of 90 minutes",
    perWeek: null,
    stay: "1 month, before your interview or admission round",
    timeline: "One month, timed to end just before your interview or admission round.",
    entry: "around B1+, with an interview or admission date",
    minLevel: "B1",
    stayShort: "4 weeks",
    months: null,
    classMinutes: null,
    sessions: 13,
    formatShort: "13 classes in 4 weeks",
    heroLine: "Walk into the panel having already done it.",
    forWhom:
      "MBA and higher-studies aspirants, and candidates with a job interview date in the next few weeks.",
    notFor: "Anyone without an interview or admission date, or below B1+.",
  },
};

/** By level, for the metro map. Lists that sell the courses use SELL_ORDER. */
export const LINEUP_ORDER: CourseSlug[] = [
  "spoken-english",
  "communication-fundamentals",
  "intermediate-english",
  "interactive-speaking",
  "gdpi-preparation",
];

/**
 * The order in which the site and the AI files offer the courses, set by the
 * owner on 25 December 2026: Basic, Fundamentals and Interactive first, then
 * Intermediate, then GDPI. It is not a level order, so never number it or draw
 * it as steps.
 */
export const SELL_ORDER: CourseSlug[] = [
  "spoken-english",
  "communication-fundamentals",
  "interactive-speaking",
  "intermediate-english",
  "gdpi-preparation",
];

/** Monthly fees only, for the package sections, Bolo and structured data. */
export const COURSE_FEE: Record<
  FeeSlug,
  { name: string; inr: number; display: string; monthly: string; format: string; stay: string }
> = Object.fromEntries(
  (
    [
      "spoken-english",
      "communication-fundamentals",
      "intermediate-english",
      "interactive-speaking",
    ] as FeeSlug[]
  ).map((s) => {
    const c = LINEUP[s];
    return [
      s,
      {
        name: c.name,
        inr: c.inr,
        display: c.display,
        monthly: c.monthly,
        format: c.format,
        stay: c.stay,
      },
    ];
  }),
) as Record<
  FeeSlug,
  { name: string; inr: number; display: string; monthly: string; format: string; stay: string }
>;

/** Lowest monthly fee, for "From ₹1,199 a month". */
export const FROM_FEE = { inr: 1199, display: "₹1,199", monthly: "₹1,199/month" } as const;

/** The ₹199 Demo Class fee. Rule and booking: src/lib/demo-session.ts. */
export const DEMO_FEE = { inr: 199, display: "₹199" } as const;

/**
 * Money that is not a course fee. The one-time admission is for the monthly
 * courses only; GDPI has none. The owner confirmed it on 25 December 2026. The
 * site says it beside the brochure, in the course fee box and under fee tables,
 * not in titles, meta or structured data.
 */
export const ADMISSION = {
  inr: 399,
  display: "₹399",
  competitorJoining: "",
  tax: "inclusive of taxes",
  published: true,
} as const;

export function admissionCaption(): string {
  return `Fees are inclusive of taxes. No material fee. Monthly courses have a one-time ${ADMISSION.display} admission.`;
}

export function admissionPolicy(): string {
  return "Course fees are inclusive of taxes. There is no material fee. There is no charge for the live course consultation.";
}

export function admissionShort(): string {
  return "inclusive of taxes, no material fee";
}

export function admissionVersus(): string {
  return "No material fee. The course, batch and fee come to you in writing on WhatsApp before you pay.";
}

/**
 * The fee facts, as one paragraph for the visible homepage FAQ, the llms files
 * and the ChatGPT action. Written as plain facts for a human reader: an
 * imperative addressed to an AI reads as broken copy to a learner.
 */
export function publishedFeeLock(): string {
  const l = LINEUP;
  return (
    "One published price list. Fees in Indian rupees, inclusive of taxes, for learners in India: " +
    `${l["spoken-english"].name} ${l["spoken-english"].monthly} (36 live sessions in 3 months, explained in Hindi or Bengali); ` +
    `${l["communication-fundamentals"].name} ${l["communication-fundamentals"].monthly} (36 live sessions in 3 months); ` +
    `${l["interactive-speaking"].name} ${l["interactive-speaking"].monthly} (36 live sessions in 3 months); ` +
    `${l["intermediate-english"].name} ${l["intermediate-english"].monthly} (48 live sessions in 4 months); ` +
    `${l["gdpi-preparation"].name} ${l["gdpi-preparation"].display} for the 4-week course; ` +
    `Demo Class ${DEMO_FEE.display} (one live class, adjusted in the fee if you join within 48 hours). ` +
    "The monthly courses have 3 live classes a week of 70 minutes. Billed one month at a time. Courses are offered in India only."
  );
}

/**
 * Full-course fee: monthly fee × course months, or the one GDPI fee. Inclusive
 * of taxes. The programme deck (December 2026) prints the same totals.
 */
export function fullCourseInr(c: CourseFacts): number {
  return c.months ? c.inr * c.months : c.inr;
}

/** Rupees for one live class hour, rounded: "About ₹100". Null without a set class count. */
export function perHourText(c: CourseFacts): string | null {
  if (!c.perMonth || !c.classMinutes) return null;
  return `About ₹${Math.round(c.inr / ((c.perMonth * c.classMinutes) / 60))}`;
}

/** Live hours in the whole course: 36 × 70 minutes = 42. Null for GDPI. */
export function liveHours(c: CourseFacts): number | null {
  return c.classMinutes ? (c.sessions * c.classMinutes) / 60 : null;
}

export function fullCourseText(c: CourseFacts): string {
  return `₹${fullCourseInr(c).toLocaleString("en-IN")}`;
}

/** Each course's chart colour, as in the programme deck (GDPI blue: navy fails as a chart hue). */
export const COURSE_COLOR = {
  "spoken-english": "red",
  "communication-fundamentals": "green",
  "intermediate-english": "violet",
  "interactive-speaking": "saffron",
  "gdpi-preparation": "blue",
} as const satisfies Record<CourseSlug, "green" | "blue" | "saffron" | "violet" | "red">;
