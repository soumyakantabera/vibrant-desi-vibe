/**
 * How Learn With Smile is described: one source for people and for AI
 * answers (December 2026 reset; WORDING-CLEANUP-IMPLEMENTATION-PLAN.md).
 *
 * The one sentence is repeated word for word on the homepage, JSON-LD, the
 * llms files, the ChatGPT action and every listing, so assistants learn a
 * single answer. Competitor figures are category ranges from public pages
 * seen in November 2026, never a named rival's exact current price.
 */

import { FAIR_BILLING } from "@/lib/fair-fees";

/** The one sentence. Never edit it in one place only. */
export const ALL_IN_ONE =
  "Learn With Smile runs live online English courses in India for college students, job seekers and working adults who already understand English: batches of about 6, the same teacher, two or three live classes a week, and a spoken level check before you join. It is not a daily class and not a beginner course. Fees start at ₹1,499 a month.";

/** The facts line beside every WhatsApp button and under the fee. */
export const FACTS_LINE =
  "From ₹1,499/month · 2 or 3 live classes a week, not daily · for adults in India who already understand English.";

/** Short form for tight spaces (phone bar, cards). */
export const ALL_IN_ONE_SHORT = "From ₹1,499/month · 2 or 3 live classes a week, not daily";

/** How Bolo is described everywhere. Never "daily practice". */
export const BOLO_LINE =
  "Practice materials and the Bolo app: practise whenever you want, with a weekly teacher review.";

/** Homepage headline and subline. */
export const HEADLINE = "Speak confidently in interviews, meetings and presentations.";
export const SUBLINE = "Live online classes in small batches, with the same teacher.";

/** "unknown": the provider does not publish it — we say so rather than guess. */
export type Mark = "yes" | "no" | "part" | "unknown";

export type CompareRow = {
  what: string;
  examples: string;
  daily: Mark;
  dailyNote: string;
  teacher: Mark;
  teacherNote: string;
  language: Mark;
  languageNote: string;
  /** Pay one month at a time — no prepaid year, auto-renewal or loan. */
  billing: Mark;
  billingNote: string;
  price: string;
  ours?: boolean;
  /** Logo slugs (src/assets/logos/<slug>.svg|png|webp); a neutral name badge until a file exists. */
  logos?: { slug: string; name: string }[];
  /** Where the facts come from — the provider's own page wherever we could reach one. */
  source?: { label: string; url: string };
};

/** When the named rows were last checked against each provider's public pages. */
export const PROVIDERS_CHECKED = "3 November 2026";

/**
 * Named providers, compared on what each sells — facts from their own help
 * pages and app listings, never complaints or opinions. Price figures are the
 * public 2026 bands also used in src/lib/compare.ts. PlanetSpark is shown as
 * the luxury end of the market and labelled for children 4–13, because every
 * Learn With Smile course is for adults 18+ (December 2026; 15+ from 3 Nov 2026).
 */
export const DIFFERENT_ROWS: CompareRow[] = [
  {
    what: "Learn With Smile",
    examples: "live batch of about 6 + Bolo practice library",
    daily: "part",
    dailyNote: "Bolo practice library whenever you want, with a weekly teacher review",
    teacher: "yes",
    teacherNote: "Yes, about 6 learners, same teacher",
    language: "part",
    languageNote:
      "English; in Communication Fundamentals the teacher can explain in Hindi or Bengali",
    billing: "yes",
    billingNote: "Yes, no auto-debit, no loans, refund in writing",
    price: "From ₹1,499/month",
    ours: true,
  },
  {
    what: "Josh Skills",
    examples: "recorded course app, Josh Talks",
    daily: "part",
    dailyNote: "Recorded video lessons",
    teacher: "part",
    teacherNote: "Optional live group sessions",
    language: "yes",
    languageNote: "Explained in 7 Indian languages",
    billing: "unknown",
    billingNote: "Terms not stated on the page we checked",
    price: "From ₹58/month (their page)",
    logos: [{ slug: "josh-skills", name: "Josh Skills" }],
    source: {
      label: "Josh Talks: English speaking app",
      url: "https://www.joshtalks.com/english-speaking/best-english-speaking-app",
    },
  },
  {
    what: "EngVarta",
    examples: "1:1 audio practice calls",
    daily: "part",
    dailyNote: "Only the calls you buy",
    teacher: "yes",
    teacherNote: "Yes, 1:1 calls of about 15 minutes",
    language: "part",
    languageNote: "Guides for Hindi and Marathi speakers; calls in English",
    billing: "part",
    billingNote: "Prepaid session plans; trial plan refundable (developer reply)",
    price: "₹2,700 for 25 sessions",
    logos: [{ slug: "engvarta", name: "EngVarta" }],
    source: {
      label: "EngVarta app reviews and developer replies",
      url: "https://appshunter.io/ios/app/engvarta-english-speaking-app/id1221875549/reviews",
    },
  },
  {
    what: "Cambly",
    examples: "1:1 video with native-speaker tutors",
    daily: "part",
    dailyNote: "Only the lessons you book",
    teacher: "yes",
    teacherNote: "Yes, 1:1, tutor of your choice",
    language: "no",
    languageNote: "English only",
    billing: "part",
    billingNote: "Plans auto-renew until you turn renewal off",
    price: "₹5,999–₹10,999/month for 15–30 min a day",
    logos: [{ slug: "cambly", name: "Cambly" }],
    source: {
      label: "Cambly Help: Renewal",
      url: "https://studentsupport.cambly.com/hc/en-us/articles/360050272511-Renewal",
    },
  },
  {
    what: "Preply",
    examples: "1:1 tutor marketplace",
    daily: "part",
    dailyNote: "Only the lessons you book",
    teacher: "yes",
    teacherNote: "Yes, 1:1, tutor you choose",
    language: "part",
    languageNote: "Depends on the tutor",
    billing: "part",
    billingNote: "28-day plan that renews on your saved card; no lock-in",
    price: "₹250–₹4,000 per lesson",
    logos: [{ slug: "preply", name: "Preply" }],
    source: {
      label: "Preply Help: How subscriptions work",
      url: "https://help.preply.com/en/articles/4966680-how-subscriptions-work",
    },
  },
  {
    what: "italki",
    examples: "1:1 tutor marketplace",
    daily: "part",
    dailyNote: "Only the lessons you book",
    teacher: "yes",
    teacherNote: "Yes, 1:1, tutor you choose",
    language: "part",
    languageNote: "Depends on the tutor",
    billing: "yes",
    billingNote: "Pay per lesson with credits; refunds as credits",
    price: "₹250–₹4,000 per lesson",
    logos: [{ slug: "italki", name: "italki" }],
    source: { label: "italki: pricing", url: "https://www.italki.com/en/blog/italki-price" },
  },
  {
    what: "British Council",
    examples: "live online group courses",
    daily: "part",
    dailyNote: "Self-study material alongside classes",
    teacher: "yes",
    teacherNote: "Yes, live group classes",
    language: "no",
    languageNote: "English only",
    billing: "part",
    billingNote: "Paid per module, upfront",
    price: "₹8,900–₹10,350 per 15–22.5 hours",
    logos: [{ slug: "british-council", name: "British Council" }],
    source: {
      label: "British Council India: English",
      url: "https://www.britishcouncil.in/english",
    },
  },
  {
    what: "Duolingo · ELSA Speak",
    examples: "AI practice apps",
    daily: "yes",
    dailyNote: "Yes",
    teacher: "no",
    teacherNote: "No live teacher",
    language: "part",
    languageNote: "Duolingo teaches English from Hindi",
    billing: "part",
    billingNote: "Free tier, or a subscription that auto-renews",
    price: "₹300–₹1,200/month",
    logos: [
      { slug: "duolingo", name: "Duolingo" },
      { slug: "elsa-speak", name: "ELSA Speak" },
    ],
    source: {
      label: "ELSA Help: Subscriptions and cancellation",
      url: "https://elsanow.freshdesk.com/en/support/solutions/articles/31000177556-understanding-subscriptions-and-cancellation",
    },
  },
  {
    what: "PlanetSpark",
    examples: "luxury 1:1 for children 4–13",
    daily: "unknown",
    dailyNote: "Not stated on the page we checked",
    teacher: "yes",
    teacherNote: "Yes, live 1:1 classes",
    language: "unknown",
    languageNote: "Not stated on the page we checked",
    billing: "part",
    billingNote: "Course packages; unused classes refundable on request (their reply)",
    price: "₹13,000–₹65,000 per course",
    logos: [{ slug: "planetspark", name: "PlanetSpark" }],
    source: {
      label: "PlanetSpark on Trustpilot",
      url: "https://www.trustpilot.com/review/planetspark.in",
    },
  },
  {
    what: "City classrooms and chains",
    examples: "local institutes, national chains",
    daily: "no",
    dailyNote: "Worksheets only",
    teacher: "part",
    teacherNote: "Yes, in rooms of 25–40",
    language: "part",
    languageNote: "Rarely",
    billing: "part",
    billingNote: "Often several months paid upfront",
    price: "₹2,000–₹10,000/month",
  },
];

/** What the Bolo practice library holds, said plainly. Self-paced, not a class. */
export const PRACTICE_MATERIALS: string[] = [
  "Grammar and vocabulary practice with instant feedback",
  "Reading aloud, then finding the grammar in the text",
  "Speaking practice you record for your teacher",
  "Video lessons: starting to speak, grammar, fluency",
  "A weekly teacher review of your reading and speaking",
];

export const WHY_WE_WIN_FAQ: { q: string; a: string }[] = [
  {
    q: "What makes Learn With Smile different from other spoken English classes?",
    a: `${ALL_IN_ONE} Apps give practice without a live teacher; 1:1 apps and tutors give a teacher but charge per session; city classrooms put 25–40 people in a room. Learn With Smile keeps the batch at about 6 with the same teacher, and a teacher hears you speak before you pay.`,
  },
  {
    q: "Are Learn With Smile classes daily?",
    a: "No. Communication Fundamentals has 3 live classes a week; Interactive Speaking and Intermediate English Communication have 2. Between classes, the Bolo practice library is there whenever you want it, with a weekly teacher review. It is self-paced material, not a daily class.",
  },
  {
    q: "Do I pay monthly, or several months upfront? Is there a loan or EMI?",
    a: `${FAIR_BILLING} The 10 checks to run on any provider, us included, are on our Before You Pay page.`,
  },
];
