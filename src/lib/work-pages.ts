import { ENGLISH_ONLY_CITY_PATHS } from "@/lib/city-paths";
import { FROM_FEE, LINEUP, type CourseSlug } from "@/lib/fees";
import { FACTS_LINE } from "@/lib/positioning";

/**
 * Pages written for people who already work, and the courses each one is
 * about, best match first (24 December 2026).
 *
 * The shared parts of a page (hero facts, mid-article strip, comparison
 * tables, footer) say "From ₹1,199/month", the fee of Basic Spoken English.
 * On these pages that is the wrong course for the reader, so the same parts
 * name the page's own course and its fee instead. Every other page keeps the
 * lowest fee. Fees come from LINEUP.
 */
const FREEZE: CourseSlug[] = ["interactive-speaking", "intermediate-english"];
const ACCURACY: CourseSlug[] = ["intermediate-english", "interactive-speaking"];
const INTERVIEW: CourseSlug[] = ["gdpi-preparation", "interactive-speaking"];

const WORK_PAGES: Record<string, CourseSlug[]> = {
  // A course page names its own fee in the shared parts, not another course's.
  "/course-communication-fundamentals": ["communication-fundamentals"],
  "/course-interactive-speaking": ["interactive-speaking"],
  "/course-intermediate-english": ["intermediate-english"],
  "/course-gdpi-preparation": ["gdpi-preparation"],
  "/course-business-english": FREEZE,
  "/workplace-english-course-online-india": FREEZE,
  "/english-for-working-professionals-india": FREEZE,
  "/english-for-software-engineers-india": FREEZE,
  "/english-for-data-analysts-india": FREEZE,
  "/english-for-client-calls-india": FREEZE,
  "/english-for-presentations-india": FREEZE,
  "/interactive-english-class-hesitation": FREEZE,
  "/intermediate-spoken-english-course-india": ACCURACY,
  // Its own answer starts with Fundamentals, for people entering voice jobs.
  "/english-for-bpo-jobs-india": ["communication-fundamentals", "interactive-speaking"],
  "/blog/english-for-office-meetings": FREEZE,
  "/blog/english-for-new-managers": FREEZE,
  "/blog/how-to-speak-to-senior-management-in-english": FREEZE,
  "/blog/appraisal-discussion-in-english": FREEZE,
  "/blog/5-speaking-habits-that-killed-my-hesitation": FREEZE,
  "/blog/english-for-bpo-customer-support": FREEZE,
  "/blog/how-to-improve-communication-skills-in-english": FREEZE,
  "/blog/public-speaking-course-or-spoken-english-course": FREEZE,
  "/blog/english-mistakes-at-work": ACCURACY,
  "/blog/5-email-phrases-that-sound-more-professional": ACCURACY,
  "/blog/bpo-to-client-facing-role-roadmap": INTERVIEW,
  "/blog/job-change-interview-english": INTERVIEW,
  // Interview and GD pages: GDPI at ₹4,999 is their course, not a monthly one.
  "/after-cat-result-gd-pi-preparation": INTERVIEW,
  "/blog/mba-personal-interview-questions-in-english": INTERVIEW,
  "/blog/hr-round-questions-and-answers-in-english": INTERVIEW,
  "/blog/how-to-speak-in-a-group-discussion": INTERVIEW,
  "/blog/recorded-video-interview-in-english": INTERVIEW,
  // Cities in the South: these two courses are the only ones offered there.
  ...Object.fromEntries([...ENGLISH_ONLY_CITY_PATHS].map((path) => [path, FREEZE])),
};

export const BUSINESS_ENGLISH_PATH = "/course-business-english";

export type PageFee = {
  /** The page is for working people and names its own courses. */
  work: boolean;
  /** The page's own course, best match first. Empty on every other page. */
  course?: { name: string; path: string; fee: string };
  /** For a price cell: "₹1,599–₹1,999/month". */
  price: string;
  /** How the batch is described: GDPI groups are 6 to 8, so not "about 6". */
  batch: string;
  /** Mid-sentence, after "learners 16+": "from ₹1,199/month". */
  from: string;
  /** One sentence naming each course with its fee. */
  sentence: string;
  /** The facts line beside the WhatsApp buttons. */
  facts: string;
};

const DEFAULT: PageFee = {
  work: false,
  price: `From ${FROM_FEE.monthly}`,
  batch: "about 6 per batch",
  from: `from ${FROM_FEE.monthly}`,
  sentence: `From ${FROM_FEE.monthly}, inclusive of taxes.`,
  facts: FACTS_LINE,
};

/** The fee wording for a page, from its path. */
export function pageFee(pathname: string): PageFee {
  const slugs = WORK_PAGES[pathname.replace(/\/+$/, "")];
  if (!slugs) return DEFAULT;
  const courses = slugs.map((s) => LINEUP[s]);
  const named = courses.map((c) => `${c.name} ${c.monthly}`);
  const fees = [...courses].sort((a, b) => a.inr - b.inr);
  const once = courses.some((c) => c.slug === "gdpi-preparation");
  return {
    work: true,
    course: { name: courses[0].name, path: courses[0].path, fee: courses[0].monthly },
    price: once || fees.length === 1 ? named.join(" · ") : `${fees[0].display}–${fees[1].monthly}`,
    batch: once ? "small batches" : "about 6 per batch",
    from: `for ${named.join(" or ")}`,
    sentence: `${named.join(", ")}, inclusive of taxes.`,
    facts: `${named.join(" · ")} · live online, inclusive of taxes.`,
  };
}
