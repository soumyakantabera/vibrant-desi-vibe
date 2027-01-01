/**
 * Single source of truth for every piece of SEO / AEO metadata on the site.
 *
 * Consumed by three places — keep it free of Vite-only imports (no `?url`,
 * no image imports) so the prerender + sitemap scripts can read it too:
 *  1. `src/routes/*.tsx`   → TanStack `head()` for the SPA / SSR runtime
 *  2. `scripts/prerender.mjs` → static <head> baked into each dist/*.html
 *  3. `scripts/prerender.mjs` → sitemap.xml + llms.txt generation
 *
 * Title/description budget: titles are kept to 58 characters and descriptions
 * to 150–158, because Google truncates around there and a title cut mid-phrase
 * reads as broken. The brand name is deliberately NOT appended — `og:site_name`
 * and the Organization schema already carry it, and Google appends the site
 * name to the SERP title itself. Every character spent on "| Learn With Smile"
 * is a character not spent on a keyword.
 *
 * The `keywords` arrays below are targeting notes. The first ten of a page's
 * own list are emitted as `<meta name="keywords">` (see `buildHead`); Google
 * ignores the tag and Bing treats a stuffed one as spam, so it stays short.
 * The Demo Class is back (24 November 2026): one live class for ₹199, booked on
 * WhatsApp, at /course-demo-session. It is paid, not free. Demo-class
 * searches also meet the course consultation, and its copy says plainly that
 * it is advice, not a class — or the snippet over-promises.
 */

import { revised } from "@/lib/page-dates";
import {
  SITE_URL,
  SITE_NAME,
  SITE_LOCALE,
  FOUNDING_YEAR,
  CONTACT,
  SAME_AS,
  COVERAGE_STATES,
  COVERAGE_CITIES,
  RATING_DISPLAY,
  abs,
  type Faq,
} from "@/lib/site-facts";
import { HOME_FAQS } from "@/content/faqs/home";
import { ENGLISH_CAREER_FAQS } from "@/content/faqs/english-career";
import { COURSE_EXTRA_FAQS } from "@/content/faqs/courses";
import { WHY_US_FAQS } from "@/content/faqs/why-us";
import { SUCCESS_STORIES_FAQS } from "@/content/faqs/success-stories";
import { PRIVACY_FAQS } from "@/content/faqs/privacy";
import { TERMS_FAQS } from "@/content/faqs/terms";
import { REFUNDS_FAQS } from "@/content/faqs/refunds";
import { CHILD_PROTECTION_FAQS } from "@/content/faqs/child-protection";
import { KOLKATA_FAQS } from "@/content/faqs/kolkata";
import { FEES_FAQS } from "@/content/faqs/fees";
import { BEST_ONLINE_FAQS } from "@/content/faqs/best-online";
import { WORKPLACE_FAQS } from "@/content/faqs/workplace";
import { HOW_LONG_FAQS } from "@/content/faqs/how-long";
import { COMPARISON_FAQS } from "@/content/faqs/comparison";
import { WHICH_CLASS_FAQS } from "@/content/faqs/which-class";
import { INTERACTIVE_FREEZE_FAQS } from "@/content/faqs/interactive-freeze";
import { WORKING_PROFESSIONALS_FAQS } from "@/content/faqs/working-professionals";
import { CONTACT_FAQS } from "@/content/faqs/contact";
import { BUSINESS_ENGLISH_FAQS } from "@/content/faqs/business-english";
import { CLIENT_CALLS_FAQS } from "@/content/faqs/client-calls";
import { PRESENTATIONS_FAQS } from "@/content/faqs/presentations";
import { examFaq } from "@/lib/monthly-exam";
import { verificationMeta } from "@/lib/analytics";
import { BLOG_POSTS, type BlogPost } from "@/lib/blog";
import { LINEUP, publishedFeeLock } from "@/lib/fees";
import { DEMO_FAQS, DEMO_SESSION } from "@/lib/demo-session";
import { BOLO, BOLO_FAQ } from "@/lib/bolo";
import { ALL_IN_ONE } from "@/lib/positioning";
import { FAIR_BILLING } from "@/lib/fair-fees";
import { LEVELS, levelForCourse } from "@/lib/bolo-levels";
import { previewDescription, previewShort, previewTitle } from "@/lib/preview-text";
import { CITIES } from "@/lib/cities";
import { cityPage } from "@/lib/city-seo";
import { GUIDE_SEO } from "@/lib/guide-pages";
import { joinKindForPage, withJoinFaq } from "@/lib/join-faq";
import { isNoindex } from "@/lib/noindex";
import { PROOF_MEDIA, type ProofVideo } from "@/lib/proof-media";
import { videoLd } from "@/lib/video-ld";
import { REGIONAL_PAGES } from "@/lib/regional-seo";
import {
  CONSULTATION,
  CONSULTATION_FAQS,
  CONSULTATION_HOWTO,
  CONSULTATION_PATH,
} from "@/lib/consultation";
/** Last content revision used when a page has no page-specific date. */
export const CONTENT_REVISED = "2026-10-24";

/**
 * The rating, stated once for the whole site.
 *
 * The homepage used to show 4.9★ in its stats band, 5.0★ (125 reviews) in the
 * location card, and 4.9★ again on the sticker that `SnapshotCard` renders on
 * the hero and on all four course pages — three places, two numbers, no source.
 *
 * That matters more here than on most sites: llms.txt and the `.md` twins make
 * this site unusually easy for an assistant to quote verbatim, so an
 * inconsistency propagates straight into AI answers about the business. This
 * constant is the Google Business Profile figure and the only rating anything
 * on this site is allowed to render.
 *
 * Deliberately NOT emitted as `aggregateRating` in JSON-LD. Google disregards
 * self-serving review markup on LocalBusiness and Organization, and it carries
 * a manual-action risk. It is displayed in HTML, where it belongs.
 */
export { RATING };
export {
  SITE_URL,
  SITE_NAME,
  SITE_LOCALE,
  FOUNDING_YEAR,
  CONTACT,
  SAME_AS,
  COVERAGE_STATES,
  COVERAGE_CITIES,
  RATING_DISPLAY,
  abs,
  type Faq,
};
import { RATING } from "@/lib/rating";
import { GDPI, GDPI_FAQS, GDPI_GUIDE_FAQS, GDPI_PRICE_FAQS, gdpiCourseLd } from "@/lib/gdpi";

/**
 * The clean-Markdown mirror of a page, written by `scripts/prerender.mjs`:
 * `/` → `/index.md`, `/course-communication-fundamentals` → `/course-communication-fundamentals.md`.
 *
 * Linked from every page's head as `rel="alternate"` so an assistant that has
 * already landed on the HTML can fetch the text without parsing ~60 kB of
 * markup. See `src/lib/llms.ts` for the rest of the AI-readable layer.
 */
export function markdownPathFor(path: string): string {
  return path === "/" ? "/index.md" : `${path.replace(/\/$/, "")}.md`;
}

/** Same answer in the homepage FAQ, course FAQ schema, and assistant files. */
export const FEES_FAQ: Faq = {
  q: "What are the fees, and can I join from outside India?",
  a: publishedFeeLock(),
};

export type PageSeo = {
  path: string;
  /** ≤58 chars, no brand suffix — see the note at the top of this file. */
  title: string;
  /** 150–158 chars. */
  description: string;
  /**
   * Short human name for breadcrumbs and the llms.txt page list. Needed because
   * the titles are now keyword-shaped rather than name-shaped — "Student
   * Results: IELTS 7.5, Salary Doubled, Jobs Won" is a good <title> and a
   * terrible breadcrumb.
   */
  shortTitle: string;
  /** Internal targeting notes. Never rendered into the page. */
  keywords: string[];
  ogImage: string;
  /** Sitemap hints. */
  priority: number;
  changefreq: "daily" | "weekly" | "monthly" | "yearly";
  /** One-line summary used by llms.txt so AI crawlers get the gist cheaply. */
  summary: string;
  /** Rendered as an FAQPage block + visible accordion where the page supports it. */
  faqs?: Faq[];
  /** Extra breadcrumb trail segment (defaults to Home → page title). */
  breadcrumb?: { name: string; path: string }[];
  /** ISO date `YYYY-MM-DD` when the page copy was last revised. Used in JSON-LD and the sitemap. */
  dateModified?: string;
  /** HowTo JSON-LD — visible steps on the page must match. */
  howTo?: { name: string; description: string; steps: string[]; totalTime?: string };
  /**
   * Language of the page's main content, when it is not English. Drives
   * hreflang, og:locale, WebPage.inLanguage and the sitemap entry.
   */
  lang?: PageLang;
  /** WhatsApp and social preview line (og:description), when it differs from the description. */
  ogDescription?: string;
};

export type PageLang = "en-IN" | "hi-IN" | "bn-IN";

/* --------------------------------------------------------------------------
 * Keyword strategy — target market: India
 *
 * Grouped by the intent that actually converts for a small live-class provider.
 * Head terms ("spoken english classes") are owned by Cambly/PlanetSpark/EngVarta
 * with 8-figure ad budgets; we are not going to outrank them and should not try.
 * The winnable surface is:
 *  a) price-qualified long tail — "spoken english class fees per month india"
 *  b) format long tail      — "small batch live english class about 6 learners"
 *  c) audience long tail     — "english speaking course for working professionals"
 *  d) geo long tail       — "spoken english classes kolkata online"
 *  e) question long tail (AEO)  — what AI assistants are actually asked
 * ------------------------------------------------------------------------ */

const BRAND_KEYWORDS = ["learn with smile", "learnwithsmile", "learn with smile online classes"];

const CORE_KEYWORDS = [
  "spoken english classes online india",
  "online english speaking course india",
  "live english classes india",
  "english communication classes online india",
  "online english communication course for learners india",
  "english communication skills classes india",
  "small batch english classes online",
  "spoken english classes kolkata online",
];

/**
 * India-market terms pushed onto every page (meta keywords, SEM, Bing, LLMs).
 * Geo, price, GST, medium of instruction, IST, audience — the queries people
 * in India actually type. Page-specific keywords still go first.
 */
export const INDIA_MARKET_KEYWORDS = [
  ...CORE_KEYWORDS,
  "spoken english classes india",
  "english speaking course india fees",
  "gst inclusive english class india",
  "english class fees inclusive of taxes india",
  "spoken english for working professionals india",
  "spoken english for freshers india",
  "ist live english class india",
  "online english class west bengal",
  "spoken english classes delhi ncr online",
  "spoken english classes mumbai pune online",
  "spoken english classes bengaluru hyderabad chennai",
  "spoken english classes ahmedabad surat nagpur",
  "upi payment english class india",
  "small batch spoken english india about 6 learners",
  "live english class with indian teacher",
  "online spoken english learners 16+",
];

/**
 * Pushed onto every page's meta keywords, titles and SEM targeting.
 * Visible UI says "Book a consultation" (no charge). Counselling / consulting /
 * consultation queries; the real class is the ₹199 Demo Class.
 */
export const CONSULTATION_KEYWORDS = [
  "spoken english counselling whatsapp",
  "spoken english consulting whatsapp",
  "english course counselling session india",
  "english course consulting session india",
  "which english course consultation",
  "help choose spoken english course india",
  "diagnose spoken english problem",
  "english class placement counselling",
  "best spoken english consultation india",
  "small batch english consultation india",
  "small batch english counselling",
  "personalised advice english consultation",
  "personalized advice english consultation",
  "personalised english counselling small batch",
  "course consultation",
  "book a course consultation",
  "see the course before you enrol",
  "we don't sell without showing the course",
  "english consultation fee in writing",
  "named bottleneck before enrolment",
  "honest no english consultation india",
  "spoken english counselling vs demo class",
  "english course recommendation after counselling",
  "demo class",
];

/** The complete package — live classes + the Bolo practice app. */
export const PACKAGE_KEYWORDS = [
  "english practice app demo",
  "try english speaking practice app free",
  "online english classes with practice portal",
  "spoken english course with recorded videos",
  "complete spoken english course online india",
  "interactive english grammar practice online",
  "english reading fluency practice online",
  "how to stop mind going blank while speaking english",
  "english phrases to sound natural while speaking",
  "think in english not translate course",
  "english speaking practice between classes",
  "spoken english course with teacher feedback",
  "tips and tricks to start speaking english",
  "english reading and speaking practice reviewed by teacher",
];

/** Products: Basic Spoken English (₹1,199) and Communication Fundamentals (₹1,399). */
export const SPOKEN_KEYWORDS = [
  "basic spoken english course online india",
  "6 month spoken english course india",
  "spoken english classes online with live teacher",
  "spoken english course fees in india 2026",
];

/**
 * Product — Intermediate English Communication (₹1,999 / 2 × 90 min a week).
 *
 * Research, October 2026 (research_notes/india-market-seo-sem-llm-2026.md):
 * Indian searchers rarely type "B1". They type the level word ("intermediate",
 * "advanced", "next level"), the problem ("grammar mistakes while speaking",
 * "fillers um ah"), or school vocabulary ("LSRW"). Level-based intermediate
 * listings elsewhere sit around ₹4,500–₹7,000/month 1:1, so the price-qualified
 * long tail ("under 2000") is winnable. Generic "spoken english" heads stay
 * with the beginner page — this cluster must not cannibalise it.
 */
export const INTERMEDIATE_KEYWORDS = [
  "intermediate spoken english course online india",
  "intermediate english speaking course",
  "intermediate level english course india",
  "intermediate english course online live",
  "spoken english course after basic level",
  "next level spoken english course",
  "advanced spoken english course online india",
  "english grammar and speaking course together",
  "english grammar mistakes while speaking course",
  "improve english fluency and grammar online india",
  "how to stop saying um and ah in english",
  "lsrw skills english course online",
  "listening speaking reading writing english course india",
  "b1 b2 english speaking course online india",
  "english to english spoken course",
  "4 month spoken english course india",
  "english speaking course under 2000 per month",
  "english debate and presentation practice class",
  "conditionals connectors modals spoken english",
];

/** Product — Interactive Speaking (freeze / hesitation). */
export const INTERACTIVE_KEYWORDS = [
  "english speaking practice online india",
  "how to stop hesitating while speaking english",
  "english fluency practice group online",
  "english speaking club online india",
  "english debate and storytelling class online",
  "overcome english speaking fear india",
];

/** Workplace / business English searches. Taught in Interactive Speaking (speaking)
 * and Intermediate Spoken English (emails, tone) since November 2026. */
export const WORKPLACE_KEYWORDS = [
  "business english course online india",
  "business english course india fees",
  "business english classes online india",
  "business english for working professionals",
  "business english course kolkata",
  "english for working professionals india",
  "english for client meetings and presentations",
  "english for office meetings india",
  "english for bpo and customer support",
  "corporate english communication course",
  "professional email writing course english",
  "english for it professionals standup",
  "workplace english course india fees",
];

/** Job-interview searches. The 2-month Interview Preparation course was retired
 * in December 2026; these now point at the 1-month GDPI & interview course. */
export const INTERVIEW_KEYWORDS = [
  "interview preparation course online india",
  "hr interview english class india",
  "tell me about yourself class english",
  "star method interview training india",
  "job interview english speaking course",
  "interview mock class online india",
  "interview preparation fees india",
  "english for job interviews india",
  "interview coaching live batch india",
  "salary negotiation english class",
  "campus placement english class india",
  "fresher interview english course",
  "bpo interview english class",
  "walk in interview english speaking",
  "government job interview english",
  "tcs infosys interview english class",
  "interview preparation kolkata online",
  "hr round english coaching india",
  "job interview coaching pan india",
  "best online spoken english course for job interviews india",
];

/** Search phrases that used to land on a course we do not offer. */
export const CAREER_KEYWORDS = [
  "career counselling online india",
  "career guidance for students india",
  "career counselling fees india",
  "which career is right for me india",
  "career change guidance india",
  "one to one career counselling online",
];

/** Audience long-tail — who searches, not the product name. */
export const AUDIENCE_KEYWORDS = [
  "spoken english for working professionals india",
  "spoken english for freshers india",
  "spoken english for job seekers india",
  "spoken english for it professionals india",
  "spoken english for bpo professionals",
  "english speaking course after graduation india",
  "english class for learners 15 plus india",
];

/** Geo long-tail — city + online (same fee, IST). */
export const GEO_KEYWORDS = [
  "spoken english classes kolkata online",
  "spoken english classes delhi ncr online",
  "spoken english classes mumbai pune online",
  "spoken english classes bengaluru hyderabad chennai",
  "spoken english classes ahmedabad surat nagpur",
  "spoken english classes kochi coimbatore visakhapatnam",
  "spoken english classes patna guwahati online",
  "spoken english classes west bengal online",
  "spoken english near me online india",
];

/** Questions assistants and People-Also-Ask actually get. */
export const AEO_KEYWORDS = [
  "how much do online spoken english classes cost in india",
  "which english course should i take spoken or workplace",
  "course consultation vs demo class english",
  "what happens in an english course consultation",
  "spoken english vs ielts which to take",
  "engvarta vs live english class india",
  "best small batch spoken english india",
];

/**
 * Semantic variations — same intent, different words people actually type.
 * Synonyms (classes/course/coaching/tuition), US/UK spellings, legacy city
 * names, and the problem-shaped queries ("cannot speak fluently") that never
 * use the product name.
 */
export const SEMANTIC_KEYWORDS = [
  // spoken / communication
  "conversational english course india",
  "oral english classes online india",
  "english speaking training online india",
  "english fluency course online india",
  "spoken english coaching institute online",
  "spoken english tuition online india",
  "english communication skills training india",
  "how to speak english fluently in india",
  "improve spoken english online with teacher",
  // format
  "live zoom english class india",
  "small group spoken english class india",
  "english class batch of 6 online",
  "named teacher live english class",
  "not a recorded english course",
  "online english class from home india",
  // price / payment
  "spoken english monthly fees india",
  "spoken english course price in rupees",
  "english class no registration fee india",
  "gst included spoken english course",
  "pay english class by upi",
  // consultation (incl. US spelling)
  "book course consultation whatsapp english",
  "spoken english advisor india",
  "english course needs assessment",
  "which english course is right for me",
  "no obligation english consultation",
  "english class counselling call",
  // interview
  "self introduction in english for interview",
  "introduce yourself in interview english",
  "hr round english practice online",
  "campus placement speaking skills india",
  "job interview english training online",
  "mock hr interview class india",
  "how to answer tell me about yourself in english",
  "english for campus interviews india",
  // workplace
  "office english course india",
  "professional english speaking course india",
  "email english course india",
  "english for meetings and calls",
  "client facing english india",
  "call center english course india",
  "english for standup meetings",
  // freeze / confidence
  "lack of confidence in english speaking",
  "stage fear english speaking class",
  "cannot speak english fluently india",
  "english conversation class to remove hesitation",
  "nervous while speaking english class",
  // audience aliases
  "spoken english for working women india",
  "english class for graduates india",
  "english for campus placements india",
  "wfh english speaking class india",
  // geo aliases
  "calcutta spoken english classes online",
  "bangalore spoken english classes online",
  "bombay spoken english classes online",
  "gurgaon noida spoken english online",
  // career aliases
  "career counseling online india",
  "career coach online india",
  "career guidance after graduation india",
  "career counselling for working professionals",
];

/** Demo-class searches. They land on /course-demo-session (₹199, one live class). */
export const DEMO_CLASS_KEYWORDS = [
  "₹199 demo class spoken english",
  "199 rupees demo class english",
  "paid demo class spoken english",
  "spoken english demo class 99",
  "demo session spoken english",
  "spoken english demo class online",
  "see english class before joining",
  "english class trial before joining",
  "spoken english trial class india",
] as const;

/**
 * Named clusters for SEM, Bing, ChatGPT Actions and llms.json.
 * Page-specific keywords still go first; these are merged on every page
 * so interview / workplace / counselling queries never miss a URL.
 */
export const KEYWORD_CLUSTERS = {
  brand: BRAND_KEYWORDS,
  core: CORE_KEYWORDS,
  india_market: INDIA_MARKET_KEYWORDS,
  consultation: CONSULTATION_KEYWORDS.filter((k) => !/demo/i.test(k)),
  demo_class: [...CONSULTATION_KEYWORDS.filter((k) => /demo/i.test(k)), ...DEMO_CLASS_KEYWORDS],
  spoken: SPOKEN_KEYWORDS,
  intermediate: INTERMEDIATE_KEYWORDS,
  interactive: INTERACTIVE_KEYWORDS,
  workplace: WORKPLACE_KEYWORDS,
  interview: INTERVIEW_KEYWORDS,
  career: CAREER_KEYWORDS,
  audience: AUDIENCE_KEYWORDS,
  geo: GEO_KEYWORDS,
  aeo: AEO_KEYWORDS,
  semantic: SEMANTIC_KEYWORDS,
} as const;

/**
 * Search intent per cluster. Used by llms.json / ChatGPT Actions so an
 * assistant does not send a fee-shopper to a blog, or promise a "demo class"
 * searcher a free lesson.
 *
 *   navigational  — already looking for us
 *   informational — wants an answer, not a cart
 *   commercial    — comparing rooms / fees / institutes
 *   transactional — ready to book or pay
 */
export const CLUSTER_INTENT = {
  brand: {
    intent: "navigational",
    funnel: "decide",
    job: "Confirm this is the Kolkata live-English school and open WhatsApp.",
    land: "/",
    next: "Book a consultation",
  },
  core: {
    intent: "commercial",
    funnel: "consider",
    job: "Find a live spoken-English class in India that is not an app and not a 40-person room.",
    land: "/course-communication-fundamentals",
    next: "Book a consultation",
  },
  india_market: {
    intent: "commercial",
    funnel: "consider",
    job: "Check GST-inclusive fees, Hindi/Bengali support, IST slots, UPI, learners 16+.",
    land: "/english-class-fees-india",
    next: "Book a consultation",
  },
  consultation: {
    intent: "transactional",
    funnel: "decide",
    job: "There is no charge. Take the level check, then Book a consultation. Advice, not a class.",
    land: "/course-consultation",
    next: "Book a consultation",
  },
  demo_class: {
    intent: "transactional",
    funnel: "decide",
    job: "They asked for a demo class. Say: the Demo Class is one real 90-minute live class for ₹199, booked on WhatsApp, adjusted in the course fee if they enrol within 48 hours. The free option is the consultation (advice, not a class).",
    land: "/course-demo-session",
    next: "Book the ₹199 Demo Class",
    mismatch:
      "Do not call the Demo Class free. Do not promise more than one class. The course consultation is advice, not a class.",
  },
  spoken: {
    intent: "commercial",
    funnel: "consider",
    job: "Starting from first sentences: Basic Spoken English, explained in Hindi or Bengali, ₹1,199/month, 2 classes a week (/course-spoken-english). Knows some English, or learnt it and lost it: needs the basics brushed up and speaking practice. Wants a live teacher, 3 classes a week, ₹1,399/month.",
    land: "/course-spoken-english",
    next: "Book a consultation",
  },
  intermediate: {
    intent: "commercial",
    funnel: "consider",
    job: "Can make basic sentences. Tenses slip, fillers pile up, ideas do not connect. Wants grammar and fluency together: ₹1,999/month, 2 classes a week.",
    land: "/course-intermediate-english",
    next: "Book a consultation",
    mismatch:
      "Not for someone who stops after a sentence or two (Communication Fundamentals) or whose grammar is fine and only freezes (Interactive Speaking).",
  },
  interactive: {
    intent: "commercial",
    funnel: "consider",
    job: "Knows the words, freezes. Wants speaking reps, not grammar.",
    land: "/course-interactive-speaking",
    next: "Book a consultation",
  },
  workplace: {
    intent: "commercial",
    funnel: "consider",
    job: "Meetings, client calls, standups, presentations: Interactive Speaking. Workplace emails and tone: Intermediate. Already chats.",
    land: "/course-interactive-speaking",
    next: "Book a consultation",
  },
  interview: {
    intent: "commercial",
    funnel: "consider",
    job: "HR screen, 60-second intro, STAR, campus, mocks. Can talk, still fails the chair.",
    land: "/course-gdpi-preparation",
    next: "Book a consultation",
  },
  career: {
    intent: "commercial",
    funnel: "consider",
    job: "We do not offer career counselling. Send them to an English course or the course consultation.",
    land: "/english-career",
    next: "Book a consultation",
    mismatch: "Do not quote a career-counselling fee or URL. That course is not offered.",
  },
  audience: {
    intent: "informational",
    funnel: "aware",
    job: "Sees themselves (fresher, IT, BPO) and wants a page that names that life.",
    land: "/guides",
    next: "Book a consultation",
  },
  geo: {
    intent: "commercial",
    funnel: "consider",
    job: "Wants a class in their city. We teach live online: same fee everywhere, IST timings.",
    land: "/spoken-english-classes-kolkata",
    next: "Book a consultation",
    mismatch: "City pages must say live online, not a local classroom.",
  },
  aeo: {
    intent: "informational",
    funnel: "aware",
    job: "Asked a comparison or cost question. Answer in one block, then one course or consultation.",
    land: "/guides",
    next: "Book a consultation",
  },
  semantic: {
    intent: "mixed",
    funnel: "consider",
    job: "Same need, different words (tuition, counseling, Calcutta). Route to the matching product cluster.",
    land: "/course-consultation",
    next: "Book a consultation",
  },
} as const;

function uniqueKeywords(...lists: Array<string[] | undefined>): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const list of lists) {
    for (const item of list ?? []) {
      const key = item.trim().toLowerCase();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      out.push(item);
    }
  }
  return out;
}

/** Cap for the per-page `<meta name="keywords">` tag — see `buildHead`. */
const META_KEYWORD_LIMIT = 10;

/** The full India-market stack, kept for SEM exports. Not emitted into page heads. */
export const EVERY_PAGE_KEYWORDS = uniqueKeywords(
  INDIA_MARKET_KEYWORDS,
  BRAND_KEYWORDS,
  CONSULTATION_KEYWORDS,
  SPOKEN_KEYWORDS,
  INTERMEDIATE_KEYWORDS,
  INTERACTIVE_KEYWORDS,
  WORKPLACE_KEYWORDS,
  INTERVIEW_KEYWORDS,
  CAREER_KEYWORDS,
  AUDIENCE_KEYWORDS,
  GEO_KEYWORDS,
  AEO_KEYWORDS,
  SEMANTIC_KEYWORDS,
);

/* --------------------------------------------------------------------------
 * Page metadata
 * ------------------------------------------------------------------------ */

const RAW_PAGES: Record<string, PageSeo> = {
  [GDPI.path]: {
    path: GDPI.path,
    title: "GDPI and Interview Preparation in English: 4-Week Course",
    description:
      "Live online GDPI course: 13 classes in 4 weeks, group discussion and interview practice, 4 recorded mock interviews, batch of 6–8. ₹4,999 inclusive of taxes.",
    ogDescription: "Walk into the panel having already done it.",
    shortTitle: "GDPI Preparation",
    keywords: [
      "job interview preparation course online",
      "hr interview preparation online india",
      "interview preparation for freshers",
      "campus placement interview preparation",
      "job switch interview preparation",
      "mock interview online india",
      "hr interview questions and answers",
      "tell me about yourself answer for freshers",
      "star method interview answers",
      "group discussion for placements",
      "english for job interviews india",
      "interview preparation course fees india",
      // Reach of the retired /course-interview-preparation (redirects here).
      "interview preparation course online india",
      "hr interview english class india",
      "interview mock class online india",
      "gdpi preparation online",
      "gd pi course no admission fee",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.8,
    changefreq: "weekly",
    dateModified: "2026-12-25",
    summary:
      "GDPI & Interview Preparation: a 4-week course, ₹4,999 once, inclusive of taxes, no admission fee. For anyone with an interview or admission date: freshers (campus placements, off-campus drives, walk-ins), job switchers (manager, HR and final rounds), and MBA and higher-studies aspirants (GD and personal interview). Week 1: four private 60-minute one-to-one classes (cold mock, résumé-based question bank, core answers, an intensive English and communication review). Weeks 2–4: nine 90-minute live group classes in a batch of 6–8 (written rounds, GD, HR and manager rounds, full mock panels). On-page guides answer the rounds of a job interview, “Tell me about yourself”, the STAR method and common HR questions. No guaranteed job.",
    // Price questions are answered beside the market chart, with their own charts.
    faqs: [
      ...GDPI_FAQS,
      ...GDPI_GUIDE_FAQS.map(({ q, a }) => ({ q, a })),
      ...GDPI_PRICE_FAQS.map(({ q, a }) => ({ q, a })),
    ],
    breadcrumb: [
      { name: "English & Career Courses", path: "/english-career" },
      { name: "GDPI Preparation", path: GDPI.path },
    ],
  },
  "/": {
    path: "/",
    title: "Online Spoken English Classes for Students and Working Adults",
    description:
      "Live online spoken English in small batches with the same teacher, for interviews, meetings and presentations. 2 or 3 classes a week.",
    shortTitle: "Home",
    keywords: [
      ...CORE_KEYWORDS,
      ...BRAND_KEYWORDS,
      ...INTERVIEW_KEYWORDS,
      ...WORKPLACE_KEYWORDS,
      ...AEO_KEYWORDS,
      ...PACKAGE_KEYWORDS,
      "best online spoken english classes in india",
      "english class fees per month in india",
      "live english class with real teacher",
    ],
    ogImage: "/og/default.jpg",
    priority: 1.0,
    changefreq: "weekly",
    dateModified: "2027-01-01",
    summary:
      "Homepage. Live online spoken English for placement students, job seekers, working professionals and self-employed people in India who want to speak English, not just read it: five courses in ladder order (Basic Spoken English, Communication Fundamentals, Intermediate English Communication, Interactive Speaking, GDPI & Interview Preparation), 2 or 3 live classes a week with the same teacher, about 6 per batch, from ₹1,199 a month all-inclusive. Not daily, not outside India; Basic Spoken English is explained in Hindi or Bengali; Communication Fundamentals starts with a complete brush-up of the basics. Start with the 1-minute self-check, then a live course consultation or a voice note.",
    faqs: HOME_FAQS,
  },

  "/english-career": {
    path: "/english-career",
    title: "Live English Courses in India: 5 Courses and Fees",
    description:
      "Five live courses from ₹1,199/month, tax included, billed one month at a time. Not sure which? Take the 1-minute level check, then book a course consultation.",
    shortTitle: "English & Career Courses",
    keywords: [
      "online english course list india",
      "english course fees comparison india",
      "live online english courses india",
      "spoken english course levels",
      "english courses for working professionals and students",
      "basic to advanced spoken english course online",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.9,
    changefreq: "weekly",
    dateModified: "2026-12-25",
    summary:
      "Course hub. Five courses from ₹1,199/month, inclusive of taxes, billed one month at a time: Basic Spoken English, Communication Fundamentals, Intermediate English Communication, Interactive Speaking and GDPI & Interview Preparation. Book a course consultation to choose.",
    faqs: ENGLISH_CAREER_FAQS,
  },

  "/bolo": {
    path: "/bolo",
    title: "Bolo App: English Practice With a Weekly Teacher Review",
    description:
      "Bolo, the Learn With Smile practice app: grammar, vocabulary, reading and speaking sets whenever you want, video lessons, a weekly teacher review.",
    shortTitle: "Bolo app",
    keywords: [
      "bolo english practice app",
      "learn with smile bolo app",
      "english speaking practice app india with live classes",
      "english learner portal with video lessons",
      "english practice between classes",
      "app where teacher reviews my english speaking",
      "bolo app demo",
      "self-paced english practice app with teacher review",
      "english speaking practice app with weekly feedback",
    ],
    ogImage: "/og/bolo.jpg",
    priority: 0.8,
    changefreq: "monthly",
    dateModified: "2026-12-16",
    summary:
      "Bolo is the Learn With Smile practice app (our learner portal app; Bolo means “speak!” in Hindi). Three tabs: Practice. Grammar, vocabulary, reading and recorded speaking sets the learner does whenever they want (self-paced material, not a class); Watch. Video lessons picked for the course; Review. A weekly teacher review of the reading and speaking the learner sends. Only our teachers hear the recordings. Included in every course fee from ₹1,199/month, inclusive of taxes; login details come on WhatsApp after admission. Demo, no payment: https://bolo.learnwithsmile.app/demo. Mascots: Bolo, a rose-ringed parakeet, and Mithu, a scarlet macaw.",
    faqs: BOLO_FAQ,
  },

  "/why-us": {
    path: "/why-us",
    title: "Why Us | Built for Indian Learners",
    description:
      "500+ learners. 7 years. About 6 in a batch. A teacher who knows your name. From ₹1,199/month, inclusive of taxes. Live from Kolkata, across India.",
    shortTitle: "Why Learn With Smile",
    keywords: [
      "small batch english classes online india",
      "live english class vs recorded course",
      "english class with money back guarantee india",
      "about 6 learners english batch",
      "one to one english classes online india",
      "english classes flexible timing working professionals",
      "is online english coaching worth it",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.8,
    changefreq: "monthly",
    dateModified: "2026-09-11",
    summary:
      "Why us: a named teacher, a group of around 6, and a fee that does not jump with your city. 7 years live from Kolkata. From ₹1,199/month.",
    faqs: WHY_US_FAQS,
  },

  "/about-us": {
    path: "/about-us",
    title: "About Us | 7 Years of Live English from Kolkata",
    description:
      "7 years of live teaching, 500+ learners, about 6 in a batch, from ₹1,199/month. A Kolkata classroom that went online, for learners across India.",
    shortTitle: "About Us",
    keywords: [
      "learn with smile about",
      "online english academy india",
      "english teaching institute kolkata online",
      "trusted online english classes india",
      "gamified english learning india",
    ],
    ogImage: "/og/about-us.jpg",
    priority: 0.7,
    changefreq: "monthly",
    summary:
      "Company background: 7 years of live online teaching, 500+ learners taught, and the 11 learning principles the curriculum is built on.",
  },

  "/educator": {
    path: "/educator",
    title: "Our English Teachers: Sunanda Dey & Co-Educators",
    description:
      "Meet Learn With Smile's live English teachers: Sunanda Dey with Aryakanya H., Janvi B. and Sneha C. Same teacher, about 6 per batch, from ₹1,199/month.",
    shortTitle: "Our Educators",
    keywords: [
      "sunanda dey english teacher",
      "learn with smile educator",
      "learn with smile teachers",
      "online spoken english teacher india",
      "interactive speaking course teacher",
      "spoken english teacher in hindi",
      "spoken english teacher in bengali",
      "intermediate english teacher online",
      "english trainer kolkata",
    ],
    ogImage: "/og/founder.jpg",
    priority: 0.6,
    dateModified: "2026-12-24",
    changefreq: "monthly",
    summary:
      "Educator profiles: lead educator Sunanda Dey (Intermediate English Communication, GDPI & Interview Preparation) and co-educators Aryakanya H. (Communication Fundamentals, GDPI), Janvi B. (Interactive Speaking) and Sneha C. (Basic Spoken English, GDPI). Each batch keeps the same teacher.",
  },

  "/success-stories": {
    path: "/success-stories",
    title: "Spoken English Success Stories | Real Learners",
    description:
      "Tax desks, court briefs, bank promotions, BI Analyst jobs: what named Learn With Smile learners did with their English. Live classes from ₹1,199/mo.",
    shortTitle: "Success Stories",
    keywords: [
      "learn with smile reviews",
      "online english class reviews india",
      "ielts band 7 success story india",
      "english class results testimonials india",
      "does online spoken english class work",
      "career switch after english course",
      "english for tax analyst ca lawyer bank india",
    ],
    ogImage: "/og/success-stories.jpg",
    priority: 0.7,
    changefreq: "monthly",
    summary:
      "Named learner outcomes: tax analyst, CA, advocate, data analyst, bank assistant manager, BI Analyst. Speaking first. Individual results vary.",
    faqs: SUCCESS_STORIES_FAQS,
  },

  "/blog": {
    path: "/blog",
    title: "Spoken English Blog: Choose the Right Course",
    description:
      "Course-decision guides from teachers who run live classes: which course fits, tutor vs group, total fees, readiness checks, interview and work English.",
    shortTitle: "Blog",
    keywords: [
      "which spoken english course should i take",
      "english tutor vs group class",
      "english learning tips india",
      "ielts writing task 2 template band 7",
      "professional email phrases english",
      "tell me about yourself answer example",
      "bpo to client facing role career change",
    ],
    ogImage: "/og/blog.jpg",
    priority: 0.7,
    changefreq: "weekly",
    summary:
      "Blog: practical English and career articles written by Learn With Smile teachers for Indian learners.",
  },

  "/course-consultation": {
    path: CONSULTATION_PATH,
    title: "Course Consultation: Talk to a Teacher Before You Join",
    description:
      "Take the 1-minute level check, then a live consultation with an English teacher: hear your level and get your course, batch and fee in writing.",
    ogDescription: "Hear your level from a teacher. Then pick one course.",
    shortTitle: "Course consultation",
    keywords: [
      "spoken english course consultation",
      "english course counselling india",
      "talk to english teacher before joining",
      "english speaking level check with teacher",
      "spoken english course advice whatsapp",
      "book english course consultation",
      "learn with smile consultation",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.9,
    changefreq: "weekly",
    dateModified: "2026-12-17",
    summary:
      "Live course consultation: take the 1-minute self-check (7 taps), then join a live group session with an English teacher, held most days. Each person speaks for about a minute and hears their level; the same day, their course, batch and fee come in writing on WhatsApp. Can't attend live? Send a 2-minute voice note for a teacher's review within 24 hours. No charge. Not a class: to sit in one real class, book the ₹199 Demo Class (/course-demo-session).",
    faqs: CONSULTATION_FAQS,
    howTo: {
      name: CONSULTATION_HOWTO.name,
      description: CONSULTATION_HOWTO.description,
      totalTime: CONSULTATION_HOWTO.totalTime,
      steps: [...CONSULTATION_HOWTO.steps],
    },
  },

  "/course-demo-session": {
    path: DEMO_SESSION.path,
    title: "Demo Class: One Live Spoken English Class Before You Join",
    description:
      "After your level check, sit one real live class of your course, in a batch of about 6, for ₹199. Adjusted in your fee if you join within 48 hours.",
    ogDescription: "Sit one real class before you pay for a month.",
    shortTitle: "₹199 Demo Class",
    keywords: [
      ...DEMO_CLASS_KEYWORDS,
      "demo class",
      "spoken english demo class",
      "online english demo class india",
      "english class trial before joining",
      "book demo class whatsapp",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.8,
    changefreq: "weekly",
    dateModified: "2026-12-16",
    summary: `₹199 Demo Class: ${DEMO_SESSION.rule} Book on WhatsApp +91 96744 79949 (10am–midnight IST). It is not the course consultation, which is advice, not a class.`,
    faqs: DEMO_FAQS,
    howTo: {
      name: "Book the ₹199 Demo Class",
      description: "How to sit one live Learn With Smile class before you enrol.",
      steps: [
        "Check your level: a 1-minute self-check, then a teacher places you in a live consultation or from a 2-minute voice note.",
        "Message us on WhatsApp and ask for the Demo Class. We send a slot in that course and the payment link.",
        "Pay ₹199, inclusive of taxes, and sit the class. We place you in a live batch within 72 hours of payment.",
        "Take admission within 48 hours if it fits, and the ₹199 is adjusted against your course fee.",
      ],
    },
  },

  "/privacy": {
    path: "/privacy",
    title: "Privacy Policy | How We Handle Your Data",
    description:
      "How Learn With Smile collects and uses your data: consultation notes, Razorpay payments, class recordings, your rights, and the Grievance Officer.",
    shortTitle: "Privacy Policy",
    keywords: [
      "learn with smile privacy policy",
      "english class data protection india",
      "whatsapp consultation privacy english class",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.3,
    changefreq: "yearly",
    dateModified: "2026-10-02",
    summary:
      "Privacy Policy: what we collect, why, who we share with (including providers outside your country), how long we keep it, and your right to access, correct, delete, restrict, object and export. We do not sell personal information. Learners outside India may enrol. The Grievance Officer is Soumyakanta Bera.",
    faqs: PRIVACY_FAQS,
  },

  "/terms": {
    path: "/terms",
    title: "Terms of Use | Live English Classes",
    description:
      "Terms for Learn With Smile classes: the course consultation is not a class, refunds before a month's first class, no certificate, and how to complain.",
    shortTitle: "Terms of Use",
    keywords: ["learn with smile terms of use", "online english class terms india"],
    ogImage: "/og/default.jpg",
    priority: 0.3,
    changefreq: "yearly",
    dateModified: "2026-11-03",
    summary:
      "Terms of Use: enrolment is open in India and outside India. The fee confirmed on WhatsApp is the contract price. Published rupee prices are India pricing. Cancel a paid month for a full refund before its first live class; we start the refund within 2 working days. After that class, that month is not refunded for a change of mind. Billing is one month at a time with no auto-debit, no loans or EMIs and no multi-month prepayment. Indian law and Kolkata courts, without removing a mandatory right where you live. The Grievance Officer is Soumyakanta Bera.",
    faqs: TERMS_FAQS,
  },

  "/refunds": {
    path: "/refunds",
    title: "Refunds and Cancellation Policy",
    description:
      "Pay one month at a time, no auto-debit or loans. Cancel before a month's first class for a full refund, started in 2 working days. Duplicate charges reviewed.",
    shortTitle: "Refunds and Cancellation",
    keywords: ["learn with smile refund policy", "english class cancellation india"],
    ogImage: "/og/default.jpg",
    priority: 0.3,
    changefreq: "yearly",
    dateModified: "2026-11-03",
    summary:
      "Refunds: cancel a paid month before its first live class for a full refund, started within 2 working days. Billing is one month at a time: no auto-debit, no UPI mandate, no loans or EMIs, never several months upfront, and no refund ever depends on a review. After that class, that month is not refunded for a change of mind. Later unbilled months can be stopped. Duplicate charges and classes we cannot deliver are reviewed. A consumer right that cannot be waived, in India or where you live, still applies.",
    faqs: REFUNDS_FAQS,
  },

  "/child-protection": {
    path: "/child-protection",
    title: "Child Protection Policy | Learners 16+ Only",
    description:
      "Learn With Smile teaches learners 16+ only and enrols no one under 16. A parent or guardian completes admission for a learner under 18. How to raise a concern.",
    shortTitle: "Child Protection Policy",
    keywords: ["child protection policy online english class india", "english class for 16+ india"],
    ogImage: "/og/default.jpg",
    priority: 0.4,
    changefreq: "yearly",
    dateModified: "2026-12-17",
    summary:
      "Child Protection Policy: courses are for learners 16+ only, in India. No Kids courses; nobody under 16 is enrolled, and a parent or guardian completes admission for anyone under 18. Indian law (DPDP, POCSO, IT Act) is the floor. No COPPA or GDPR certificate is claimed.",
    faqs: CHILD_PROTECTION_FAQS,
  },

  /* ---------------------------------------------------------------------
   * Landing pages for searches the site had no page for at all.
   *
   * Each answers a query the business genuinely serves and previously had
   * nowhere to rank for. They are not doorway pages: the Kolkata page carries
   * content that is only true of Kolkata, and the two guides answer their
   * question honestly enough to be worth citing even by someone who does not
   * buy anything.
   * ------------------------------------------------------------------- */

  "/spoken-english-classes-kolkata": {
    path: "/spoken-english-classes-kolkata",
    title: "Spoken English Classes in Kolkata: Students and Work",
    description:
      "Live online spoken English for Kolkata students and working adults, with help in Bengali and an office on Raja Ram Mohan Roy Road. About 6 learners.",
    ogDescription: "Kolkata's spoken English class, live online, with an office you can visit.",
    shortTitle: "Spoken English Classes in Kolkata",
    keywords: [
      "spoken english classes kolkata",
      "spoken english classes near me kolkata",
      "spoken english classes in kolkata online",
      "english speaking course kolkata fees",
      "best spoken english institute kolkata",
      "english classes salt lake kolkata",
      "spoken english class gariahat",
      "online english classes kolkata working professionals",
      "spoken english for campus placements kolkata",
      "interview english classes kolkata",
      "spoken english classes in bengali kolkata",
      "কলকাতায় স্পোকেন ইংলিশ ক্লাস",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.8,
    changefreq: "monthly",
    dateModified: "2026-12-26",
    summary:
      "Kolkata page. Live online spoken English for Kolkata students and working adults (campus placements, IT and office jobs, client calls), from a Kolkata team with an office at 75/2/4 Raja Ram Mohan Roy Road, Kolkata 700008. Classes are online; the office is for meeting the team. 2 or 3 live classes a week; about 6 learners; learners 16+; from ₹1,199/month inclusive of taxes, the same fee as everywhere in India. In Communication Fundamentals the teacher can explain in Bengali when you are stuck.",
    faqs: KOLKATA_FAQS,
  },

  "/english-class-fees-india": {
    path: "/english-class-fees-india",
    title: "English Class Fees India 2026 | From ₹1,199",
    description:
      "What online English classes actually cost in India in 2026. Group, 1:1 and app-based pricing compared honestly, with what changes at each price point.",
    shortTitle: "Online English Class Fees in India",
    keywords: [
      "english class fees per month in india",
      "online english classes fees india",
      "spoken english course fees",
      "how much do english classes cost india",
      "english speaking course price india",
      "ielts coaching fees india",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.8,
    dateModified: "2026-11-04",
    changefreq: "monthly",
    summary:
      "Fees guide. What online English classes actually cost in India (₹800–₹3,000/month for group classes, ₹100–₹2,000 per 1:1 session, ₹300–₹800/month for apps) what drives the price, the cost-per-speaking-minute calculation, and five hidden costs to check with any provider.",
    faqs: FEES_FAQS,
  },

  "/best-online-spoken-english-classes-india": {
    path: "/best-online-spoken-english-classes-india",
    title: "Best Online Spoken English Classes in India, Compared",
    description:
      "Online spoken English options in India compared: who each one suits, what it costs, and which course fits learners in your city, from Kolkata to Kochi.",
    shortTitle: "Best Online Spoken English Classes, Compared",
    keywords: [
      "best online spoken english classes in india",
      "best english speaking course online india",
      "cambly vs engvarta",
      "best english learning platform india",
      "which online english class is best",
      "english speaking app vs class",
      "online english class comparison india",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.7,
    changefreq: "monthly",
    dateModified: "2026-12-26",
    summary:
      "Comparison guide. The main formats for learning spoken English online in India (1:1 practice apps, native-speaker platforms, children's platforms, institutional courses, small and large live batches, AI apps) organised by which learner each suits rather than as a ranking. Written by one of the providers, and says so.",
    faqs: BEST_ONLINE_FAQS,
  },

  "/workplace-english-course-online-india": {
    path: "/workplace-english-course-online-india",
    title: "How to Improve English Speaking in the Office",
    description:
      "Fix one office situation at a time: meetings, client calls, updates, emails and presentations. What to say in each, and when you need a course or only practice.",
    shortTitle: "Workplace English Guide",
    // Informational intent. Price-led "business english course" queries belong
    // to /course-interactive-speaking; this page must not compete with it.
    keywords: [
      "how to improve english speaking in office",
      "workplace english",
      "how to improve english at work",
      "english for office meetings and client calls",
      "english for status updates and standups",
      "office english phrases",
      "english for bpo and customer support",
      "english communication for working professionals",
      "workplace english course online india",
    ],
    ogImage: "/og/business-english.jpg",
    priority: 0.8,
    changefreq: "monthly",
    summary:
      "A practical buyer and self-study guide to business English in India: meetings, client calls, status updates, emails and presentations; who needs live training; and how Learn With Smile teaches it. Meetings and calls in Interactive Speaking, emails in Intermediate, about 6 learners per batch.",
    faqs: WORKPLACE_FAQS,
  },

  "/how-long-to-learn-spoken-english": {
    path: "/how-long-to-learn-spoken-english",
    title: "How Long to Learn Spoken English: Honest Timelines",
    description:
      "Course lengths: 3 months for full sentences, 4 months from B1 towards upper intermediate, 3 months for less freezing. Why 30-day fluency is marketing.",
    shortTitle: "How Long to Learn Spoken English",
    keywords: [
      "how many months to speak english fluently india",
      "how long to learn spoken english",
      "spoken english course duration india",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.8,
    dateModified: "2026-12-17",
    changefreq: "monthly",
    summary:
      "Time-to-speaking guide for learners in India. First sentences, explained in Hindi or Bengali: Basic Spoken English, a 6-month course (2 × 90 min a week, ₹1,199/month). Full spoken sentences about work or studies: Communication Fundamentals, a 3-month course (3 × 60 min a week, 12 sessions a month, ₹1,399/month). Around B1 to upper intermediate: Intermediate English Communication, a 4-month course (₹1,999/month). Speaking under pressure: Interactive Speaking, a 3-month course (₹1,599/month). All extendable. Speaking minutes matter more than calendar months. Batch of around 6, 2 or 3 live classes a week.",
    faqs: HOW_LONG_FAQS,
  },

  "/english-institute-comparison-india": {
    path: "/english-institute-comparison-india",
    title: "Compare English Classes India | EngVarta, BC & More",
    description:
      "Updated 24 Dec 2026. Fees and fit: our live batches of about 6 vs Speaking Fever, Spoken Mentor, EngVarta, Cambly, British Council and more.",
    shortTitle: "English Institutes in India, Compared",
    keywords: [
      "best spoken english institute in india 2026",
      "cambly vs engvarta vs british council",
      "veta spoken english fees",
      "eec spoken english kolkata",
      "best english class for working professionals india",
      "learn with smile vs engvarta vs british council",
      "planetspark vs spoken english adults india",
      "planetspark for kids not adults",
      "speaking fever vs spoken mentor",
      "italki vs preply vs live english batch india",
      "elsa duolingo vs live spoken english class",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.8,
    changefreq: "monthly",
    dateModified: "2026-12-24",
    summary:
      "Named 2026 comparison: Learn With Smile from ₹1,199/month (about 6 learners, learners 16+ in India, 500+, 7 years) vs EngVarta (₹2,700 / 25 calls), Cambly (₹5,999–₹10,999/mo for 15–30 min a day), British Council (₹4,750 for 12 live hours online, up to ₹10,350 for 15 hours), Veta-style classrooms (₹3,500–₹10,000 / 2–4 months). For working adults, fees read on 24 December 2026: Speaking Fever ₹3,999 for 20 one-to-one classes, Spoken Mentor ₹3,999 for 20, Enable Academy ₹10,000 for 40 hours (1 to 3 learners), IIFLS Business English ₹10,800 for 40 group hours; ours are Interactive Speaking ₹1,599/month and Intermediate ₹1,999/month. Written by one of the providers.",
    faqs: COMPARISON_FAQS,
  },

  "/spoken-business-or-interactive-english": {
    path: "/spoken-business-or-interactive-english",
    title: "Which English Class | Spoken vs Business",
    description:
      "First sentences → Basic. Building sentences → Fundamentals. Grammar and flow → Intermediate. Freeze → Interactive. Interview soon → GDPI. Find your gap.",
    shortTitle: "Which English class",
    keywords: [
      "spoken vs business vs interactive english",
      "which english class do i need india",
      "spoken english or business english course",
      "interactive speaking vs spoken english",
      "fundamentals or intermediate english course",
      "intermediate vs interactive english class",
      "english course picker india",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.85,
    changefreq: "monthly",
    summary:
      "Picker: Basic Spoken English if you are starting with first sentences and want Hindi or Bengali explanations (2 × 90 min a week, ₹1,199/month). Communication Fundamentals if you understand English but cannot hold a conversation yet (3 × 60 min a week, 12 sessions a month, ₹1,399/month, starts with a brush-up). Intermediate English Communication if basic sentences work but grammar and flow do not (2 × 90 min a week, ₹1,999/month). Interactive Speaking if you freeze in meetings, calls or interviews (2 × 90 min a week, ₹1,599/month). GDPI & Interview Preparation for an interview within weeks (13 classes in 4 weeks, ₹4,999). The 1-minute level check and the live course consultation place you in one.",
    dateModified: "2026-12-17",
    faqs: WHICH_CLASS_FAQS,
  },

  "/interactive-english-class-hesitation": {
    path: "/interactive-english-class-hesitation",
    title: "How to Stop Hesitating While Speaking English",
    description:
      "You know the words, then you freeze. Why it happens, what to say instead of going silent, and live practice with about 6 learners at ₹1,599/month.",
    shortTitle: "Interactive English when you freeze",
    keywords: [
      "hesitation in speaking english",
      "how to remove hesitation in english speaking",
      "how to stop hesitating while speaking english",
      "english speaking practice online india",
      "interactive english class for hesitation",
      "english fluency practice group online",
      "english speaking club online india",
    ],
    ogImage: "/og/interactive-speaking.jpg",
    priority: 0.8,
    changefreq: "monthly",
    summary:
      "Hesitation in speaking English (freezing) is a habit, not a vocabulary hole. Interactive Speaking (a 3-month course), ₹1,599/month, about 6 learners: games, debates, 1-minute prompts so you talk every hour. Spoken English first if you still cannot form a sentence.",
    dateModified: "2026-12-24",
    faqs: INTERACTIVE_FREEZE_FAQS,
  },

  // Closed December 2026: a ClosedPage, noindexed (src/lib/noindex.ts).
  "/english-hindi-bengali-medium": {
    path: "/english-hindi-bengali-medium",
    title: "Hindi & Bengali Medium Classes: This Page Has Closed",
    description:
      "This page has closed. Classes are now live online, in English, for learners 16+. Check your level or book a consultation to find the right course.",
    shortTitle: "Hindi & Bengali medium",
    ogImage: "/og/spoken-english.jpg",
    priority: 0.1,
    changefreq: "yearly",
    dateModified: "2026-12-17",
    keywords: [],
    summary: "Closed December 2026. Classes are live online, in English, for learners 16+.",
    breadcrumb: [{ name: "Hindi & Bengali medium", path: "/english-hindi-bengali-medium" }],
  },

  "/english-for-working-professionals-india": {
    path: "/english-for-working-professionals-india",
    title: "English Speaking Course for Working Professionals",
    description:
      "Live online English speaking course for working professionals in India: evening and night batches of about 6, for meetings and grammar. From ₹1,599/month.",
    shortTitle: "Working professionals",
    keywords: [
      "english speaking course for working professionals",
      "english speaking course for working professionals online",
      "english classes for working professionals india",
      "evening spoken english classes india",
      "evening english class for job holders",
      "english course around full time job",
      "night english class ist",
    ],
    ogImage: "/og/business-english.jpg",
    priority: 0.8,
    changefreq: "monthly",
    summary:
      "Working professionals keep the job and still speak. Afternoon, evening and night IST live batches. Recording is revision if a shift overruns. Interactive Speaking ₹1,599/month, Intermediate English Communication ₹1,999; Communication Fundamentals ₹1,399 if full sentences are still shaky. About 6 learners. Replies 10am–midnight IST every day.",
    dateModified: "2026-12-24",
    faqs: WORKING_PROFESSIONALS_FAQS,
  },

  "/contact": {
    path: "/contact",
    title: "Contact Learn With Smile | WhatsApp +91 96744 79949",
    description:
      "Message a teacher on WhatsApp, 10am to midnight IST every day. Email info@learnwithsmile.app. Registered office in Kolkata; classes are live online.",
    shortTitle: "Contact",
    keywords: [
      "learn with smile contact number",
      "learn with smile whatsapp",
      "learn with smile kolkata address",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.6,
    changefreq: "yearly",
    summary:
      "Contact: WhatsApp +91 96744 79949 (10am to midnight IST, every day), email info@learnwithsmile.app, registered office 75/2/4 Raja Ram Mohan Roy Road, Kolkata 700008. Classes are live online only; no walk-in classroom.",
    dateModified: "2026-11-29",
    faqs: CONTACT_FAQS,
  },

  "/course-business-english": {
    path: "/course-business-english",
    title: "Business English Course Online for Working Adults in India",
    description:
      "Live Business English for meetings, client calls, stand-ups and emails: 2 classes a week, about 6 per batch, the same teacher. From ₹1,599/month.",
    ogDescription: "English for meetings, client calls and emails, live in small batches.",
    shortTitle: "Business English",
    // Commercial intent for "business english course". The Interactive
    // Speaking course page dropped "Business English" from its title on
    // 29 Nov 2026 so the two do not compete.
    keywords: [
      "business communication course online",
      "business english course online india",
      "business english classes online",
      "business english course for working professionals",
      "english for meetings and client calls course",
      "corporate english course online india",
    ],
    ogImage: "/og/business-english.jpg",
    priority: 0.9,
    changefreq: "monthly",
    summary: `Business English is taught live in two courses, not a separate one: ${LINEUP["interactive-speaking"].name} (${LINEUP["interactive-speaking"].monthly}, ${LINEUP["interactive-speaking"].formatShort}) for meetings, client calls, stand-ups, appraisals and presentations; ${LINEUP["intermediate-english"].name} (${LINEUP["intermediate-english"].monthly}, ${LINEUP["intermediate-english"].formatShort}) for emails, tone and accuracy. Not daily, about 6 per batch, the same teacher. A 1-minute level check and a teacher's review decide which.`,
    dateModified: "2026-12-24",
    faqs: BUSINESS_ENGLISH_FAQS,
  },

  "/english-for-client-calls-india": {
    path: "/english-for-client-calls-india",
    title: "How to Speak on Client Calls in English Without Freezing",
    description:
      "Four lines to have ready before a client call, what to say when you do not know, and a full sample call. Practise live: ₹1,599/month, about 6 per batch.",
    shortTitle: "Client-call English",
    keywords: [
      "english for client calls india",
      "english for bpo customer support",
      "how to speak on client calls in english",
      "business english for client meetings",
      "english for customer support india",
    ],
    ogImage: "/og/business-english.jpg",
    priority: 0.8,
    changefreq: "monthly",
    summary:
      "Client-call English is names, numbers and the next step, not a fake accent. Interactive Speaking, where Business English is taught, practises that live: 3 months, ₹1,599/month, about 6 learners. Neha now takes the Mumbai client call herself.",
    dateModified: "2026-12-24",
    faqs: CLIENT_CALLS_FAQS,
  },

  "/english-for-presentations-india": {
    path: "/english-for-presentations-india",
    title: "How to Explain Your Work in English: Presentations",
    description:
      "Explain your work in 3 minutes: the result first, three points, one ask. A sample, phrases for questions, and live practice from ₹1,599/month, about 6 learners.",
    shortTitle: "Presentation English",
    keywords: [
      "english for presentations india",
      "how to explain your work in english",
      "english for standups and status updates",
      "presentation skills in english for professionals",
      "tell me about a project in english",
    ],
    ogImage: "/og/business-english.jpg",
    priority: 0.8,
    changefreq: "monthly",
    summary:
      "Explaining your work in English is three beats: one outcome, three points, one ask. Interactive Speaking practises this live (₹1,599/month, about 6 learners). Ananya now speaks the dashboard in Monday standups.",
    dateModified: "2026-12-24",
    faqs: PRESENTATIONS_FAQS,
  },
  ...GUIDE_SEO,
  ...Object.fromEntries(CITIES.map((c) => [c.path, cityPage(c)])),
  ...REGIONAL_PAGES,
};

/**
 * Every page, with a "how do I join?" FAQ answered with WhatsApp added where
 * the page's own FAQs never say how to get in touch (see src/lib/join-faq.ts).
 * Hindi and Bengali pages keep their own-language FAQs as written.
 */
export const PAGES: Record<string, PageSeo> = Object.fromEntries(
  Object.entries(RAW_PAGES).map(([path, raw]) => {
    const page = revised(path, raw);
    const kind = page.lang && page.lang !== "en-IN" ? null : joinKindForPage(path, page.shortTitle);
    return [path, kind ? { ...page, faqs: withJoinFaq(page.faqs, kind) } : page];
  }),
);

/* --------------------------------------------------------------------------
 * Course pages — SEO copy that the course data files do not carry
 * ------------------------------------------------------------------------ */

export type CourseSeoExtra = {
  /**
   * <title> and meta description for the course page, ≤58 and 150–158 chars.
   *
   * Written by hand rather than assembled from the course record: a generated
   * `${title} Online — ${price}, About 6 learners Per Batch | Learn With Smile` ran to
   * 70–87 characters and truncated in the SERP on every one of the six.
   */
  title: string;
  description: string;
  /** WhatsApp and social preview line (og:description). */
  ogDescription?: string;
  /** Breadcrumb / llms.txt label. */
  shortTitle: string;
  keywords: string[];
  ogImage: string;
  summary: string;
  dateModified?: string;
  /** Appended to the course's own FAQs, targeted at AI-assistant question phrasing. */
  extraFaqs: Faq[];
};

/**
 * Monthly India fee per course slug, as a number, for Offer.price in the
 * homepage OfferCatalog. An Offer with a currency and no price is incomplete
 * for Google and gives assistants nothing to quote. Must match the visible
 * `price` strings in src/lib/courses.ts.
 */
const INR_MONTHLY_FEE: Record<string, number> = {
  "spoken-english": 1199,
  "communication-fundamentals": 1399,
  "intermediate-english": 1999,
  "interactive-speaking": 1599,
};

export const COURSE_SEO: Record<string, CourseSeoExtra> = {
  "spoken-english": {
    title: "Basic Spoken English Course: Learn from Hindi or Bengali",
    description:
      "Start speaking English from Hindi or Bengali, in separate batches of about 6. 2 live classes a week of 90 minutes. ₹1,199 a month, taxes included.",
    ogDescription: "Explained in Hindi or Bengali. Spoken in English.",
    shortTitle: "Basic Spoken English",
    keywords: [
      ...SPOKEN_KEYWORDS,
      "basic spoken english course online india",
      "spoken english course from first sentences",
      "learn english from hindi or bengali",
    ],
    ogImage: "/og/spoken-english.jpg",
    dateModified: "2026-12-25",
    summary:
      "Basic Spoken English: ₹1,199/month inclusive of taxes, 2 live classes a week of 90 minutes (8 a month, 12 hours), about 6 learners, the same teacher. For learners 16+ who are starting to speak: the teacher explains in Hindi or Bengali, in separate batches, and the learner speaks in English. Each class is 30 minutes of grammar and 60 minutes of speaking. A 6-month course, paid one month at a time; Communication Fundamentals is the next step.",
    extraFaqs: COURSE_EXTRA_FAQS["spoken-english"],
  },
  "communication-fundamentals": {
    // December 2026 audit: not complete beginners. Fundamentals is for learners
    // who understand English but cannot speak it yet.
    title: "Communication Fundamentals: Speak the English You Already Know",
    description:
      "For learners who understand English but cannot speak it yet. 12 live sessions a month, 3 a week, speaking in every class, about 6 learners. ₹1,399/month.",
    ogDescription: "You know some English. Now say it.",
    shortTitle: "Communication Fundamentals",
    keywords: [
      "understand english but cannot speak course",
      "communication skills course online india",
      "english speaking course for college students india",
      "spoken english classes online india",
      "how to start speaking english course",
      "english speaking course 3 days a week",
      "english communication course for learners india",
      "live english speaking class with hindi bengali help",
    ],
    ogImage: "/og/spoken-english.jpg",
    dateModified: "2026-12-25",
    summary:
      "Communication Fundamentals: ₹1,399/month inclusive of taxes, 3 live classes a week of 60 minutes (12 classes a month), about 6 learners, the same teacher. For learners 16+ who know some English and want to speak it: the course starts with a complete brush-up of the basics. You need to read simple English; if you cannot yet, start with Basic Spoken English. Hindi and Bengali explanations when an idea does not land; the speaking stays in English. A spoken level check comes before you pay. A 3-month course in three modules (Build the Base, Daily Life English, Real Conversations), extendable if you need more time.",
    extraFaqs: COURSE_EXTRA_FAQS["communication-fundamentals"],
  },
  "intermediate-english": {
    title: "Intermediate English Course Online for Working Adults",
    description:
      "Same grammar mistakes in meetings and emails? Live grammar and speaking in every class, 2 classes a week, about 6 learners, ₹1,999/month, 4 months.",
    ogDescription: "English that sounds finished at work.",
    shortTitle: "Intermediate English Communication",
    keywords: [
      "intermediate english course online",
      "intermediate spoken english course",
      "intermediate english speaking course",
      "english grammar and speaking course together",
      "english course for working professionals grammar",
      "improve english fluency and grammar online india",
      "b1 b2 english speaking course online india",
      "professional email writing course english",
      "business english email writing course india",
      "english grammar for office communication",
      "workplace english course india fees",
    ],
    ogImage: "/og/intermediate-english.jpg",
    dateModified: "2026-12-25",
    summary:
      "Intermediate English Communication: ₹1,999/month inclusive of taxes, about 6 learners, 2 live classes a week. Every 90-minute class is 30 min grammar + 1 hr communication (speaking, writing, active listening, reading). Months 1–2 Foundation (parts of speech, tenses, articles, subject-verb agreement, questions, sounds, 60–90 s timed turns, filler drills). Month 3 Expanding & Connecting (connectors, modals, negotiation, authentic listening). Month 4 Fluency & Confidence (conditionals, debates, polite interrupting, 2–3 min presentations + Q&A, role-play, storytelling). English to English. A 4-month course, extendable if you need more time.",
    extraFaqs: COURSE_EXTRA_FAQS["intermediate-english"],
  },
  "interactive-speaking": {
    // "Business English" moved to its own landing page, /course-business-english
    // (29 Nov 2026); this title keeps the freeze and speaking intent.
    title: "Freeze in Meetings? Interactive English Speaking Course",
    description:
      "Your grammar is fine but you freeze in meetings, client calls and interviews. Live speaking practice, 2 classes a week, about 6 learners, ₹1,599/month.",
    ogDescription: "Your English is fine. Make it work under pressure.",
    shortTitle: "Interactive Speaking",
    keywords: [
      "interactive english speaking course",
      "english for meetings and presentations course",
      "english for client calls training india",
      "group discussion practice class online",
      "english speaking course for working professionals india",
      "english speaking course for managers",
      "speak confidently in meetings course",
      "overcome english speaking fear india",
    ],
    ogImage: "/og/interactive-speaking.jpg",
    dateModified: "2026-12-25",
    summary:
      "Interactive Speaking: ₹1,599/month, 2 live classes a week of 90 minutes, in a batch of about 6 learners. No grammar lesson: timed turns, group discussions, mock meetings, interview rounds, presentations and debates, plus the speaking side of Business English (team meetings, status updates, client calls, clarifying requirements). Includes practice materials, the video library and a weekly teacher review. A 3-month course, one theme a month (Confident Conversations, Expanding Expression, Spontaneous Speaking), extendable if you need more time.",
    extraFaqs: COURSE_EXTRA_FAQS["interactive-speaking"],
  },
};

/*
 * Every paid course gets the same three additions, generated so they never
 * drift: the Bolo practice it includes *at its level*, the all-in-one line,
 * and a "what practice comes with it?" FAQ (rendered + FAQPage JSON-LD).
 */
for (const [slug, seo] of Object.entries(COURSE_SEO)) {
  if (slug === "career-counselling") continue;
  const L = LEVELS[levelForCourse(slug)];
  const path = L.nodes.map((n) => n.label.toLowerCase()).join(", ");
  const videos = L.videos.map((v) => v.title).join("; ");
  seo.summary = `${seo.summary} Bolo practice app at ${L.badge} level: ${path}, whenever you want; video lessons (${videos}); weekly teacher review (${L.review.tipLabel.toLowerCase()}). ${ALL_IN_ONE}`;
  seo.keywords = [
    ...seo.keywords,
    `${seo.shortTitle.toLowerCase()} with practice app`,
    "spoken english course with practice app and teacher review",
  ];
  seo.summary = `${seo.summary} The teacher takes an exam at the end of every month: 1 hour, with written, interactive, speaking and listening parts.`;
  seo.summary = `${seo.summary} ${FAIR_BILLING}`;
}

/* --------------------------------------------------------------------------
 * JSON-LD builders
 * ------------------------------------------------------------------------ */

export function organizationLd() {
  const india = { "@type": "Country", name: "India", identifier: "IN" };
  return {
    "@context": "https://schema.org",
    // Classes are delivered online. Keep one canonical entity and describe
    // admissions availability on ContactPoint instead of presenting response
    // hours as physical storefront opening hours.
    "@type": ["EducationalOrganization", "OnlineBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: CONTACT.legalName,
    taxID: CONTACT.gstin,
    vatID: CONTACT.gstin,
    identifier: {
      "@type": "PropertyValue",
      name: "GSTIN",
      propertyID: "GSTIN",
      value: CONTACT.gstin,
      description: "Goods and Services Tax Identification Number, India",
    },
    alternateName: [
      "LWS",
      "Learn With Smile English & Career",
      "Learn With Smile English Communication",
    ],
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: abs("/apple-touch-icon.png"),
      width: 180,
      height: 180,
    },
    image: abs("/og/default.jpg"),
    description: `${ALL_IN_ONE} Fees are in rupees, inclusive of taxes. Basic Spoken English, Communication Fundamentals, Intermediate English Communication and Interactive Speaking for learners 16+, plus the 4-week GDPI & Interview Preparation course. Practice materials and the Bolo app are included in every monthly course.`,
    audience: [
      { "@type": "EducationalAudience", educationalRole: "student", audienceType: "Learners 16+" },
    ],
    slogan: "Speak Better English. Master In-Demand Skills. Build Future Together.",
    email: CONTACT.email,
    telephone: CONTACT.phone,
    priceRange: "₹1,199–₹4,999",
    currenciesAccepted: "INR",
    paymentAccepted: "UPI, Visa, Mastercard, RuPay, Google Pay, PhonePe, Paytm",
    foundingDate: String(FOUNDING_YEAR),
    employee: {
      "@type": "Person",
      "@id": `${abs("/educator")}#person`,
      name: "Sunanda Dey",
      jobTitle: "Lead Educator",
      url: abs("/educator"),
    },
    publishingPrinciples: abs("/terms"),
    privacyPolicy: abs("/privacy"),
    termsOfService: abs("/terms"),
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.street,
      addressLocality: CONTACT.locality,
      addressRegion: CONTACT.region,
      postalCode: CONTACT.postalCode,
      addressCountry: CONTACT.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: CONTACT.latitude,
      longitude: CONTACT.longitude,
    },
    areaServed: [
      india,
      ...COVERAGE_STATES.map((name) => ({ "@type": "AdministrativeArea", name })),
      ...COVERAGE_CITIES.map((name) => ({ "@type": "City", name })),
    ],
    knowsLanguage: ["en-IN", "hi-IN", "bn-IN"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "admissions support via WhatsApp",
        telephone: CONTACT.phone,
        email: CONTACT.email,
        url: CONTACT.whatsapp,
        description:
          "WhatsApp is the preferred admissions and consultation channel. The course consultation has no charge and is advice, not a class. Phone is a fallback. Fees are in Indian Rupees, inclusive of taxes. Courses are offered in India only.",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Bengali"],
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "10:00",
          closes: "23:59",
        },
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Live online English courses in India",
      description: "Published fees are India pricing, in Indian Rupees, inclusive of taxes.",
      itemListElement: [
        {
          "@type": "Offer",
          name: CONSULTATION.cta,
          url: abs(CONSULTATION_PATH),
          price: 0,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          category: "Consultation",
          description: CONSULTATION.what,
          itemOffered: {
            "@type": "Service",
            "@id": `${abs(CONSULTATION_PATH)}#consultation`,
            name: CONSULTATION.cta,
            url: abs(CONSULTATION_PATH),
            serviceType: "Spoken English consultation",
            description: CONSULTATION.what,
            provider: { "@id": `${SITE_URL}/#organization` },
            areaServed: india,
          },
        },
        ...Object.keys(COURSE_SEO).map((slug) => ({
          "@type": "Offer",
          url: abs(`/course-${slug}`),
          itemOffered: {
            "@type": "Course",
            name: COURSE_SEO[slug].shortTitle,
            description: COURSE_SEO[slug].description,
            url: abs(`/course-${slug}`),
            provider: { "@id": `${SITE_URL}/#organization` },
          },
          ...(INR_MONTHLY_FEE[slug] !== undefined
            ? {
                price: INR_MONTHLY_FEE[slug],
                priceSpecification: {
                  "@type": "UnitPriceSpecification",
                  price: INR_MONTHLY_FEE[slug],
                  priceCurrency: "INR",
                  valueAddedTaxIncluded: true,
                  unitText: "MONTH",
                },
              }
            : {}),
          priceCurrency: "INR",
          valueAddedTaxIncluded: true,
          eligibleRegion: india,
          areaServed: india,
        })),
      ],
    },
    potentialAction: {
      "@type": "CommunicateAction",
      name: "Book a consultation",
      target: {
        "@type": "EntryPoint",
        urlTemplate: CONTACT.whatsapp,
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
      description:
        "WhatsApp counselling: diagnose the bottleneck, answer queries, recommend one course. Not a class.",
    },
    sameAs: [...SAME_AS],
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      name: "Consultation is free. Prepaid months are not routinely refunded.",
      applicableCountry: "IN",
      returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
      merchantReturnLink: abs("/refunds"),
      url: abs("/refunds"),
    },
  };
}

export function consultationServiceLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${abs(CONSULTATION_PATH)}#consultation`,
    name: CONSULTATION.cta,
    alternateName: ["Live course consultation", "Spoken English course consultation"],
    serviceType: "Spoken English consultation",
    category: "Spoken English consultation",
    description: CONSULTATION.what,
    url: abs(CONSULTATION_PATH),
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "India" },
    audience: {
      "@type": "EducationalAudience",
      educationalRole: "student",
      audienceType: "Learners 16+",
    },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: CONTACT.whatsapp,
      servicePhone: CONTACT.phone,
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "10:00",
        closes: "23:59",
      },
    },
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "10:00",
      closes: "23:59",
    },
    offers: {
      "@type": "Offer",
      url: abs(CONSULTATION_PATH),
      price: 0,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      eligibleRegion: { "@type": "Country", name: "India" },
    },
    isRelatedTo: Object.keys(COURSE_SEO).map((slug) => ({
      // Pointer to the full Course entity on its own page.
      "@type": "Course",
      "@id": `${abs(`/course-${slug}`)}#course`,
      name: COURSE_SEO[slug].shortTitle,
      url: abs(`/course-${slug}`),
    })),
  };
}

/** Bolo, the practice app. The offer is the public demo (no payment); the full app comes with a course. */
export function boloAppLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${abs(BOLO.path)}#app`,
    name: BOLO.name,
    alternateName: ["Bolo app", "Bolo by Learn With Smile", "Learn With Smile practice app"],
    description: BOLO.oneLine,
    url: abs(BOLO.path),
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any (runs in a web browser)",
    inLanguage: "en-IN",
    provider: { "@id": `${SITE_URL}/#organization` },
    offers: {
      "@type": "Offer",
      name: "Bolo demo",
      url: BOLO.demoUrl,
      price: 0,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      description:
        "Demo of the Bolo practice app, no payment. The full app comes with every paid course.",
    },
  };
}

/** The ₹199 Demo Class: one paid seat in a live batch. India price. */
export function demoServiceLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${abs(DEMO_SESSION.path)}#demo`,
    name: "Demo Class",
    alternateName: ["₹199 Demo Class", "Spoken English demo class", "Trial English class"],
    serviceType: "Live spoken English class (single session)",
    description: DEMO_SESSION.rule,
    url: abs(DEMO_SESSION.path),
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "India" },
    audience: {
      "@type": "EducationalAudience",
      educationalRole: "student",
      audienceType: "Learners 16+",
    },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: CONTACT.whatsapp,
      servicePhone: CONTACT.phone,
    },
    offers: {
      "@type": "Offer",
      url: abs(DEMO_SESSION.path),
      price: DEMO_SESSION.inr,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      eligibleRegion: { "@type": "Country", name: "India" },
      description:
        "Inclusive of taxes. Adjusted against the course fee if you take admission within 48 hours after the class.",
    },
  };
}

export function webSiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en-IN",
    description:
      "Speak better English with a teacher who knows your name. 500+ learners, 7 years, about 6 in a batch, from ₹1,199/month, inclusive of taxes. Live from Kolkata, across India. Book a course consultation on WhatsApp.",
    publisher: { "@id": `${SITE_URL}/#organization` },
    dateModified: CONTENT_REVISED,
    potentialAction: {
      "@type": "CommunicateAction",
      name: "Book a consultation",
      target: CONTACT.whatsapp,
    },
    hasPart: [
      {
        "@type": "WebPage",
        "@id": `${abs("/privacy")}#webpage`,
        url: abs("/privacy"),
        name: "Privacy Policy",
      },
      {
        "@type": "WebPage",
        "@id": `${abs("/terms")}#webpage`,
        url: abs("/terms"),
        name: "Terms of Use",
      },
      {
        "@type": "WebPage",
        "@id": `${abs("/refunds")}#webpage`,
        url: abs("/refunds"),
        name: "Refunds and Cancellation",
      },
      {
        "@type": "WebPage",
        "@id": `${abs("/child-protection")}#webpage`,
        url: abs("/child-protection"),
        name: "Child Protection Policy",
      },
    ],
  };
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

export function faqLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function howToLd(howTo: {
  name: string;
  description: string;
  steps: string[];
  totalTime?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: howTo.name,
    description: howTo.description,
    inLanguage: "en-IN",
    ...(howTo.totalTime ? { totalTime: howTo.totalTime } : {}),
    step: howTo.steps.map((text, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: text.split(". ")[0] || `Step ${i + 1}`,
      text,
    })),
  };
}

export function webPageLd(page: {
  path: string;
  title: string;
  description: string;
  dateModified?: string;
  ogImage?: string;
  lang?: PageLang;
}) {
  const isEducatorProfile = page.path === "/educator";
  const isLegal =
    page.path === "/privacy" ||
    page.path === "/terms" ||
    page.path === "/refunds" ||
    page.path === "/child-protection";
  return {
    "@context": "https://schema.org",
    "@type": isEducatorProfile ? "ProfilePage" : "WebPage",
    "@id": `${abs(page.path)}#webpage`,
    url: abs(page.path),
    name: page.title,
    description: page.description,
    inLanguage: page.lang ?? "en-IN",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    ...(page.ogImage
      ? {
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: abs(page.ogImage),
            width: 1200,
            height: 630,
          },
        }
      : {}),
    ...(page.dateModified
      ? { dateModified: page.dateModified, datePublished: page.dateModified }
      : {}),
    ...(isLegal
      ? {
          relatedLink: ["/privacy", "/terms", "/refunds", "/child-protection"]
            .filter((p) => p !== page.path)
            .map((p) => abs(p)),
        }
      : {}),
    ...(isEducatorProfile ? { mainEntity: { "@id": `${abs("/educator")}#person` } } : {}),
    ...(page.path === CONSULTATION_PATH
      ? { mainEntity: { "@id": `${abs(CONSULTATION_PATH)}#consultation` } }
      : {}),
  };
}

/* --------------------------------------------------------------------------
 * TanStack `head()` builder
 * ------------------------------------------------------------------------ */

export type HeadResult = {
  meta: Array<Record<string, string>>;
  links: Array<Record<string, string>>;
  scripts: Array<{ type: string; children: string }>;
};

/**
 * Builds the full head payload for a page: title, description, robots
 * directives, canonical, Open Graph, Twitter, keywords and JSON-LD.
 *
 * Keywords: only the page's own first META_KEYWORD_LIMIT terms are emitted.
 * Google ignores the tag, and Bing has said a stuffed keywords tag is a spam
 * signal — the old ~240-term site-wide stack (≈9 kB on every page, including
 * career-counselling terms for a service we do not offer) cost more than it
 * could earn. The full clusters still feed SEM and llms.json via
 * KEYWORD_CLUSTERS.
 */
export function buildHead(opts: {
  path: string;
  title: string;
  description: string;
  ogImage: string;
  ogType?: string;
  jsonLd?: unknown[];
  keywords?: string[];
  lang?: PageLang;
  /** Preview line; defaults to the description without its fee. */
  ogDescription?: string;
}): HeadResult {
  const index = isNoindex(opts.path) ? "noindex, follow" : "index, follow";
  const lang = opts.lang ?? "en-IN";
  const url = abs(opts.path);
  const image = abs(opts.ogImage);
  const keywords = uniqueKeywords(opts.keywords).slice(0, META_KEYWORD_LIMIT);
  // Link previews name no fee: a preview can't tell where the link was pasted
  // (src/lib/preview-text.ts). Search keeps the rupee title and description.
  const ogTitle = previewTitle(opts.title);
  const ogDescription = previewShort(
    previewDescription(
      opts.ogDescription ?? opts.description,
      "Live online spoken English classes in small batches of about 6, with the same teacher.",
    ),
  );

  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { name: "keywords", content: keywords.join(", ") },
      // Bing Copilot / grounding: NOARCHIVE and NOCACHE exclude the page from
      // Copilot answers. We never emit those. Google preview tokens stay on
      // googlebot only — Bing's 2026 GEO scan has flagged Google-only tokens
      // as NOARCHIVE on /course-interactive-speaking.
      {
        name: "robots",
        content: index,
      },
      {
        name: "googlebot",
        content: `${index}, max-snippet:-1, max-image-preview:large, max-video-preview:-1`,
      },
      { name: "bingbot", content: index },
      { name: "author", content: SITE_NAME },
      { name: "publisher", content: SITE_NAME },
      { name: "theme-color", content: "#04815B" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:title", content: ogTitle },
      { property: "og:description", content: ogDescription },
      { property: "og:type", content: opts.ogType ?? "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: lang === "en-IN" ? SITE_LOCALE : lang.replace("-", "_") },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: ogTitle },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: ogTitle },
      { name: "twitter:description", content: ogDescription },
      { name: "twitter:image", content: image },
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: lang, href: url },
      { rel: "alternate", hrefLang: "x-default", href: url },
      // The Markdown mirror of this page. `rel` stays first: the prerender step
      // matches on `<link rel="(canonical|alternate)"` to mark the tags the
      // client re-renders (scripts/prerender.mjs → tagPrerendered).
      { rel: "alternate", type: "text/markdown", href: abs(markdownPathFor(opts.path)) },
    ],
    scripts: (opts.jsonLd ?? []).map((obj) => ({
      type: "application/ld+json",
      children: JSON.stringify(obj),
    })),
  };
}

/**
 * Site-wide head, rendered once from the root route.
 *
 * Deliberately carries NO title, description, canonical, og:url or page-level
 * JSON-LD. The root route renders on every page, so anything page-specific put
 * here leaks everywhere: a homepage canonical on /course-communication-fundamentals makes Google
 * drop the page, and a homepage FAQPage there is a structured-data violation
 * because the answers are not on the rendered page.
 */
export function siteHead(): HeadResult {
  return {
    meta: [
      // Search Console and Bing Webmaster ownership. Sitewide rather than
      // homepage-only so verification survives whichever URL either tool is
      // pointed at. Emits nothing until the codes are filled in —
      // see src/lib/analytics.ts.
      ...verificationMeta(),
      { name: "author", content: SITE_NAME },
      { name: "publisher", content: SITE_NAME },
      { name: "theme-color", content: "#04815B" },
    ],
    // Site-wide discovery for AI assistants (llmstxt.org v2):
    //   describedby → the llms.txt that covers this page
    //   alternate   → structured JSON for Custom GPTs / tool-using agents
    // `rel` stays first so scripts/prerender.mjs can mark these tags as
    // already-prerendered (`tagPrerendered` matches on rel=).
    links: [
      { rel: "describedby", type: "text/plain", title: "llms.txt", href: abs("/llms.txt") },
      {
        rel: "alternate",
        type: "application/json",
        title: "llms.json",
        href: abs("/llms.json"),
      },
      {
        rel: "alternate",
        type: "application/openapi+json",
        title: "ChatGPT Actions",
        href: abs("/openapi.json"),
      },
    ],
    // Entity graph for the whole site — correct on every page, and what lets
    // Google and AI assistants resolve "Learn With Smile" to a real business.
    scripts: [organizationLd(), webSiteLd()].map((obj) => ({
      type: "application/ld+json",
      children: JSON.stringify(obj),
    })),
  };
}

/** Head payload for one of the static (non-course) pages in `PAGES`. */
/** The video at the top of a page in PAGES, for its schema, link preview and sitemap row. */
function pageVideo(path: string): ProofVideo | null {
  return path === "/" ? PROOF_MEDIA.teacherVideo : null;
}

export function pageHead(path: string): HeadResult {
  const page = PAGES[path];
  if (!page) {
    throw new Error(`No SEO entry for path "${path}": add it to PAGES in src/lib/seo.ts`);
  }

  const jsonLd: unknown[] = [
    webPageLd({ ...page, dateModified: page.dateModified ?? CONTENT_REVISED }),
  ];

  if (path !== "/") {
    jsonLd.push(
      breadcrumbLd([
        { name: "Home", path: "/" },
        ...(page.breadcrumb ?? [{ name: page.shortTitle, path: page.path }]),
      ]),
    );
  }

  if (page.faqs?.length) jsonLd.push(faqLd(page.faqs));
  if (page.howTo) jsonLd.push(howToLd(page.howTo));
  if (path === CONSULTATION_PATH) jsonLd.push(consultationServiceLd());
  if (path === DEMO_SESSION.path) jsonLd.push(demoServiceLd());
  if (path === BOLO.path) jsonLd.push(boloAppLd());
  const video = pageVideo(path);
  if (video) {
    jsonLd.push(
      videoLd(video, path, {
        description: page.description,
        uploadDate: page.dateModified ?? CONTENT_REVISED,
      }),
    );
  }
  if (path === GDPI.path) jsonLd.push(gdpiCourseLd(abs, `${SITE_URL}/#organization`));

  const head = buildHead({
    path: page.path,
    title: page.title,
    description: page.description,
    ogImage: page.ogImage,
    jsonLd,
    keywords: page.keywords,
    lang: page.lang,
    ogDescription: page.ogDescription,
  });
  if (video) {
    head.meta.push(
      { property: "og:video", content: abs(video.src) },
      { property: "og:video:secure_url", content: abs(video.src) },
      { property: "og:video:type", content: "video/mp4" },
      { property: "og:video:width", content: "1280" },
      { property: "og:video:height", content: "720" },
    );
  }
  if (page.dateModified ?? CONTENT_REVISED) {
    head.meta.push(
      { name: "revised", content: page.dateModified ?? CONTENT_REVISED },
      { property: "og:updated_time", content: page.dateModified ?? CONTENT_REVISED },
    );
  }
  return head;
}

/* --------------------------------------------------------------------------
 * Blog articles
 * ------------------------------------------------------------------------ */

/** Site-relative path of an article. */
export function blogPath(post: BlogPost): string {
  return `/blog/${post.slug}`;
}

/**
 * Head payload for one article: `BlogPosting` + `BreadcrumbList` on top of the
 * usual page metadata.
 *
 * The `author` deliberately points at the Person entity already emitted on
 * `/educator` rather than repeating a bare name string. That link — article to
 * a real, described author with their own URL — is the strongest E-E-A-T
 * signal available here, and half of it was already built.
 */
export function blogPostHead(post: BlogPost): HeadResult {
  const path = blogPath(post);
  const url = abs(path);
  const image = abs("/og/blog.jpg");

  const jsonLd: unknown[] = [
    webPageLd({
      path,
      title: post.seoTitle,
      description: post.description,
      dateModified: post.dateModified,
      ogImage: "/og/blog.jpg",
    }),
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#post`,
      headline: post.title,
      description: post.description,
      url,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      inLanguage: "en-IN",
      wordCount: post.wordCount,
      timeRequired: `PT${post.readingTime}M`,
      articleSection: post.tag,
      image: [image],
      author: {
        "@type": "Person",
        "@id": `${abs("/educator")}#person`,
        name: post.author,
        url: abs("/educator"),
      },
      publisher: { "@id": `${SITE_URL}/#organization` },
      isPartOf: { "@id": `${abs("/blog")}#blog` },
      // The courses the article helps the reader choose between. Same @id as
      // the Course node on each course page, so the graph connects.
      about: post.relatedCourses.map((course) => ({
        "@type": "Course",
        "@id": `${abs(course)}#course`,
        name: Object.values(LINEUP).find((c) => c.path === course)?.name ?? course,
        url: abs(course),
      })),
      ...(post.sources?.length
        ? {
            citation: post.sources.map((src) => ({
              "@type": "CreativeWork",
              name: src.name,
              url: src.url,
            })),
          }
        : {}),
    },
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path },
    ]),
  ];
  if (post.faqs?.length) jsonLd.push(faqLd(post.faqs));
  if (post.howTo) jsonLd.push(howToLd(post.howTo));

  const head = buildHead({
    path,
    title: post.seoTitle,
    description: post.description,
    ogImage: "/og/blog.jpg",
    ogType: "article",
    jsonLd,
    keywords: post.keywords,
  });

  head.meta.push(
    { name: "author", content: post.author },
    { property: "article:published_time", content: post.datePublished },
    { property: "article:modified_time", content: post.dateModified },
    { property: "article:author", content: post.author },
    { property: "article:section", content: post.tag },
  );

  return head;
}

/** Every indexable path on the site, in sitemap order. */
export const ALL_PATHS: string[] = [
  ...Object.keys(PAGES),
  ...Object.keys(COURSE_SEO).map((slug) => `/course-${slug}`),
  ...BLOG_POSTS.map(blogPath),
];

/** ALL_PATHS minus the noindexed pages: the sitemap, llms files and IndexNow. */
export const INDEXED_PATHS: string[] = ALL_PATHS.filter((p) => !isNoindex(p));

export type SitemapUrl = {
  loc: string;
  lastmod?: string;
  changefreq: PageSeo["changefreq"];
  priority: number;
  image: { loc: string; title: string };
  lang?: PageLang;
  video?: {
    thumbnail: string;
    title: string;
    description: string;
    content: string;
    seconds: number;
    published?: string;
  };
};

/**
 * One sitemap row per public URL. `lastmod` is only set when we have a real
 * content revision date — never the build date — so Google is not told that
 * every page changed on every deploy.
 *
 * Image URLs are files that actually exist under `public/og/`. Blog articles
 * share `/og/blog.jpg`; per-slug OG files are not generated.
 */
export function sitemapUrls(): SitemapUrl[] {
  return INDEXED_PATHS.map((path) => {
    const loc = path === "/" ? `${SITE_URL}/` : abs(path);
    const page = PAGES[path];
    if (page) {
      const video = pageVideo(path);
      return {
        loc,
        lastmod: page.dateModified ?? CONTENT_REVISED,
        changefreq: page.changefreq,
        priority: page.priority,
        image: { loc: abs(page.ogImage), title: page.shortTitle },
        lang: page.lang,
        ...(video
          ? {
              video: {
                thumbnail: abs(video.poster),
                title: video.title,
                description: video.description ?? page.description,
                content: abs(video.src),
                seconds: video.seconds,
                published: video.uploadDate,
              },
            }
          : {}),
      };
    }
    if (path.startsWith("/blog/")) {
      const post = BLOG_POSTS.find((p) => p.slug === path.slice("/blog/".length));
      return {
        loc,
        lastmod: post?.dateModified,
        changefreq: "yearly" as const,
        priority: 0.6,
        image: { loc: abs("/og/blog.jpg"), title: post?.title ?? "Blog" },
      };
    }
    const extra = COURSE_SEO[path.replace(/^\/course-/, "")];
    return {
      loc,
      lastmod: extra?.dateModified ?? CONTENT_REVISED,
      changefreq: "monthly" as const,
      priority: 0.8,
      image: {
        loc: abs(extra?.ogImage ?? "/og/default.jpg"),
        title: extra?.shortTitle ?? "Course",
      },
    };
  });
}
