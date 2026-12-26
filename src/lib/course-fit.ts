/**
 * The course-fit check: what each course demands of the learner, who should not
 * join, and the five facts to send on WhatsApp.
 *
 * Why it exists
 * -------------
 * The site answered "what will I learn?" well and "what will this cost me in
 * time?" nowhere. The result was WhatsApp chats from people who had not
 * thought about two fixed slots a week, or who wanted a certificate, 1:1
 * lessons or fluency in 30 days. This block sits at the end of every blog post
 * and guide so the reader sees the commitment before the chat button, and the
 * first message arrives with the facts a teacher needs to place them.
 *
 * Numbers are read from COURSES (fees, durations) so they cannot drift from the
 * course pages. Research behind the time figures (Cambridge guided learning
 * hours, completion data): research_notes/market-research-serious-learners-nov-2026.md.
 *
 * Kept free of Vite-only imports: llms.ts and the prerender read it.
 */
import { ENGLISH_ONLY_CITY_PATHS } from "@/lib/city-paths";
import { LINEUP } from "@/lib/fees";

export const FIT_COURSE_SLUGS = [
  "spoken-english",
  "communication-fundamentals",
  "interactive-speaking",
  "intermediate-english",
] as const;
export type FitCourseSlug = (typeof FIT_COURSE_SLUGS)[number];

/** Who each room is for, in one line the learner can test themselves against. */
const FIT_LINE: Record<FitCourseSlug, string> = {
  "spoken-english":
    "You cannot make simple English sentences yet and want help in Hindi or Bengali.",
  "communication-fundamentals":
    "You understand simple English but stop after a sentence or two when you speak.",
  "intermediate-english": "You get by in simple sentences, with errors and fillers.",
  "interactive-speaking": "You know the English but freeze in meetings and calls.",
};

export type FitRow = {
  slug: FitCourseSlug;
  path: string;
  title: string;
  forLine: string;
  monthly: string;
  format: string;
  stay: string;
};

export function fitRow(slug: FitCourseSlug): FitRow {
  const c = LINEUP[slug];
  return {
    slug,
    path: c.path,
    title: c.name,
    forLine: FIT_LINE[slug],
    monthly: c.monthly,
    format: c.format,
    stay: c.stay,
  };
}

/** What every room asks of the learner. Same for all of them. */
export const FIT_DEMANDS = [
  "Two or three live classes a week, on a set schedule.",
  "A little practice between classes, with a weekly teacher review.",
  "Speaking up in front of about 5 others, mistakes and all.",
  "Paying monthly for the length of the course (3 to 6 months), extended if you need more time.",
];

/** Who should not message us for a course. */
export const FIT_NOT_FOR = [
  "Under 16s. Batches are for learners 16+.",
  "Anyone after an IELTS score or a certificate.",
  "Anyone who wants 1:1 lessons or a classroom.",
  "Anyone hoping for fluency in a few weeks.",
];

/** The five facts that let a teacher answer the first message with one course. */
export const FIT_SEND = [
  "Your level-test score, or one line on what you can and cannot say today",
  "The one situation you want to handle in English",
  "Your deadline, if any",
  "Your IST slot: afternoon, evening or night",
  "English only, or Hindi or Bengali explanations",
];

/**
 * The first WhatsApp message: one tap, no blanks to fill, and no claim made
 * for the learner. The fit check above it states what the course asks; a
 * learner who then writes their goal and slot in their own words is the
 * signal admissions looks for.
 */
export const FIT_WA_MESSAGE = "Hi, I'd like to know which course and batch suit me.";

/**
 * Which rooms a page is about, from its path. Course and blog pages are passed
 * in explicitly; for guides the path is a reliable signal because every guide
 * URL names its audience or situation.
 */
export function fitSlugsForPath(path: string): FitCourseSlug[] {
  const p = path.toLowerCase();
  if (ENGLISH_ONLY_CITY_PATHS.has(p.replace(/\/+$/, ""))) {
    return ["interactive-speaking", "intermediate-english"];
  }
  if (/interview|placement|bank-po|government-job/.test(p)) {
    return ["interactive-speaking", "communication-fundamentals"];
  }
  if (/freshers/.test(p)) return ["communication-fundamentals", "interactive-speaking"];
  if (/intermediate/.test(p)) return ["intermediate-english", "interactive-speaking"];
  if (
    /presentation|client-call|it-professional|software|data-analyst|hesitation|interactive|business/.test(
      p,
    )
  ) {
    return ["interactive-speaking", "intermediate-english"];
  }
  if (/workplace|working-professional/.test(p)) {
    return ["interactive-speaking", "intermediate-english"];
  }
  if (/beginner|hindi|bengali/.test(p)) {
    return ["spoken-english", "communication-fundamentals"];
  }
  if (/homemaker|bpo/.test(p)) {
    return ["communication-fundamentals", "intermediate-english"];
  }
  return [...FIT_COURSE_SLUGS];
}

/** Keep only the four rooms from a list of course paths (blog relatedCourses). */
export function fitSlugsFromCoursePaths(paths: string[]): FitCourseSlug[] {
  const slugs = paths
    .map((p) => p.replace(/^\/course-/, ""))
    .filter((s): s is FitCourseSlug => (FIT_COURSE_SLUGS as readonly string[]).includes(s));
  return slugs.length ? slugs : [...FIT_COURSE_SLUGS];
}
