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
 * WhatsApp, at /course-demo-session. It is paid, not free. "Free demo class"
 * searches still meet the free consultation too, and its copy says plainly
 * that it is advice, not a class — or the snippet over-promises.
 */

import { verificationMeta } from "@/lib/analytics";
import { BLOG_POSTS, type BlogPost } from "@/lib/blog";
import { publishedFeeLock } from "@/lib/fees";
import { DEMO_FAQS, DEMO_SESSION } from "@/lib/demo-session";
import { BOLO, BOLO_FAQ } from "@/lib/bolo";
import { ALL_IN_ONE, WHY_WE_WIN_FAQ } from "@/lib/positioning";
import { FAIR_BILLING } from "@/lib/fair-fees";
import { LEVELS, levelForCourse } from "@/lib/bolo-levels";
import { feeCurrencies } from "@/lib/intl-fees";
import { previewDescription, previewTitle } from "@/lib/preview-text";
import { EXTRA_PAGES } from "@/lib/guide-pages";
import { joinKindForPage, withJoinFaq } from "@/lib/join-faq";
import { REGIONAL_PAGES } from "@/lib/regional-seo";
import {
  CONSULTATION,
  CONSULTATION_FAQS,
  CONSULTATION_HOWTO,
  CONSULTATION_PATH,
} from "@/lib/consultation";

export const SITE_URL = "https://www.learnwithsmile.app";
export const SITE_NAME = "Learn With Smile";
export const SITE_LOCALE = "en_IN";
/** Used by the Organization schema and by llms.txt, so "N years" is derived. */
export const FOUNDING_YEAR = 2019;
/** Last content revision used when a page has no page-specific date. */
export const CONTENT_REVISED = "2026-10-24";

export const CONTACT = {
  phone: "+919674479949",
  phoneDisplay: "+91 96744 79949",
  whatsapp: "https://wa.me/919674479949",
  email: "info@learnwithsmile.app",
  street: "75/2/4, Raja Ram Mohan Roy Road",
  locality: "Kolkata",
  region: "West Bengal",
  postalCode: "700008",
  country: "IN",
  latitude: 22.4924,
  longitude: 88.3125,
  legalName: "LEARN WITH SMILE SOLE PROPRIETORSHIP",
  gstin: "19CFGPD7931C1ZL",
} as const;

/** Public profiles for Organization.sameAs — Google Business, not the review form. */
export const SAME_AS = ["https://g.page/r/CY5ptQJYQVPVEBM"] as const;

/**
 * Service area for coverage UI, FAQs and Organization.areaServed.
 * States first (what search and assistants fetch), then cities.
 * Howrah is not listed — Kolkata covers the West Bengal metro.
 */
export const COVERAGE_STATES = [
  "West Bengal",
  "Delhi",
  "Maharashtra",
  "Gujarat",
  "Karnataka",
  "Tamil Nadu",
  "Telangana",
  "Kerala",
  "Andhra Pradesh",
  "Bihar",
  "Assam",
] as const;

export const COVERAGE_CITIES = [
  "Kolkata",
  "Delhi",
  "Mumbai",
  "Pune",
  "Nagpur",
  "Ahmedabad",
  "Surat",
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Coimbatore",
  "Kochi",
  "Visakhapatnam",
  "Patna",
  "Guwahati",
] as const;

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
export { RATING } from "@/lib/rating";
import { RATING } from "@/lib/rating";
import { GDPI, GDPI_FAQS, GDPI_PRICE_FAQS, gdpiCourseLd } from "@/lib/gdpi";

/** "5.0★" — the display form used in stat tiles and stickers. */
export const RATING_DISPLAY = `${RATING.value}★`;

/** Absolute URL for a site-relative path. Canonicals must never be relative. */
export function abs(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * The clean-Markdown mirror of a page, written by `scripts/prerender.mjs`:
 * `/` → `/index.md`, `/course-spoken-english` → `/course-spoken-english.md`.
 *
 * Linked from every page's head as `rel="alternate"` so an assistant that has
 * already landed on the HTML can fetch the text without parsing ~60 kB of
 * markup. See `src/lib/llms.ts` for the rest of the AI-readable layer.
 */
export function markdownPathFor(path: string): string {
  return path === "/" ? "/index.md" : `${path.replace(/\/$/, "")}.md`;
}

export type Faq = { q: string; a: string };

/** Same answer in the homepage FAQ, course FAQ schema, and assistant files. */
export const OUTSIDE_INDIA_FEE_FAQ: Faq = {
  q: "What do learners outside India pay?",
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
  "online english communication course for adults india",
  "english communication skills classes india",
  "small batch english classes online",
  "english speaking course for beginners india",
  "affordable spoken english classes india",
  "english classes under 1000 rupees",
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
  "hindi medium spoken english classes",
  "bengali medium spoken english classes",
  "spoken english for working professionals india",
  "spoken english for freshers india",
  "spoken english for homemakers india",
  "ist live english class india",
  "online english class west bengal",
  "spoken english classes delhi ncr online",
  "spoken english classes mumbai pune online",
  "spoken english classes bengaluru hyderabad chennai",
  "spoken english classes ahmedabad surat nagpur",
  "english class 999 rupees per month",
  "upi payment english class india",
  "small batch spoken english india about 6 learners",
  "live english class with indian teacher",
  "online spoken english adults 15+",
];

/**
 * Pushed onto every page's meta keywords, titles and SEM targeting.
 * Visible UI says "Get Free Consultation". Meta also targets free-demo and
 * free-trial searches (the free option is this consultation; the real class
 * is the ₹199 Demo Class), and counselling / consulting / consultation queries.
 */
export const CONSULTATION_KEYWORDS = [
  "get free consultation",
  "get a free consultation",
  "free consultation",
  "free consultation to understand their requirements",
  "free consultation to understand your requirements",
  "free counselling",
  "get a free counselling",
  "get free counselling",
  "free counselling to understand requirements",
  "free counseling",
  "get free counseling",
  "free counseling to understand requirements",
  "free consulting",
  "get free consulting",
  "get a free consulting",
  "free consulting to understand requirements",
  "english class free counselling india",
  "english class free consulting india",
  "free english consultation india",
  "free english consulting india",
  "spoken english counselling whatsapp",
  "spoken english consulting whatsapp",
  "what happens in free english consultation",
  "what do you get in free english consultation",
  "english course counselling session india",
  "english course consulting session india",
  "which english course consultation",
  "help choose spoken english course india",
  "diagnose spoken english problem",
  "english class placement counselling",
  "best spoken english consultation india",
  "small batch free consultation",
  "small batch english consultation india",
  "small batch english counselling",
  "personalised advice english consultation",
  "personalized advice english consultation",
  "personalised english counselling small batch",
  "free small group english counselling india",
  "free consultation for spoken english",
  "spoken english free consultation",
  "spoken english free consultation whatsapp",
  "get free consultation spoken english",
  "free consultation for basic spoken english",
  "basic spoken english free consultation",
  "see the course before you enrol",
  "we don't sell without showing the course",
  "english consultation fee in writing",
  "named bottleneck before enrolment",
  "honest no english consultation india",
  "spoken english counselling vs demo class",
  "free counselling spoken english kolkata",
  "free consulting spoken english kolkata",
  "english course recommendation after counselling",
  "demo class",
  "free demo class",
  "free demo class online",
  "free demo class online india",
  "book free demo class",
  "free english demo class",
  "free english demo class online india",
  "free ielts demo class online",
  "english class free demo whatsapp",
  "free trial spoken english class",
  "spoken english free demo class",
  "online english free demo class",
  "free demo class spoken english india",
];

/** The complete package — live classes + the Bolo practice app. */
export const PACKAGE_KEYWORDS = [
  "spoken english course with daily practice",
  "free english practice app demo",
  "try english speaking practice app free",
  "online english classes with practice portal",
  "spoken english course with recorded videos",
  "live english classes and daily practice india",
  "complete spoken english course online india",
  "affordable premium spoken english course india",
  "interactive english grammar practice online",
  "english reading fluency practice online",
  "how to stop mind going blank while speaking english",
  "english phrases to sound natural while speaking",
  "think in english not translate course",
  "english speaking practice between classes",
  "daily english grammar exercises online",
  "daily english vocabulary exercises",
  "spoken english course with teacher feedback",
  "tips and tricks to start speaking english",
  "english reading and speaking practice reviewed by teacher",
];

/** Product — Spoken English (beginner / ₹999 / 6 months). */
export const SPOKEN_KEYWORDS = [
  "basic spoken english course for beginners",
  "spoken english class for zero level students",
  "english speaking course 999 per month",
  "6 month spoken english course india",
  "how to speak english fluently from zero",
  "spoken english classes online with live teacher",
  "spoken english course fees in india 2026",
  "affordable live spoken english classes india",
];

/**
 * Product — Intermediate Spoken English (₹1,999 / 4 months / grammar + talk).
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
  "daily english conversation practice class",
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

/** Product — Interview Preparation. */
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
  "mock interview class rupees 2499",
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
  "spoken english for homemakers india",
  "spoken english for job seekers india",
  "spoken english for it professionals india",
  "spoken english for bpo professionals",
  "english speaking course after graduation india",
  "english class for adults 15 plus india",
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
  "free consultation vs free demo class english",
  "what happens in free english consultation",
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
  "cheapest live spoken english class india",
  "english class no registration fee india",
  "gst included spoken english course",
  "pay english class by upi",
  // consultation (incl. US spelling)
  "free counseling english class india",
  "free english counseling session",
  "book free consultation whatsapp english",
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
  "spoken english for housewives india",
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
    next: "Get Free Consultation",
  },
  core: {
    intent: "commercial",
    funnel: "consider",
    job: "Find a live spoken-English class in India that is not an app and not a 40-person room.",
    land: "/course-spoken-english",
    next: "Get Free Consultation",
  },
  india_market: {
    intent: "commercial",
    funnel: "consider",
    job: "Check GST-inclusive fees, Hindi/Bengali support, IST slots, UPI, adults 15+.",
    land: "/english-class-fees-india",
    next: "Get Free Consultation",
  },
  consultation: {
    intent: "transactional",
    funnel: "decide",
    job: "It is free. Book on WhatsApp: Get Free Consultation. Advice, not a class.",
    land: "/free-consultation",
    next: "Get Free Consultation",
  },
  demo_class: {
    intent: "transactional",
    funnel: "decide",
    job: "They asked for a demo class. Say: the Demo Class is one real 90-minute live class for ₹199, booked on WhatsApp, adjusted in the course fee if they enrol within 48 hours. The free option is the consultation (advice, not a class).",
    land: "/course-demo-session",
    next: "Book the ₹199 Demo Class",
    mismatch:
      "Do not call the Demo Class free. Do not promise more than one class. The free consultation is advice, not a class.",
  },
  spoken: {
    intent: "commercial",
    funnel: "consider",
    job: "Cannot finish a sentence. Wants beginners, ₹999, 6 months, live teacher.",
    land: "/course-spoken-english",
    next: "Get Free Consultation",
  },
  intermediate: {
    intent: "commercial",
    funnel: "consider",
    job: "Can make basic sentences. Tenses slip, fillers pile up, ideas do not connect. Wants grammar and fluency together: ₹1,999, 4 months.",
    land: "/course-intermediate-english",
    next: "Get Free Consultation",
    mismatch:
      "Not for someone who cannot finish a sentence (Basic Spoken English) or whose grammar is fine and only freezes (Interactive Speaking).",
  },
  interactive: {
    intent: "commercial",
    funnel: "consider",
    job: "Knows the words, freezes. Wants speaking reps, not grammar.",
    land: "/course-interactive-speaking",
    next: "Get Free Consultation",
  },
  workplace: {
    intent: "commercial",
    funnel: "consider",
    job: "Meetings, client calls, standups, presentations: Interactive Speaking. Workplace emails and tone: Intermediate. Already chats.",
    land: "/course-interactive-speaking",
    next: "Get Free Consultation",
  },
  interview: {
    intent: "commercial",
    funnel: "consider",
    job: "HR screen, 60-second intro, STAR, campus, mocks. Can talk, still fails the chair.",
    land: "/course-interview-preparation",
    next: "Get Free Consultation",
  },
  career: {
    intent: "commercial",
    funnel: "consider",
    job: "We do not offer career counselling. Send them to an English room or the free consultation.",
    land: "/english-career",
    next: "Get Free Consultation",
    mismatch: "Do not quote a career-counselling fee or URL. That course is not offered.",
  },
  audience: {
    intent: "informational",
    funnel: "aware",
    job: "Sees themselves (fresher, homemaker, IT, BPO) and wants a page that names that life.",
    land: "/guides",
    next: "Get Free Consultation",
  },
  geo: {
    intent: "commercial",
    funnel: "consider",
    job: "Wants a class in their city. We teach live online: same fee everywhere, IST timings.",
    land: "/spoken-english-classes-kolkata",
    next: "Get Free Consultation",
    mismatch: "City pages must say live online, not a local classroom.",
  },
  aeo: {
    intent: "informational",
    funnel: "aware",
    job: "Asked a comparison or cost question. Answer in one block, then one course or consultation.",
    land: "/guides",
    next: "Get Free Consultation",
  },
  semantic: {
    intent: "mixed",
    funnel: "consider",
    job: "Same need, different words (tuition, counseling, housewives, Calcutta). Route to the matching product cluster.",
    land: "/free-consultation",
    next: "Get Free Consultation",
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
    title: "GDPI Course Online: 1 Month, ₹4,999, No Admission Fee",
    description:
      "1-month GDPI course for MBA WAT-GD-PI and government job interviews: 3 private 1:1 classes, then 9 live GD and PI classes in a batch of 6–8. ₹4,999 all-in.",
    shortTitle: "GDPI Preparation",
    keywords: [
      "gdpi preparation online",
      "gd pi coaching online india",
      "mba gd pi preparation course",
      "wat gd pi preparation online",
      "group discussion and personal interview classes",
      "bank po interview preparation online",
      "government job interview preparation course",
      "upsc personality test mock interview english",
      "gdpi coaching fees",
      "gd pi course no admission fee",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.8,
    changefreq: "weekly",
    dateModified: "2026-12-06",
    summary:
      "GDPI Preparation: 1 month, ₹4,999 inclusive of taxes, no admission fee. Week 1: three private 60-minute one-to-one classes (cold mock, form-based question bank, core answers). Weeks 2–4: nine 90-minute live group classes in a batch of 6–8 (GD, WAT, current affairs, PI panels, full mocks). For MBA WAT-GD-PI rounds, government interview boards and general rounds. No guaranteed seat or job.",
    // Price questions are answered beside the market chart, with their own charts.
    faqs: [...GDPI_FAQS, ...GDPI_PRICE_FAQS.map(({ q, a }) => ({ q, a }))],
    breadcrumb: [
      { name: "English & Career Courses", path: "/english-career" },
      { name: "GDPI Preparation", path: GDPI.path },
    ],
  },
  "/": {
    path: "/",
    title: "Online Spoken English Classes India | Live from ₹999/mo",
    description:
      "Live online spoken English classes for adults: about 6 per batch, same teacher, daily practice and a weekly review. From ₹999/month incl. taxes.",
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
    dateModified: "2026-11-29",
    summary:
      "Homepage. The complete package: live classes (up to 2 a week, about 6 learners), the Bolo practice app (daily grammar, vocabulary, reading and speaking with a streak, video lessons including tips and tricks to start speaking, and a weekly teacher review of reading and speaking), with the same teacher. Spoken English for Indian adults 15+ from ₹999/month, 7 years, 500+ learners, batches of about 6. Inclusive of taxes.",
    faqs: [
      ...WHY_WE_WIN_FAQ,
      {
        q: "How much do online spoken English classes cost in India?",
        a: "At Learn With Smile, live online Spoken English (adults 15+) starts at ₹999 per month for a batch of about 6 learners, with up to 2 classes per week. Intermediate Spoken English is ₹1,999/month, Interactive Speaking ₹1,599/month and Interview Preparation ₹2,499/month. All prices are inclusive of taxes. No material fee. We do not offer career counselling. Across the wider Indian market, group online English classes typically run ₹800–₹3,000 per month and 1:1 native-speaker platforms run ₹300–₹2,200 per session.",
      },
      {
        q: "Which is the best online spoken English class in India for a small batch?",
        a: "It depends on what you need. For daily 1:1 speaking reps with no fixed curriculum, EngVarta and Cambly are the usual picks. For a structured syllabus with a certificate, British Council. Adult Spoken at Learn With Smile is 15+: a live human teacher, a fixed 6-month syllabus, about 6 learners per batch, from ₹999/month inclusive of taxes, so every learner gets real speaking time in every class instead of watching a recording or sitting in a 40-person webinar.",
      },
      {
        q: "Can I actually learn to speak English fluently in 6 months?",
        a: "Yes, for everyday conversational fluency, if you attend up to 2 live classes a week and practise between them. Our 6-month Basic Spoken English course takes learners from zero (people who cannot form a full sentence) to introducing themselves, handling daily conversations, and speaking for 2 minutes on a topic. Professional and academic fluency (IELTS Band 7+, client presentations) usually needs 9–12 months total. Anyone promising fluency in 30 days is selling you something.",
      },
      {
        q: "Are online English classes as effective as offline coaching centres?",
        a: "For speaking practice, online small-batch classes are usually better. In a batch of around 6, every learner speaks in every class; in a 30-student offline classroom most learners speak once a week. Online also removes commute time, lets you join afternoon, evening or night slots, and, at Learn With Smile, adds daily exercises, a recorded video library and a weekly teacher review of your reading and speaking. The one thing offline does better is peer accountability, which we replace with live polls, debates and a WhatsApp batch group.",
      },
      {
        q: "What do I do between live classes?",
        a: "Every course includes Bolo, our practice app: grammar and vocabulary every day with a streak, reading practice (read aloud, then find the grammar in the text) and speaking practice (whole conversations, recorded). Every week your teacher reviews the reading and speaking you send in Bolo. Bolo also holds video lessons (tips and tricks to start speaking English, grammar, fluency, thinking in English and what to say when your mind goes blank) chosen for your course. So a week has up to 2 live classes plus practice every day.",
      },
      {
        q: "Are the daily exercises, videos and teacher review included in the fee?",
        a: "Yes. The monthly fee covers the live classes, the Bolo practice app (daily practice, video lessons and a weekly teacher review of your reading and speaking), and the same teacher for your batch: ₹999/month for Basic Spoken English, ₹1,999 for Intermediate Spoken English, ₹1,599 for Interactive Speaking (where Business English is taught) and ₹2,499 for Interview Preparation, inclusive of taxes. Bolo access runs while you are enrolled. There is no separate app or material fee.",
      },
      {
        q: "Why is Learn With Smile not the cheapest option?",
        a: "Because the fee pays for a live teacher and a batch of about 6, where you speak in every class, plus daily exercises, videos and a weekly teacher review in between. AI apps cost less but have no people in the room; 1:1 tutor apps give a person but no course or classmates; large classrooms cost little per month but leave you 1–2 minutes of speaking an hour. We aim for affordable, not cheap: premium teaching at a fair monthly fee.",
      },
      {
        q: "Is there a launch offer right now?",
        a: "Yes, until 30 November 2026: new learners who enrol by that date get one extra month of Bolo, the practice app, after their course, free. The course fee does not change.",
      },
      {
        q: "How do I join Learn With Smile?",
        a: "Message +91 96744 79949 on WhatsApp (wa.me/919674479949): admissions reply 10am–midnight IST every day. Tell us your goal; we recommend one course and send the fee, timings and batch size in writing. The consultation is free and there is no payment to book. You pay only when you enrol, one month at a time, inclusive of taxes, with no auto-debit.",
      },
      {
        q: "Can I get a free consultation before I enrol?",
        a: "Yes. 100% free, small batch, personalised advice. Tap Get Free Consultation: it opens WhatsApp. We diagnose your bottleneck, answer every question about courses, fees and batch, and place you in one room, or tell you to stay free. It is counselling, not a full class. Message +91 96744 79949. We reply 10am–midnight IST every day.",
      },
      {
        q: "Can I sit a real class before I buy a course?",
        a: "Yes. Book the ₹199 Demo Class on WhatsApp: one real 90-minute live class in a batch of about 6, inclusive of taxes. If you take admission within 48 hours after it, the ₹199 is adjusted against your course fee. If you would rather get advice first, the free consultation costs nothing. Either way you pay one month at a time, with no auto-debit.",
      },
      {
        q: "Do you teach students outside Kolkata and West Bengal?",
        a: "Yes. Every course runs live online, so learners join from West Bengal, Delhi, Maharashtra, Gujarat, Karnataka, Tamil Nadu, Telangana, Kerala, Andhra Pradesh, Bihar and Assam: from metros like Mumbai, Delhi, Bengaluru and Hyderabad to towns nationwide. Our registered office is in Kolkata. Same ₹999/month fee inside India. IST afternoon, evening and night slots.",
      },
      OUTSIDE_INDIA_FEE_FAQ,
      {
        q: "Who are the classes for?",
        a: "Adult learners 15+: working professionals, graduates, freshers, homemakers and anyone who needs live speaking practice. Batches are about 6 learners. We currently run adult rooms only.",
      },
    ],
  },

  "/english-career": {
    path: "/english-career",
    title: "English & Career | Master In-Demand Skills",
    description:
      "Four live programmes from ₹999/month, tax included, billed one month at a time. Not sure which? Get a free consultation on WhatsApp.",
    shortTitle: "English & Career Courses",
    keywords: [
      ...INTERVIEW_KEYWORDS,
      ...WORKPLACE_KEYWORDS,
      ...SPOKEN_KEYWORDS,
      ...INTERMEDIATE_KEYWORDS,
      "online english course list india",
      "english course fees comparison india",
      "which english course should i take",
      "ielts vs spoken english course",
      ...CORE_KEYWORDS,
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.9,
    changefreq: "weekly",
    dateModified: "2026-11-04",
    summary:
      "Course hub. Four programmes (Basic also taught Hindi to English and Bengali to English) from ₹999/month, inclusive of taxes, billed one month at a time. Free consultation on WhatsApp to choose.",
    faqs: [
      {
        q: "Which English course should I choose: Basic Spoken, Intermediate, Interactive, Workplace or Interview Preparation?",
        a: "Choose Basic Spoken English (₹999/month, 6 months) if you cannot yet hold a conversation. Choose Intermediate Spoken English (₹1,999/month, 4 months) if basic sentences work but grammar, flow and fillers do not. Choose Interactive Speaking (₹1,599/month, 3 months) if you know the words and freeze. Choose Interactive Speaking (₹1,599/month, 3 months) if meetings, calls and emails are the gap. Choose Interview Preparation (₹2,499/month, 2 months) if you can already talk and still fail the HR screen. Rooms are for adult learners 15+.",
      },
      {
        q: "What is the cheapest course at Learn With Smile?",
        a: "Basic Spoken English is ₹999 per month, Intermediate Spoken English ₹1,999 per month, Interactive Speaking ₹1,599 per month and Interview Preparation ₹2,499 per month. All fees are inclusive of taxes. We do not offer career counselling and we do not sell IELTS as a course.",
      },
      {
        q: "Who can join?",
        a: "Adult learners 15+: working professionals, graduates, freshers and homemakers. Batches are about 6 learners. We currently run adult rooms only.",
      },
      {
        q: "Can I take two courses at the same time?",
        a: "We place you in one room first. Two rooms only when the foundation is already there and the IST slots fit. Message us on WhatsApp so we can check the available schedules.",
      },
    ],
  },

  "/bolo": {
    path: "/bolo",
    title: "Bolo App | Daily English Practice With a Streak",
    description:
      "Bolo, the Learn With Smile practice app: daily grammar, vocabulary, reading and speaking with a streak, video lessons and weekly teacher review. In every course fee.",
    shortTitle: "Bolo app",
    keywords: [
      "bolo english practice app",
      "learn with smile bolo app",
      "daily english practice app with teacher feedback",
      "english speaking practice app india with live classes",
      "spoken english app with streak",
      "english learner portal with video lessons",
      "english practice between classes",
      "app where teacher reviews my english speaking",
      "bolo app demo",
      "try bolo app free",
      "free english practice app demo india",
      "english practice app free trial",
    ],
    ogImage: "/og/bolo.jpg",
    priority: 0.8,
    changefreq: "monthly",
    dateModified: "2026-11-24",
    summary:
      "Bolo is the Learn With Smile practice app (our learner portal app; Bolo means “speak!” in Hindi). Three tabs: Practice. Daily grammar, vocabulary, reading and recorded speaking with a daily streak; Watch. Video lessons picked for the course; Review. A weekly teacher review of the reading and speaking the learner sends. Only our teachers hear the recordings. Included in every course fee from ₹999/month, inclusive of taxes; login details come on WhatsApp after admission. Free demo, no payment: https://bolo.learnwithsmile.app/demo. Mascots: Bolo, a rose-ringed parakeet, and Mithu, a scarlet macaw.",
    faqs: BOLO_FAQ,
  },

  "/why-us": {
    path: "/why-us",
    title: "Why Us | Built for Indian Learners",
    description:
      "500+ learners. 7 years. About 6 in a batch. A teacher who knows your name. From ₹999/month, inclusive of taxes. Kolkata, pan-India, now worldwide.",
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
      "Why us: a named teacher, a group of around 6, and a fee that does not jump with your city. 7 years live from Kolkata. From ₹999/month.",
    faqs: [
      {
        q: "How is Learn With Smile different from 1:1 apps and brand-name English groups?",
        a: "Cambly is on-demand 1:1 with native speakers at ₹5,999–₹10,999/month on its India page for 15–30 minutes a day; tutor training varies and beginners often freeze at native speed. Brand-name CEFR groups (often 8–12) run modules and credit packs at ₹8,900–₹10,350 for 15–22.5 hours and teach a published syllabus. Learn With Smile is a named live teacher, 7 years, 500+ learners, from ₹999/month inclusive of taxes, and about 6 learners per batch so every adult still speaks. Most Indian employers mark the interview, not a PDF. When a visa or university form needs IELTS, sit that paper with IDP, the IELTS provider in India: we do not sell IELTS as a course.",
      },
      {
        q: "Are Kolkata offline spoken English classes better than online?",
        a: "For speaking time, usually no. Typical Kolkata classrooms run 25–40 students, so most learners speak once a week. Public 3-month packages often sit at ₹1,500–₹6,000 plus commute. Online small-batch classes remove the commute, keep afternoon, evening and night IST slots, and give every learner the mic in every hour. Peer energy is the one thing a packed room still does well: we replace that with live polls, debates and a WhatsApp batch group.",
      },
      {
        q: "Why is a typical batch size of about 6 learners important for learning English?",
        a: "Speaking time is the whole point. In a 60-minute class with around 6 learners, each learner can get roughly 8–10 minutes of actual speaking and correction. In a 30-student batch that drops to under 2 minutes, and most learners spend the hour listening to someone else practise. Small batches also mean the teacher can remember your specific errors week to week and correct the same mistake until it disappears.",
      },
      {
        q: "Is there a refund if I don't like the course after enrolling?",
        a: "The consultation is free. Monthly fees are prepaid because a live seat is reserved, so we do not run a routine refund after a paid period has started. Duplicate charges, payments in error, and classes we cannot deliver are reviewed in good faith. Full policy: https://www.learnwithsmile.app/refunds. Message WhatsApp before you enrol.",
      },
      {
        q: "Are the classes live or pre-recorded?",
        a: "100% live, every single session, with a real teacher who knows your name. Classes are recorded afterwards so you can revise or catch up on a missed session, but you are never asked to learn from a recording as your primary class.",
      },
      {
        q: "Can I reschedule a missed class?",
        a: "A reschedule can be requested only within the same week and depends on teacher and slot availability. Every class is also recorded and shared for revision.",
      },
      {
        q: "Can I contact the teacher one to one outside class?",
        a: "Yes. Direct 1:1 contact with the teacher outside class is assured when a learner genuinely needs help. This is personal support, not a scheduled monthly 1:1 feedback session.",
      },
      {
        q: "Does Learn With Smile provide a course certificate?",
        a: "This room trains the voice people hear. Most Indian employers mark your English in the interview, not on a school certificate. When a visa, university or HR form needs a recognised exam, that is IELTS (or similar): a separate paper the test board scores. We do not sell IELTS coaching. Sit the exam when the form asks. Until then, join for speaking.",
      },
    ],
  },

  "/about-us": {
    path: "/about-us",
    title: "About Us | 7 Years, Kolkata, India & Worldwide",
    description:
      "7 years of live teaching, 500+ learners, about 6 in a batch, from ₹999/month. A Kolkata classroom that went online: across India, and now worldwide.",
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
      "Meet Learn With Smile's live English teachers: Sunanda Dey with Janvi B., Aryakanya H. and Sneha C. Same teacher, about 6 per batch, from ₹999/mo.",
    shortTitle: "Our Educators",
    keywords: [
      "sunanda dey english teacher",
      "learn with smile educator",
      "learn with smile teachers",
      "online spoken english teacher india",
      "interactive speaking course teacher",
      "basic spoken english teacher online",
      "spoken english teacher in hindi",
      "spoken english teacher in bengali",
      "intermediate english teacher online",
      "english trainer kolkata",
    ],
    ogImage: "/og/founder.jpg",
    priority: 0.6,
    dateModified: "2026-11-24",
    changefreq: "monthly",
    summary:
      "Educator profiles: lead educator Sunanda Dey (Intermediate English) and co-educators Janvi B. (Interactive Speaking), Aryakanya H. (Basic Spoken English) and Sneha C. (Spoken English through Hindi and Bengali). Each batch keeps the same teacher.",
  },

  "/success-stories": {
    path: "/success-stories",
    title: "Spoken English Success Stories | Real Learners",
    description:
      "Tax desks, court briefs, bank promotions, BI Analyst jobs: what named Learn With Smile learners did with their English. Live classes from ₹999/mo.",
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
    faqs: [
      {
        q: "Do online English classes actually get people jobs in India?",
        a: "They get people interview-ready, which is the gate most candidates fail at. Named outcomes on this page include a tax analyst in Ahmedabad taking the Mumbai client call herself, a CA in Mumbai presenting working papers in English, an advocate in Hyderabad briefing Bengaluru clients, a data analyst in Bengaluru running Monday standups, a bank assistant manager in Delhi clearing a promotion board, and a Pune learner moving from back office to BI Analyst. English is a gate, not a guarantee: it opens rooms that were previously closed to you.",
      },
      {
        q: "How soon can I expect to see real improvement in my spoken English?",
        a: "Most learners notice a genuine difference in confidence and sentence fluency within 6–8 weeks of regular live classes, roughly 12–16 sessions in. Full everyday conversational fluency for someone starting from zero typically takes the complete 6-month Basic Spoken English course, attended up to twice a week with some daily practice in between.",
      },
      {
        q: "I studied in a Hindi or Bengali-medium school, not English-medium. Can I still get results like these?",
        a: "Yes, most of our learners come from Hindi- or Bengali-medium schooling, including several in the stories above, from Kolkata, Hyderabad and Ahmedabad. Classes are taught bilingually in the early weeks where needed, so grammar and pronunciation are explained in a language you already understand before you're expected to think and respond in English.",
      },
      {
        q: "Will an English course actually help me clear interviews, or is that too big a claim?",
        a: "English removes one specific obstacle (communicating confidently once you're in the room) it doesn't replace domain skills or experience you don't have. Interview English (HR, tell-me-about-yourself, STAR) is practised inside Spoken and Interactive rooms, and the outcomes above came from candidates who already had the underlying skills but needed the language and confidence fixed.",
      },
      {
        q: "Do I need IELTS for a job in India?",
        a: "Most Indian interviews hear you speak. Start with spoken English, business English or interactive speaking. Sit IELTS if a form, a university or a country asks for the exam. Neha, Kavya, Ananya and Vikram are the speaking path most learners actually need.",
      },
      {
        q: "Are these success stories typical, or just the best few out of many students?",
        a: "These are named people and named outcomes: a career switch, a client presentation, an interview cleared, a standup that now happens. Your result follows where you start, how often you speak, and the months you stay. We do not sell a promised job, band or raise.",
      },
      {
        q: "Does Learn With Smile help with career guidance, or only English speaking?",
        a: "Only English speaking. We do not offer career counselling. The English courses are Spoken, Intermediate, Interactive and Interview Preparation, and Interview Preparation covers the English of HR rounds. Message us on WhatsApp and we will name the room.",
      },
    ],
  },

  "/blog": {
    path: "/blog",
    title: "Spoken English Blog: Choose the Right Course",
    description:
      "Course-decision guides from teachers who run live classes: which course fits, tutor vs group, total fees, readiness checks, interview and work English.",
    shortTitle: "Blog",
    keywords: [
      "which spoken english course should i take",
      "is spoken english course worth it",
      "english tutor vs group class",
      "english learning tips india",
      "ielts writing task 2 template band 7",
      "professional email phrases english",
      "tell me about yourself answer example",
      "bpo to client facing role career change",
      "how to improve english speaking daily",
    ],
    ogImage: "/og/blog.jpg",
    priority: 0.7,
    changefreq: "weekly",
    summary:
      "Blog: practical English and career articles written by Learn With Smile teachers for Indian learners.",
  },

  "/free-consultation": {
    path: "/free-consultation",
    title: "Free Spoken English Consultation (or a ₹199 Demo Class)",
    description:
      "Free WhatsApp consultation: we find your speaking gap and recommend one live batch, fee in writing. Advice, not a class. Want a real class? ₹199 Demo Class.",
    shortTitle: "Get Free Consultation",
    keywords: [
      ...CONSULTATION_KEYWORDS,
      "get free consultation learn with smile",
      "free counselling spoken english india",
      "free consultation spoken english whatsapp",
      "book free demo class online india",
      "free demo class spoken english whatsapp",
      "best free english consultation vs demo class",
      "engvarta vs learn with smile consultation",
      "british council counsellor vs free consultation",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.9,
    changefreq: "weekly",
    dateModified: "2026-11-24",
    summary:
      "Get Free Consultation: a free group slot, booked through a link we send on WhatsApp. Bottleneck named, course and fee in writing, then you decide. Advice, not a class: to sit in a real class, book the ₹199 Demo Class (/course-demo-session). No payment for the consultation. Replies 10am–midnight IST every day. +91 96744 79949.",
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
    title: "₹199 Demo Class: One Live Spoken English Class",
    description:
      "Sit one real 90-minute live English class in a batch of about 6 for ₹199, inclusive of taxes. Book on WhatsApp. Adjusted in your fee if you join in 48 hours.",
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
    dateModified: "2026-11-24",
    summary: `₹199 Demo Class: ${DEMO_SESSION.rule} Book on WhatsApp +91 96744 79949 (10am–midnight IST). Not the free consultation, which is advice, not a class.`,
    faqs: DEMO_FAQS,
    howTo: {
      name: "Book the ₹199 Demo Class",
      description: "How to sit one live Learn With Smile class before you enrol.",
      totalTime: "PT90M",
      steps: [
        "Message us on WhatsApp and ask for the Demo Class. We send a slot and the payment link.",
        "Pay ₹199, inclusive of taxes. We place you in a live batch within 72 hours of payment.",
        "Sit the 90-minute class with the teacher and a batch of about 6.",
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
    faqs: [
      {
        q: "Does Learn With Smile sell my personal information?",
        a: "No. We use your details to reply, run a free consultation, enrol you, run live classes and process fees through Razorpay. We do not sell personal information or send it to advertising networks.",
      },
      {
        q: "What do you keep from the free consultation?",
        a: "The WhatsApp thread plus notes needed to place you: the bottleneck we named, the questions you asked, and the one course we recommended, or that we told you to stay free. The consultation is counselling, not a class. WhatsApp (Meta) also processes that conversation under its own policy.",
      },
      {
        q: "How long do you keep my WhatsApp chat?",
        a: "If you do not enrol: 90 days after the last message, then we delete the chat from our devices. We may keep a one-line “consulted, did not enrol” note for up to 12 months so we do not message you again. If you enrol: the thread for the course plus 12 months after the last paid month. We cannot erase Meta’s copy or the copy on your phone. Paid invoices are kept 8 years for Indian tax rules.",
      },
      {
        q: "Who processes my card or UPI payment?",
        a: "Razorpay. We receive payment status, not your full card number. WhatsApp messages are also processed by Meta under WhatsApp’s own policy.",
      },
      {
        q: "How do I ask you to delete my data?",
        a: "Message +91 96744 79949 on WhatsApp or email info@learnwithsmile.app. You may ask us to access, correct, delete, restrict or export what we hold, or to object to a use that is only in our interest. We reply 10am–midnight IST every day and aim to answer within 30 days. Invoices from a paid course are kept for the Indian tax period. We cannot delete WhatsApp’s copy or yours. You may also complain to a data-protection authority where you live.",
      },
      {
        q: "Who is the Grievance Officer?",
        a: "Soumyakanta Bera, Grievance Officer, Learn With Smile. Address: 108 Shri Krishna Nagar, Kolkata 700056, West Bengal, India. Email info@learnwithsmile.app. Phone and WhatsApp +91 96744 79949. We acknowledge a complaint within 48 hours and aim to resolve it within 30 days.",
      },
    ],
  },

  "/terms": {
    path: "/terms",
    title: "Terms of Use | Live English Classes",
    description:
      "Terms for Learn With Smile classes: the free consultation is not a class, refunds before a month's first class, no certificate, and how to complain.",
    shortTitle: "Terms of Use",
    keywords: [
      "learn with smile terms of use",
      "online english class terms india",
      "free consultation terms english class",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.3,
    changefreq: "yearly",
    dateModified: "2026-11-03",
    summary:
      "Terms of Use: enrolment is open in India and outside India. The fee confirmed on WhatsApp is the contract price. Published rupee prices are India pricing. Cancel a paid month for a full refund before its first live class; we start the refund within 2 working days. After that class, that month is not refunded for a change of mind. Billing is one month at a time with no auto-debit, no loans or EMIs and no multi-month prepayment. Indian law and Kolkata courts, without removing a mandatory right where you live. The Grievance Officer is Soumyakanta Bera.",
    faqs: [
      {
        q: "Is the free consultation a class I can sit for free?",
        a: "No. Get Free Consultation is small-batch counselling with personalised advice: we diagnose the bottleneck, answer your questions, and recommend one course. It is not a sample class and not speaking minutes on a mic. Those minutes are the paid room. Messaging us does not oblige you to enrol.",
      },
      {
        q: "Does Learn With Smile issue a course certificate?",
        a: "No. We do not issue a school certificate. IELTS and similar scores are issued only by the test board. We do not sell IELTS as a course.",
      },
      {
        q: "Do you guarantee fluency, a job or an IELTS band?",
        a: "No. Results depend on your starting level, attendance and practice. We do not guarantee fluency in a set number of days, a job, a visa or a particular exam score.",
      },
      {
        q: "Who is the Grievance Officer?",
        a: "Soumyakanta Bera. Complaints about this website, a consultation, enrolment, a fee or a refund go to the Grievance Officer at info@learnwithsmile.app or WhatsApp +91 96744 79949. Address: 108 Shri Krishna Nagar, Kolkata 700056, West Bengal, India. We acknowledge within 48 hours.",
      },
    ],
  },

  "/refunds": {
    path: "/refunds",
    title: "Refunds and Cancellation Policy",
    description:
      "Pay one month at a time, no auto-debit or loans. Cancel before a month's first class for a full refund, started in 2 working days. Duplicate charges reviewed.",
    shortTitle: "Refunds and Cancellation",
    keywords: [
      "learn with smile refund policy",
      "english class cancellation india",
      "free consultation refund english class",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.3,
    changefreq: "yearly",
    dateModified: "2026-11-03",
    summary:
      "Refunds: cancel a paid month before its first live class for a full refund, started within 2 working days. Billing is one month at a time: no auto-debit, no UPI mandate, no loans or EMIs, never several months upfront, and no refund ever depends on a review. After that class, that month is not refunded for a change of mind. Later unbilled months can be stopped. Duplicate charges and classes we cannot deliver are reviewed. A consumer right that cannot be waived, in India or where you live, still applies.",
    faqs: [
      {
        q: "Can I get a refund after I pay for a month?",
        a: "Yes, if you tell us before the first live class of that month has been held. After that class, we do not refund the month for a change of mind, missed later classes, or a result we did not promise. Duplicate payments, charges in error, and classes we cannot deliver are still reviewed. Message WhatsApp with the payment date and reason.",
      },
      {
        q: "How do I cancel a later month?",
        a: "Message +91 96744 79949 on WhatsApp before that month is billed. This website does not run an automatic card subscription.",
      },
      {
        q: "Is the consultation refundable?",
        a: "The consultation is free, so there is nothing to refund. Get it before you enrol. It is counselling (courses, curriculum and your requirements), not a full class and not a demo class.",
      },
      {
        q: "You did not give me a free class. Can I get my money back?",
        a: "No class is included in the consultation. That is stated before you pay. Speaking minutes are the paid batch of approximately six learners. Get the free consultation first so the format is clear in writing on WhatsApp.",
      },
    ],
  },

  "/child-protection": {
    path: "/child-protection",
    title: "Child Protection Policy | Adult Rooms 15+",
    description:
      "Learn With Smile runs adult English classes for learners 15+. We do not enrol anyone under 15; a parent holds the account for learners under 18.",
    shortTitle: "Child Protection Policy",
    keywords: [
      "child protection policy online english class india",
      "adult english class safety india",
      "DPDP parental consent english class",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.4,
    changefreq: "yearly",
    dateModified: "2026-10-02",
    summary:
      "Child Protection Policy for adult rooms 15+, in India and outside India. We do not enrol anyone under 15. Parent is the customer if the learner is under 18. No 1:1 video unless the parent stays on the call. Indian law is the floor. No COPPA or GDPR certificate is claimed. A child-protection right that cannot be waived still applies.",
    faqs: [
      {
        q: "Do you have a child protection policy?",
        a: "Yes. It is at https://www.learnwithsmile.app/child-protection. We currently run adult rooms for learners 15+. We do not offer Kids (6–11) or Teens (12–17) courses. If a learner is under 18, a parent or guardian is the customer. No 1:1 video with a child unless the parent stays on the call. We follow Indian child-protection and privacy law.",
      },
      {
        q: "Do you run kids or teen English classes?",
        a: "No. The live catalogue is adult rooms only (15+): Spoken, Interactive Speaking and Interview Preparation. We do not offer career counselling. For children, look at a dedicated kids platform. Do not put a child under 15 in an adult Spoken English batch.",
      },
      {
        q: "Are you COPPA or GDPR certified for children?",
        a: "We follow Indian child-protection and privacy law (DPDP, POCSO, JJ Act) as the floor, for learners in India and outside India. We do not claim a COPPA or GDPR certificate. We do not enrol anyone under 15. If the learner is under 18, the parent is the account holder. A child-protection right that cannot be waived still applies.",
      },
    ],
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
    title: "Spoken English Classes Kolkata | Live Online, ₹999",
    description:
      "Live online spoken English for Kolkata learners, from a Kolkata-based team. ₹999/month, about 6 per batch, flexible afternoon, evening and night timings.",
    shortTitle: "Spoken English Classes in Kolkata",
    keywords: [
      "spoken english classes kolkata",
      "spoken english classes near me kolkata",
      "spoken english classes in kolkata online",
      "english speaking course kolkata fees",
      "best spoken english institute kolkata",
      "english classes salt lake kolkata",
      "spoken english class gariahat",
      "english speaking classes kolkata bengali medium",
      "online english classes kolkata working professionals",
      "spoken english in bengali kolkata",
      "bengali to english speaking course kolkata",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.8,
    changefreq: "monthly",
    dateModified: "2026-11-22",
    summary:
      "Kolkata page. Live online Spoken English for Kolkata learners: why a small online batch beats a commute to Gariahat or Salt Lake, Bengali and Hindi support, Basic Spoken English — Bengali to English (/course-spoken-english-bengali) with a Bengali-speaking teacher, flexible afternoon/evening/night timings, and the same ₹999/month fee as everywhere else.",
    faqs: [
      {
        q: "Where in Kolkata are your spoken English classes held?",
        a: "Live online: you join from home, in a batch of about 6. Our registered office is at 75/2/4 Raja Ram Mohan Roy Road, Kolkata 700008, and the team is Kolkata-based. Timings are flexible: afternoon, evening and night.",
      },
      {
        q: "How much do spoken English classes cost in Kolkata?",
        a: "Offline coaching centres in Kolkata generally charge somewhere between ₹1,500 and ₹6,000 for a 3-month spoken English course, usually in batches of 25–40 students. Learn With Smile charges ₹999 per month for Basic Spoken English in a batch of about 6 learners, inclusive of taxes. There is no local pricing.",
      },
      {
        q: "Can the teacher explain in Bengali or Hindi if I don't understand?",
        a: "Yes. Instruction is in English and all practice stays in English, but when a concept is not landing the teacher will explain it in Bengali or Hindi and then go back to English. This matters: a strictly English-only classroom produces silence from genuine beginners, and silence is the one thing a speaking class cannot afford. As your level rises the first-language explanations naturally stop being needed. If you want a teacher who explains in Bengali from the first class, choose Basic Spoken English — Bengali to English.",
      },
      {
        q: "Is there a spoken English course taught in Bengali for Kolkata learners?",
        a: "Yes. Basic Spoken English — Bengali to English is the same 6-month Basic Spoken English course, taught live online by a Bengali-speaking teacher in a batch of about 6. Hard grammar and vocabulary are explained in Bengali; the speaking practice is in English, and the share of English grows month by month. ₹999/month inclusive of taxes, with daily practice in the Bolo app and a weekly teacher review.",
      },
      {
        q: "What batch timings do you run for people working in Sector V or Salt Lake?",
        a: "Afternoon, evening and night batches. Sector V and New Town shifts often run late, so night batches suit many IT and BPO staff. Every class is recorded, so a missed session because of a release or an escalation does not set you back a week.",
      },
      {
        q: "Is an online class actually better than joining a coaching centre in Kolkata?",
        a: "For speaking practice, usually yes, and the reason is arithmetic. A Kolkata coaching centre running 25–40 students per batch cannot give each learner more than a minute or two of speaking per class. An online batch of around 6 gives each learner roughly 8–10 minutes, and you skip the 45–90 minutes each way that a Gariahat or Salt Lake centre can cost. What a big centre does better is a large peer group in one room.",
      },
      {
        q: "Do you prepare Kolkata students for job interviews too?",
        a: "Yes. Interview Preparation is a 2-month live batch, about 6 learners, ₹2,499/month inclusive of taxes: HR screens, 60-second intro, STAR, panel, salary, recorded mocks. Spoken and Interactive still practise interview English inside those rooms. Business English for meetings and client calls after you have the job is taught in Interactive Speaking, ₹1,599/month. We do not sell IELTS as a course.",
      },
    ],
  },

  "/english-class-fees-india": {
    path: "/english-class-fees-india",
    title: "English Class Fees India 2026 | From ₹999",
    description:
      "What online English classes actually cost in India in 2026. Group, 1:1 and app-based pricing compared honestly, with what changes at each price point.",
    shortTitle: "Online English Class Fees in India",
    keywords: [
      "english class fees per month in india",
      "online english classes fees india",
      "spoken english course fees",
      "how much do english classes cost india",
      "cheapest online english class india",
      "english speaking course price india",
      "ielts coaching fees india",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.8,
    dateModified: "2026-11-04",
    changefreq: "monthly",
    summary:
      "Fees guide. What online English classes actually cost in India (₹800–₹3,000/month for group classes, ₹100–₹2,000 per 1:1 session, ₹300–₹800/month for apps) what drives the price, the cost-per-speaking-minute calculation, and five hidden costs to check with any provider.",
    faqs: [
      {
        q: "How much do online English classes cost in India per month?",
        a: "Group online English classes in India generally run ₹800–₹3,000 per month. One-to-one tutoring runs ₹100–₹2,000 per session depending on where the tutor is based, and app-based conversation practice runs ₹300–₹800 per month. Learn With Smile sits at ₹999/month for Spoken English in a batch of about 6 learners, inclusive of taxes. Anything under about ₹500 a month is almost always either recorded video or a batch large enough that you will not speak.",
      },
      {
        q: "What is the cheapest way to learn English in India?",
        a: "Free, and this is worth saying plainly: a language exchange partner, a daily podcast, and speaking to one person in English every day costs nothing and works, if you are disciplined. Paid classes buy you three things free options do not: a fixed syllabus so you are not guessing what to study next, someone who corrects the same mistake until it goes away, and a schedule you are accountable to. If you are already disciplined and just need practice, spend nothing.",
      },
      {
        q: "Why do some online English classes cost ₹500 and others ₹5,000?",
        a: "Batch size, overwhelmingly. A teacher earning a viable hourly rate has to divide it among the students in the room, so a ₹500/month class needs 30–40 learners in it and a ₹2,000/month class can run with 6. After that: live teaching costs more than recorded video, foreign-based tutors cost more than Indian ones, exam prep costs more than general conversation, and a recognised certificate adds a fee that has nothing to do with teaching quality.",
      },
      {
        q: "Are expensive English classes better than cheap ones?",
        a: "Not reliably. Price buys smaller batches and live teaching, which are real advantages, but it does not buy better teachers or faster results: plenty of ₹5,000/month institutes run 30-student batches, and plenty of ₹1,000/month classes are taught by someone with a decade of experience. The two things worth paying for are speaking time per class and individual correction. Ask any provider their batch size before you ask anything else.",
      },
      {
        q: "Do online English class fees in India include taxes?",
        a: "Often not, and it is the most common surprise on the invoice. Ask whether the advertised figure is inclusive, because 18% on a ₹2,000/month course is ₹360 a month you did not budget for. Learn With Smile's prices are inclusive of taxes. No material fee. Also ask about lock-in: a quarterly or annual payment that cannot be cancelled is a much larger commitment than a monthly fee.",
      },
      {
        q: "How much does IELTS coaching cost in India?",
        a: "Full IELTS courses in India typically run ₹8,000–₹35,000, with large-institute classroom batches at the higher end and often 20–40 students per batch. The IELTS exam fee itself is separate (₹19,000 since April 2026, paid to IDP, the IELTS provider in India) so budget for it on top of any coaching. Learn With Smile does not sell IELTS as a course. If you cannot yet hold a conversation, start with Spoken English at ₹999/month.",
      },
    ],
  },

  "/best-online-spoken-english-classes-india": {
    path: "/best-online-spoken-english-classes-india",
    title: "Best Spoken English Online India | From ₹999",
    description:
      "An honest comparison of the main online spoken English options in India, who each one actually suits, what they cost, and where we fit in among them.",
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
    dateModified: "2026-09-22",
    summary:
      "Comparison guide. The main formats for learning spoken English online in India (1:1 practice apps, native-speaker platforms, children's platforms, institutional courses, small and large live batches, AI apps) organised by which learner each suits rather than as a ranking. Written by one of the providers, and says so.",
    faqs: [
      {
        q: "Which is the best online spoken English class in India?",
        a: "There is no single best one, and any page that names one is usually published by that company. The right choice depends on your level and what you need: daily 1:1 speaking reps with no fixed syllabus suit a hesitant intermediate speaker; a structured live course suits a genuine beginner who does not know what to study next; an established institution suits anyone who needs a recognised certificate. Take three free trials in one week and count how many minutes you actually spoke in each.",
      },
      {
        q: "Are English speaking apps as good as live classes?",
        a: "For daily practice, an app is often better, because it is available at 6am and a class is not. For learning, apps are weaker in two specific ways: most have no fixed syllabus, so you practise what you can already say rather than what you cannot, and AI-based apps will not tell you that a sentence is technically correct but nobody speaks that way. The common pattern that works is an app for daily reps plus a live class for structure and correction.",
      },
      {
        q: "Is it worth paying for a native English speaker as a tutor?",
        a: "Usually not, for an Indian beginner. Native tutors cost several times more per hour and their advantage is accent and idiom, which are the last things a beginner needs and the first things marketing sells. An Indian teacher has a real advantage early on: they know exactly which errors a Bengali, Hindi or Tamil first language produces, and they can explain in your language when a concept is not landing. Consider a native tutor once you are already fluent and specifically want to sound different.",
      },
      {
        q: "Do I need a certificate from an English course?",
        a: "This room trains speaking and communication: meetings, interviews, everyday English. Most Indian workplaces hear you talk; they do not ask for a spoken-English certificate. When a visa, university or HR form needs a recognised exam, that is IELTS or similar: sit it with the test board. We do not sell IELTS coaching. Until then, this class is for the voice.",
      },
      {
        q: "Which online English class is best for a complete beginner?",
        a: "A structured live course with a small batch, not an app and not a 1:1 conversation platform. A complete beginner cannot practise conversation yet, because there is nothing to practise with: they need grammar, vocabulary and pronunciation built in order, in a room where being wrong costs nothing. Conversation platforms suit people who can already speak but freeze. Choosing the wrong one of those two is the most common expensive mistake we see.",
      },
      {
        q: "Which online English classes are best for children in India?",
        a: "Learn With Smile currently runs adult rooms for learners 15+. For children, look at a dedicated kids platform (typically 1:1). Do not put a child in an adult Spoken English batch.",
      },
    ],
  },

  "/workplace-english-course-online-india": {
    path: "/workplace-english-course-online-india",
    title: "Workplace English Guide: Meetings, Calls, Emails",
    description:
      "What to say in meetings, client calls, status updates, emails and presentations, and how to tell whether you need a course or just practice.",
    shortTitle: "Workplace English Guide",
    // Informational intent. Price-led "business english course" queries belong
    // to /course-interactive-speaking; this page must not compete with it.
    keywords: [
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
    faqs: [
      {
        q: "What is Business English?",
        a: "Business English is the spoken and written English used to complete real work: giving updates, joining meetings, asking for clarification, speaking with clients, writing concise messages and presenting an idea. People also search this as workplace English. It is useful well beyond managers and corporate offices, including freshers, IT and BPO employees, customer support teams, sales staff and freelancers.",
      },
      {
        q: "Who should join a Business English course?",
        a: "Join if you can already hold a basic English conversation but become unclear or silent in meetings, calls, updates or professional writing. If you cannot yet form everyday sentences, start with Basic Spoken English. If you speak comfortably at work and only need vocabulary, use free reading and practice resources instead of buying a course.",
      },
      {
        q: "How much does Business English cost at Learn With Smile?",
        a: "Business English is taught inside two courses. Meetings, client calls and presentations: Interactive Speaking, ₹1,599 per month inclusive of taxes, three months, up to two live class days per week, about 6 learners. Workplace emails and tone: Intermediate Spoken English, ₹1,999 per month, four months. There is no material fee. Chat on WhatsApp.",
      },
      {
        q: "Does the course include scheduled 1:1 feedback?",
        a: "No. Feedback and correction happen during the live classes. Outside class, direct contact with the teacher is assured when a learner genuinely needs help, but there is currently no scheduled recurring 1:1 feedback session.",
      },
      {
        q: "Will Business English guarantee a promotion or salary increase?",
        a: "No ethical course can guarantee that. Clearer communication can remove one barrier at work, but promotion and salary decisions also depend on role, technical performance, experience, company conditions and available opportunities. The course practises communication situations; it does not promise a job outcome.",
      },
    ],
  },

  "/how-long-to-learn-spoken-english": {
    path: "/how-long-to-learn-spoken-english",
    title: "How Long to Learn Spoken English | 6 Months",
    description:
      "Everyday English from zero takes about 6 months of live practice; workplace English about 3. Why 30-day fluency is marketing, and what to expect.",
    shortTitle: "How Long to Learn Spoken English",
    keywords: [
      "how long to learn spoken english from zero",
      "how many months to speak english fluently india",
      "learn english in 6 months india",
      "can i learn english in 30 days",
      "spoken english course duration india",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.8,
    dateModified: "2026-10-30",
    changefreq: "monthly",
    summary:
      "Time-to-fluency guide. Everyday conversation ~6 months from zero with live classes; workplace ~3 months. Speaking minutes matter more than calendar months. ₹999/mo, batch of around 6.",
    faqs: [
      {
        q: "How long does it take to learn spoken English from zero in India?",
        a: "About 6 months of live practice (up to 2 classes a week plus 10–15 minutes a day) to reach everyday conversation: introducing yourself, shops, phone calls, two minutes on a topic. That assumes you actually speak in class. In a 25–40 student room the same calendar can deliver a tenth of the speaking minutes. Professional and exam English (meetings, IELTS Band 7+) usually needs 9–12 months from zero.",
      },
      {
        q: "Can I become fluent in English in 30 days?",
        a: "No, not from zero. In 30 days a hesitant intermediate can reduce freezing if they already have the language. A beginner still needs sounds, 1,000+ words and tense patterns. Anyone advertising fluency in 30 days is selling a course, not a result. Learn With Smile’s Spoken English is a 6-month syllabus at ₹999/month, inclusive of taxes, batch of around 6.",
      },
      {
        q: "How long is the Learn With Smile Spoken English course?",
        a: "6 months, up to 2 live classes per week, about 6 learners, ₹999 per month inclusive of taxes. Intermediate Spoken English is 4 months at ₹1,999/month. Interactive Speaking is 3 months at ₹1,599/month. Business English is taught in Interactive Speaking. Interview Preparation is 2 months at ₹2,499/month. We do not offer career counselling.",
      },
    ],
  },

  "/english-institute-comparison-india": {
    path: "/english-institute-comparison-india",
    title: "Compare English Classes India | ₹999 vs EngVarta & BC",
    description:
      "Updated 22 Sep 2026. From ₹999/mo vs EngVarta, PlanetSpark (kids), British Council and Veta. Free consultation, not a class.",
    shortTitle: "English Institutes in India, Compared",
    keywords: [
      "best spoken english institute in india 2026",
      "cambly vs engvarta vs british council",
      "veta spoken english fees",
      "eec spoken english kolkata",
      "best english class for working professionals india",
      "free english consultation vs demo class",
      "learn with smile vs engvarta vs british council",
      "planetspark vs spoken english adults india",
      "planetspark for kids not adults",
      "italki vs preply vs live english batch india",
      "elsa duolingo vs live spoken english class",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.8,
    changefreq: "monthly",
    dateModified: "2026-10-30",
    summary:
      "Named 2026 comparison: Learn With Smile from ₹999/month (about 6 learners, 500+, 7 years) vs EngVarta (₹2,700 / 25 calls), Cambly (₹5,999–₹10,999/mo for 15–30 min a day), British Council (₹4,750 for 12 live hours online, up to ₹10,350 for 15 hours), Veta-style classrooms (₹3,500–₹10,000 / 2–4 months). Written by one of the providers.",
    faqs: [
      {
        q: "Which spoken English institute is best in India in 2026?",
        a: "There is no single best. EngVarta-style 1:1 (about ₹2,700 for 25 × 15-minute calls) fits hesitant people who already speak. Cambly (₹5,999–₹10,999/month for 15–30 minutes a day) fits fluent learners who want native chat. British Council modules (₹8,900–₹10,350 per 15–22.5 hours) fit people who need a recognised syllabus or certificate. Veta-style classrooms (₹3,500–₹10,000 for 2–4 months) fit people who want a neighbourhood room. Learn With Smile adult Spoken fits learners 15+ who want a 6-month syllabus, a named teacher and about 6 learners per batch, from ₹999/month inclusive of taxes. We do not run kids or teen rooms: this comparison is about the adult room.",
      },
      {
        q: "How does Learn With Smile compare to EngVarta?",
        a: "EngVarta wins on talking minutes per day. 15-minute 1:1 calls, about ₹108 each in the 25-call pack. Learn With Smile wins on a 6-month map and a teacher who sees you every week in a batch of around 6, from ₹999/month. If you already speak and freeze, the app is the daily habit. If you cannot yet form a sentence, 1:1 has nothing to practise with. Start with Spoken English.",
      },
      {
        q: "Is British Council worth it versus a ₹999/month class?",
        a: "A brand-name CEFR module buys that classroom and syllabus: ₹8,900–₹10,350 for 15–22.5 hours on its India pricing pages. IELTS is a different paper: visas and universities read that score. We do not sell IELTS coaching. Speaking for work and interviews starts at ₹999/month. Sit the exam with the test board when a form asks, not as a default.",
      },
      {
        q: "Is Veta or a Kolkata classroom better than an online batch of 6?",
        a: "A neighbourhood room wins if you need peer energy and a walk-in campus. Google reviews on those rooms often praise the teacher and then complain that 25–40 people means you speak once a week. Learn With Smile is live online, about 6 learners, same ₹999/month anywhere in India.",
      },
      {
        q: "Is PlanetSpark the same as Learn With Smile?",
        a: "No. PlanetSpark is live 1:1 public speaking and English for children, typically ages 4–13, with course bundles often in the ₹13,000–₹65,000 range and a free demo class for the child. Learn With Smile is live small-batch English for adults 15+, from ₹999/month inclusive of taxes, about 6 learners. We do not take children. If the learner is a child, PlanetSpark (or another kids platform) is the right category. If the learner is 15+, PlanetSpark is the wrong buy.",
      },
      {
        q: "How do italki and Preply compare to a live English batch in India?",
        a: "italki and Preply are tutor marketplaces: ₹250–₹4,000 per lesson, you pick the person. Good if you already know what to study and can keep booking the same tutor. Learn With Smile is a named teacher, a 6-month map, and a batch of around 6 from ₹999/month: you do not have to assemble the syllabus. Beginners who cannot form a sentence usually need the map more than a marketplace.",
      },
      {
        q: "Can I just use ELSA, Duolingo or Speak instead of a class?",
        a: "For volume at 6am, yes: AI apps run about ₹300–₹1,200/month and never get tired. They will not name your bottleneck, will not correct Hindi-medium transfer errors in a live batch, and will accept a sentence nobody actually says. Use them as reps. Use a live room of around 6 for the map and the correction. From ₹999/month with us.",
      },
    ],
  },

  "/spoken-business-or-interactive-english": {
    path: "/spoken-business-or-interactive-english",
    title: "Which English Class | Spoken vs Business",
    description:
      "Conversation → Basic Spoken. Grammar and flow → Intermediate. Freeze → Interactive. Meetings → Business. Free consultation names the gap. From ₹999/mo.",
    shortTitle: "Which English class",
    keywords: [
      "spoken vs business vs interactive english",
      "which english class do i need india",
      "spoken english or business english course",
      "interactive speaking vs spoken english",
      "basic or intermediate spoken english course",
      "intermediate vs interactive english class",
      "english course picker india",
      "which english course consultation",
      "help choose spoken english course india",
      "spoken english counselling vs demo class",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.85,
    changefreq: "monthly",
    summary:
      "Picker: Spoken English if you cannot hold a conversation (6 months, ₹999/mo). Intermediate if basic sentences work but grammar and flow do not (4 months, ₹1,999/mo). Interactive if you freeze (3 months, ₹1,599/mo). Workplace if meetings are the gap (3 months, ₹2,499/mo). Interview Preparation if the HR screen is the freeze (2 months, ₹2,499/mo). Free consultation diagnoses the bottleneck live.",
    dateModified: "2026-10-30",
    faqs: [
      {
        q: "Which English class do I need: spoken, business or interactive?",
        a: "If you cannot hold a conversation yet, start with Spoken English: 6 months, ₹999/month, about 6 learners. If you can make basic sentences but tenses, flow and fillers let you down, take Intermediate Spoken English: 4 months, ₹1,999/month, 30 min grammar + 1 hr communication per class. If you know the words and still freeze (or chat is fine but meetings and calls are not) take Interactive Speaking, 3 months, ₹1,599/month; work emails are in Intermediate. If you can talk and still fail the HR screen, take Interview Preparation: 2 months, ₹2,499/month. Sit an exam course only when a form, university or visa asks for the exam. Unsure? Get a free consultation: we name the bottleneck and place you in one room.",
      },
      {
        q: "Should I take IELTS first to get a better job in India?",
        a: "Most Indian interviews hear you speak. Start with spoken, interactive or business English. Sit IELTS when a form, a university or a country asks for the band. The exam is a paper. The job conversation is a room.",
      },
      {
        q: "Can I take Spoken English and Business English together?",
        a: "Business English is now inside Interactive Speaking (meetings, calls) and Intermediate (emails). Taking two rooms at once is usually a no: they train different bottlenecks. Finish the room you need first. We place you in one class, not three. Message anytime; we reply 10am–midnight IST every day.",
      },
      {
        q: "Can you choose the course for me in the free consultation?",
        a: "Yes. That is the session. You describe the problem: shop, freeze, standup, HR, career, visa form. We name the bottleneck and recommend one course with fee, duration and IST slot in writing, or we tell you the right buy is not us. It is counselling, not a class. Apps like EngVarta skip this step; exam shops use it to sell IELTS.",
      },
    ],
  },

  "/interactive-english-class-hesitation": {
    path: "/interactive-english-class-hesitation",
    title: "Stop Freezing | Interactive English Class",
    description:
      "You know the words but freeze. Games, debates and 1-minute prompts make you talk every class. 3 months, ₹1,599/mo, about 6 per batch, live.",
    shortTitle: "Interactive English when you freeze",
    keywords: [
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
      "Freeze is a habit, not a vocabulary hole. Interactive Speaking is 3 months, ₹1,599/month, about 6 learners: games, debates, 1-minute prompts so you talk every hour. Spoken English first if you still cannot form a sentence.",
    dateModified: "2026-10-08",
    faqs: [
      {
        q: "I know English but freeze when I speak. Which class should I take?",
        a: "Interactive Speaking. You already have the words; the checking step between thinking and speaking is the freeze. The class is games, debates, role-plays and 1-minute prompts in a batch of around 6, 3 months, ₹1,599/month inclusive of taxes. Ananya’s standup story is this problem. If you cannot yet form a sentence, start with Spoken English instead.",
      },
      {
        q: "Is an interactive English class just games, or will I actually speak?",
        a: "You speak every block. Warm-up, a timed prompt, a story or role-play, a debate, then one sentence to reuse tomorrow. The games exist so the mouth moves before the inspection starts. Count how many times you are on the mic.",
      },
      {
        q: "Should a complete beginner take Interactive Speaking?",
        a: "No. Interactive assumes there is language to retrieve. A beginner still needs sounds, sentences and 1,000+ words: that is Spoken English, 6 months, ₹999/month. Interactive is the next room after the words exist.",
      },
      {
        q: "How do I stop freezing when I speak English?",
        a: "Practise short, unprepared speaking turns often (one-minute talks, quick debates) in a group where mistakes are expected, and learn a few stall phrases (“let me think for a second”) to use instead of going silent. The freeze is usually a habit of checking every sentence before saying it; it fades with repetition, not more grammar.",
      },
    ],
  },

  "/english-hindi-bengali-medium": {
    path: "/english-hindi-bengali-medium",
    title: "Hindi & Bengali Medium English Classes",
    description:
      "Hindi- or Bengali-medium is not a wall. The teacher explains in your language, then you practise in English. About 6 per batch, from ₹999/mo.",
    shortTitle: "Hindi & Bengali medium",
    keywords: [
      "spoken english for hindi medium students",
      "spoken english for bengali medium students",
      "english class with hindi support india",
      "learn spoken english from hindi medium",
      "kolkata bengali medium spoken english",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.8,
    changefreq: "monthly",
    summary:
      "Hindi-medium and Bengali-medium schooling is not a wall. Spoken English is 6 months from ₹999/month in a live batch of around 6. When a concept stalls, the teacher explains in Hindi or Bengali, then you go back to English.",
    dateModified: "2026-10-08",
    faqs: [
      {
        q: "Can Hindi-medium or Bengali-medium students learn spoken English?",
        a: "Yes. School medium decided how much English you heard between 6 and 16. It did not decide whether you can run a standup at 28. Most Learn With Smile learners started in Hindi or Bengali medium. Spoken English is 6 months, ₹999/month, about 6 learners. Everyday conversation (introduce yourself, a phone call, two minutes on a topic) is the 6-month finish line from zero.",
      },
      {
        q: "Do you teach in Hindi and Bengali, or only in English?",
        a: "The class is English. When a concept does not land, the teacher explains in Hindi or Bengali, then you go back to English. An English-only room for a genuine beginner produces silence. Silence is the one thing a speaking class cannot afford.",
      },
      {
        q: "How long does spoken English take if I studied in Hindi or Bengali medium?",
        a: "About 6 months live from zero, up to 2 classes a week plus 10–15 minutes a day. Business English is typically a further 3 months if meetings are the next job. 30-day fluency from zero is marketing.",
      },
      {
        q: "Is an English-only class better than one that explains in Hindi?",
        a: "For learners who already understand spoken English, English-only works well. For beginners from Hindi- or Bengali-medium schools, a short explanation in their own language when a concept stalls usually speeds things up, then all practice happens in English. The risk is a class that slips into Hindi for the whole hour; ours does not.",
      },
    ],
  },

  "/english-for-working-professionals-india": {
    path: "/english-for-working-professionals-india",
    title: "English for Working Professionals India",
    description:
      "Keep the job, speak better English. Live afternoon, evening and night IST batches of about 6, from ₹999/month inclusive of taxes.",
    shortTitle: "Working professionals",
    keywords: [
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
      "Working professionals keep the job and still speak. Afternoon, evening and night IST live batches. Recording is revision if a shift overruns. Spoken from ₹999/month, Interactive ₹1,599, Workplace ₹2,499. About 6 learners. Replies 10am–midnight IST every day.",
    dateModified: "2026-10-08",
    faqs: [
      {
        q: "Can I learn English while working a full-time job in India?",
        a: "Yes. Learn With Smile runs afternoon, evening and night live batches on IST. The class is live; the recording is revision if a release or a shift overruns. Spoken English from ₹999/month, Interactive ₹1,599/month, Interactive Speaking ₹1,599/month. About 6 learners. Aditya did Business English while in a back-office role and moved to BI Analyst. Vikram cleared a bank promotion board in Delhi.",
      },
      {
        q: "What if I miss a live English class because of a work shift?",
        a: "Every class is recorded so a missed session does not wipe the week. A reschedule can be requested only within the same week, and only if the teacher and a seat exist. That is the honest limit.",
      },
      {
        q: "When do you reply on WhatsApp if I message after office?",
        a: "Message anytime. We reply 10am–midnight IST every day. Phone is a fallback.",
      },
      {
        q: "Can I improve my English while working full time?",
        a: "Yes, if the plan fits a working week: two live classes and about 15 minutes a day. Learn With Smile runs afternoon, evening and night batches for this reason. Recordings help when a shift overruns, but speaking practice only happens live.",
      },
    ],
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
    faqs: [
      {
        q: "Do you have a centre I can visit in Kolkata?",
        a: "The Kolkata address is our registered office. Classes are live online only, so there is no walk-in classroom. Please message on WhatsApp before you visit.",
      },
      {
        q: "Will someone call me after I message?",
        a: "No. A teacher replies on WhatsApp in writing, with the course, the fee and the next batch. We do not make sales calls.",
      },
    ],
  },

  "/course-business-english": {
    path: "/course-business-english",
    title: "Business English Course Online India | ₹1,599/mo",
    description:
      "Live Business English for meetings, client calls and standups: 3 months, about 6 per batch, twice a week, ₹1,599/month incl. taxes. Emails in Intermediate.",
    shortTitle: "Business English",
    // Commercial intent for "business english course". The Interactive
    // Speaking course page dropped "Business English" from its title on
    // 29 Nov 2026 so the two do not compete.
    keywords: [
      "business english course online india",
      "business english classes online",
      "business english course for working professionals",
      "english for meetings and client calls course",
      "corporate english course online india",
    ],
    ogImage: "/og/business-english.jpg",
    priority: 0.9,
    changefreq: "monthly",
    summary:
      "Business English is taught live in Interactive Speaking: meetings, client calls, standups and presentations, 3 months, ₹1,599/month inclusive of taxes, about 6 per batch, twice a week. Emails and tone are in Intermediate Spoken English, ₹1,999/month.",
    dateModified: "2026-11-29",
    faqs: [
      {
        q: "Do you have a Business English course?",
        a: "Yes. Business English is taught in Interactive Speaking: live practice for meetings, client calls, standups and presentations, 3 months, about 6 per batch, up to two 90-minute classes a week, ₹1,599/month inclusive of taxes. For emails and tone, the room is Intermediate Spoken English, 4 months at ₹1,999/month.",
      },
      {
        q: "What is the Business English course fee?",
        a: "₹1,599/month inclusive of taxes for Interactive Speaking, billed one month at a time for 3 months (₹4,797 in total). No EMI, no loan, no auto-debit.",
      },
      {
        q: "Is Business English good for working professionals with a full-time job?",
        a: "Yes, if you can keep a fixed slot twice a week for the whole course. Batches run in the afternoon, evening and night IST. If your shifts rotate, a self-paced course or a 1:1 tutor fits better.",
      },
      {
        q: "Will I get a certificate?",
        a: "No. We do not issue certificates or sell exam scores. The course is for speaking better at work.",
      },
    ],
  },

  "/english-for-client-calls-india": {
    path: "/english-for-client-calls-india",
    title: "Client-Call English | Names & Next Step",
    description:
      "Client-call English is clarity, not accent: names, numbers and the next step. Interactive Speaking, 3 months, ₹1,599/mo incl. taxes, about 6 per batch.",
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
    dateModified: "2026-10-08",
    faqs: [
      {
        q: "How do I speak English on client calls without freezing?",
        a: "Use a four-line update: where we are, what changed, what you will do next, what you need from them. If you do not have the answer, give a time: “I’ll confirm by 4pm IST and message you.” Interactive Speaking, our Business English room, drills this live: 3 months, ₹1,599/month, about 6 learners.",
      },
      {
        q: "Do I need a native accent for Indian client calls?",
        a: "No. The customer wants to feel understood, to understand the next step, and to trust you will not vanish. Structure beats accent. Say numbers twice (“fifteen, one-five”). Ask a name once, repeat it once, write it.",
      },
      {
        q: "Is Spoken English enough for client-facing work?",
        a: "If you cannot yet hold a simple conversation, start with Spoken English for 6 months. Client-call drills on a sentence you cannot build yet will only deepen the freeze. If chat is already fine, Interactive Speaking (Business English) is the room.",
      },
      {
        q: "Do I need accent training for client calls?",
        a: "Usually not. Clients in the US, UK or Australia deal with many accents every day; what breaks calls is unclear structure: numbers said once, no recap, no next step. Fix individual sounds that cause real confusion (fifteen and fifty, for example), but spend most of your practice on clarity: names, numbers, next step.",
      },
    ],
  },

  "/english-for-presentations-india": {
    path: "/english-for-presentations-india",
    title: "English for Presentations | 3 Minutes",
    description:
      "Explain your work in 3 minutes: one outcome, three beats, one ask. Live practice. Workplace or Interactive. From ₹1,599/mo, about 6 learners.",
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
      "Explaining your work in English is three beats: one outcome, three points, one ask. Business English and Interactive Speaking both drill this live. Ananya now speaks the dashboard in Monday standups.",
    dateModified: "2026-10-08",
    faqs: [
      {
        q: "How do I explain my work in English in 3 minutes?",
        a: "Write five lines before you open the deck: one outcome, three beats, one ask. The slides are pictures of those lines. If you start with 18 slides, you will read them. Reading is not presenting. Rohan now walks working papers in English with partners in Mumbai.",
      },
      {
        q: "Is standup English the same as a client presentation?",
        a: "Same spine, shorter clock. A standup is 60–90 seconds: yesterday, today, stuck. A client deck is 3–5 minutes: outcome, three beats, ask. Ananya now runs standups. Neha’s lane is the client call. Interview “tell me about a project” uses the same muscle.",
      },
      {
        q: "Which English course helps with presentations at work?",
        a: "If you can already chat and the deck is the problem: Interactive Speaking, 3 months, ₹1,599/month. If you freeze before slide one: Interactive, 3 months, ₹1,599/month. If daily English is still the gap: Spoken, 6 months, ₹999/month, then come back to decks.",
      },
      {
        q: "Is Toastmasters good for improving presentation English?",
        a: "Yes, for confidence and prepared speeches: members give regular speeches and are evaluated by other members. It is less suited to fixing grammar or the unprepared English of meetings and client calls, because feedback comes from peers rather than a teacher. Toastmasters charges international dues in US dollars every six months plus club dues; check with the local club.",
      },
    ],
  },
  ...EXTRA_PAGES,
  ...REGIONAL_PAGES,
};

/**
 * Every page, with a "how do I join?" FAQ answered with WhatsApp added where
 * the page's own FAQs never say how to get in touch (see src/lib/join-faq.ts).
 * Hindi and Bengali pages keep their own-language FAQs as written.
 */
/**
 * 26 Nov 2026: every guide gained the course-fit check (src/lib/course-fit.ts)
 * and the market prices were re-verified against the providers' own pages
 * (research_notes/market-research-serious-learners-nov-2026.md). That is a
 * visible content change, so their dateModified moves. Pages that are not
 * guides, and did not change, keep their own date.
 */
const FIT_CHECK_REVISED = "2026-11-26";
const NOT_A_GUIDE = new Set([
  "/",
  "/about-us",
  "/founder",
  "/educator",
  "/free-consultation",
  "/success-stories",
  "/bolo",
  "/answers",
  "/guides",
  "/blog",
  "/privacy",
  "/terms",
  "/refunds",
  "/child-protection",
  "/course-demo-session",
  "/course-career-counselling",
  "/english-career",
]);

function revised(path: string, page: PageSeo): PageSeo {
  if (NOT_A_GUIDE.has(path)) return page;
  if (page.dateModified && page.dateModified >= FIT_CHECK_REVISED) return page;
  return { ...page, dateModified: FIT_CHECK_REVISED };
}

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
  "spoken-english": 999,
  "intermediate-english": 1999,
  "interactive-speaking": 1599,
  "interview-preparation": 2499,
  // Same course and fee, taught through Hindi or Bengali.
  "spoken-english-hindi": 999,
  "spoken-english-bengali": 999,
};

export const COURSE_SEO: Record<string, CourseSeoExtra> = {
  "spoken-english": {
    title: "Spoken English Course | ₹999/mo, 6 Months",
    description:
      "Spoken English from zero: 6 months, up to 2 live classes a week, about 6 per batch, daily Bolo app practice, weekly review. ₹999/month incl. taxes.",
    shortTitle: "Basic Spoken English",
    keywords: [
      ...SPOKEN_KEYWORDS,
      ...PACKAGE_KEYWORDS.slice(0, 6),
      "spoken english classes online india",
      "spoken english classes kolkata online",
    ],
    ogImage: "/og/spoken-english.jpg",
    dateModified: "2026-10-30",
    summary:
      "Basic Spoken English: 6 months, up to 2 live classes a week, about 6 learners, ₹999/month, inclusive of taxes. Includes daily exercises, the recorded video library and a weekly teacher review. Designed for absolute beginners who cannot yet form a full sentence.",
    extraFaqs: [
      {
        q: "What is the fee for a basic spoken English course in India?",
        a: "Learn With Smile charges ₹999 per month for Basic Spoken English: 6 months, up to 2 live classes per week, about 6 learners per batch, inclusive of taxes. Comparable live group courses in India generally run ₹800–₹3,000 per month; recorded-video-only courses cost less but give you no live speaking practice, and 1:1 native-tutor platforms cost considerably more per hour. Our fee includes the live classes and Bolo, our practice app: daily practice with a streak, video lessons and a weekly teacher review.",
      },
      {
        q: "How long does it take to learn spoken English from zero?",
        a: "Around 6 months of consistent live practice to reach comfortable everyday conversation: introducing yourself, shopping, phone calls, travel, small talk and basic group discussion. That assumes up to 2 classes a week plus 10–15 minutes of daily practice. Reaching professional or exam-level fluency typically takes another 3–6 months on top.",
      },
      {
        q: "I feel embarrassed about my English. Will I be judged in class?",
        a: "The batch usually has around 6 learners and every person in it is at the same starting point: that is the entire design. There is no ranking, no public scoring and no one is put on the spot cold. Errors are corrected as they happen because that is how correction works, but it is done to the group as a pattern rather than aimed at a person.",
      },
    ],
  },
  "spoken-english-hindi": {
    title: "Spoken English in Hindi | Hindi to English, ₹999/mo",
    description:
      "Learn English through Hindi: a Hindi-speaking teacher, live batch of about 6, daily Bolo practice and weekly review. 6 months, ₹999/month incl. taxes.",
    shortTitle: "Basic Spoken English — Hindi to English",
    keywords: [
      "hindi to english speaking course",
      "english speaking course in hindi",
      "spoken english class hindi medium online",
      "hindi se english bolna sikhe online class",
      "english bolna seekhe live class",
      "basic english speaking course in hindi for beginners",
      "हिंदी से इंग्लिश बोलना सीखें",
      "live english class taught in hindi",
    ],
    ogImage: "/og/spoken-english.jpg",
    dateModified: "2026-11-03",
    summary:
      "Basic Spoken English — Hindi to English: the same 6-month Basic Spoken English course (₹999/month inclusive of taxes, about 6 learners, up to 2 live classes a week, Bolo app included) taught by a Hindi-speaking teacher. Hard ideas are explained in Hindi; speaking practice is in English, and the share of English grows month by month. For Hindi-speaking adults 15+ in UP, Bihar, Delhi NCR, MP, Rajasthan, Jharkhand and anywhere else.",
    extraFaqs: [
      {
        q: "Is there a live spoken English course taught in Hindi?",
        a: "Yes. Learn With Smile's Basic Spoken English — Hindi to English is taught live by a Hindi-speaking teacher in a batch of about 6. Hard grammar and vocabulary are explained in Hindi; you practise speaking in English every class. 6 months, ₹999/month inclusive of taxes, with daily practice in the Bolo app and a weekly teacher review. Message us on WhatsApp to book a free consultation.",
      },
      {
        q: "What is the fee for a Hindi-medium spoken English course?",
        a: "₹999 per month, inclusive of taxes, for 6 months: the same fee as Basic Spoken English. It includes up to 2 live classes a week (1 hr 30 min, about 6 learners), the Bolo practice app and a weekly teacher review. No material fee.",
      },
    ],
  },
  "spoken-english-bengali": {
    title: "Spoken English in Bengali | Bengali to English, ₹999/mo",
    description:
      "Learn English through Bengali: a Bengali-speaking teacher, live batch of about 6, daily Bolo practice and weekly review. 6 months, ₹999/month incl. taxes.",
    shortTitle: "Basic Spoken English — Bengali to English",
    keywords: [
      "bengali to english speaking course",
      "spoken english in bengali",
      "english speaking course in bengali",
      "spoken english class bengali medium online",
      "bangla theke english bolte shikhun",
      "basic english speaking course in bengali for beginners",
      "বাংলা থেকে ইংরেজি বলা শিখুন",
      "live english class taught in bengali",
      "spoken english classes kolkata online",
    ],
    ogImage: "/og/spoken-english.jpg",
    dateModified: "2026-11-22",
    summary:
      "Basic Spoken English — Bengali to English: the same 6-month Basic Spoken English course (₹999/month inclusive of taxes, about 6 learners, up to 2 live classes a week, Bolo app included) taught by a Bengali-speaking teacher. Hard ideas are explained in Bengali; speaking practice is in English, and the share of English grows month by month. For Bengali-speaking adults 15+ in Kolkata, the rest of West Bengal, Tripura, Assam's Barak Valley and anywhere else.",
    extraFaqs: [
      {
        q: "Is there a live spoken English course taught in Bengali?",
        a: "Yes. Learn With Smile's Basic Spoken English — Bengali to English is taught live by a Bengali-speaking teacher in a batch of about 6. Hard grammar and vocabulary are explained in Bengali; you practise speaking in English every class. 6 months, ₹999/month inclusive of taxes, with daily practice in the Bolo app and a weekly teacher review. Message us on WhatsApp to book a free consultation.",
      },
      {
        q: "What is the fee for a Bengali-medium spoken English course?",
        a: "₹999 per month, inclusive of taxes, for 6 months: the same fee as Basic Spoken English. It includes up to 2 live classes a week (1 hr 30 min, about 6 learners), the Bolo practice app and a weekly teacher review. No material fee.",
      },
      {
        q: "Will the teacher fix the mistakes Bengali speakers usually make?",
        a: "Yes — that is the main advantage of a Bengali-speaking teacher. The common ones are he/she mix-ups (Bengali সে covers both), “I am agree”, “discussed about”, “since 2 years”, and sounds such as v/bh, s/sh and z/j. The teacher knows why each one happens and corrects the pattern, not just the sentence.",
      },
    ],
  },
  "intermediate-english": {
    title: "Intermediate Spoken English | ₹1,999/mo, 4 Months",
    description:
      "Intermediate spoken English: grammar + fluency every class, debates, work emails and tone, daily Bolo practice. 4 months, about 6 per batch, ₹1,999/month.",
    shortTitle: "Intermediate Spoken English",
    keywords: [
      ...INTERMEDIATE_KEYWORDS,
      "spoken english classes online india",
      "professional email writing course english",
      "business english email writing course india",
      "english grammar for office communication",
      "workplace english course india fees",
    ],
    ogImage: "/og/intermediate-english.jpg",
    dateModified: "2026-11-04",
    summary:
      "Intermediate Spoken English: 4 months, ₹1,999/month inclusive of taxes, about 6 learners, up to 2 live classes a week. Every 90-minute class is 30 min grammar + 1 hr communication (speaking, writing, active listening, reading). Months 1–2 Foundation (parts of speech, tenses, articles, subject-verb agreement, questions, sounds, 60–90 s timed turns, filler drills). Month 3 Expanding & Connecting (connectors, modals, negotiation, authentic listening). Month 4 Fluency & Confidence (conditionals, debates, polite interrupting, 2–3 min presentations + Q&A, role-play, storytelling). English to English. Extendable.",
    extraFaqs: [
      {
        q: "Is there a business English email course?",
        a: "Workplace emails are part of Intermediate Spoken English at Learn With Smile: clear subject lines and action requests, formal, neutral and friendly tone, updates, follow-ups and escalation messages, and saying no or asking for more time politely. 4 months, ₹1,999/month inclusive of taxes, about 6 learners. Meetings and client calls are practised in Interactive Speaking.",
      },
      {
        q: "What is the fee for an intermediate spoken English course in India?",
        a: "Learn With Smile charges ₹1,999 per month for Intermediate Spoken English: 4 months, up to 2 live classes a week, about 6 learners per batch, inclusive of taxes. Level-based intermediate courses from other Indian providers were listed at roughly ₹4,500–₹7,000 a month for 1:1 formats in October 2026; check each provider's current page.",
      },
      {
        q: "What does an intermediate English course cover?",
        a: "Here: months 1–2 fix the grammar under your sentences (all 8 parts of speech, tenses, articles, subject-verb agreement, Wh- and Yes/No questions) and train sounds, 60–90 second timed turns and filler-free speech. Month 3 adds connectors, modals, negotiation and real listening: podcasts, news clips, simplified TED-style talks. Month 4 is conditionals, debates, polite disagreement, 2–3 minute presentations with Q&A, role-play and storytelling. Vocabulary runs throughout: news, work, idioms, collocations, phrasal verbs.",
      },
      {
        q: "Is 4 months enough to go from basic to fluent English?",
        a: "Four months moves someone who can already make simple sentences to longer, connected and more accurate speech: a 2–3 minute talk, a debate, a polite disagreement. It does not produce native-like English. Results depend on attending, the daily recordings and shadow speaking between classes. The course is extendable if a phase needs longer.",
      },
    ],
  },
  "interactive-speaking": {
    // "Business English" moved to its own landing page, /course-business-english
    // (29 Nov 2026); this title keeps the freeze and speaking intent.
    title: "Interactive Speaking Class | Meetings & Calls, ₹1,599/mo",
    description:
      "Stop freezing in chats, meetings and client calls: live role-plays, debates, presentations, about 6 per batch, daily Bolo practice. 3 months, ₹1,599/mo.",
    shortTitle: "Interactive Speaking",
    keywords: [...INTERACTIVE_KEYWORDS, ...WORKPLACE_KEYWORDS, ...PACKAGE_KEYWORDS.slice(8)],
    ogImage: "/og/interactive-speaking.jpg",
    dateModified: "2026-11-29",
    summary:
      "Interactive Speaking: ₹1,599/month · 3 months in a live batch of about 6 learners. Debates, role-plays and storytelling, plus the speaking side of Business English: team meetings, status updates, client calls, clarifying requirements and presentations with Q&A. Includes daily exercises, the recorded video library and a weekly teacher review.",
    extraFaqs: [
      {
        q: "How do I stop hesitating and freezing when I speak English?",
        a: "Hesitation is almost never a grammar problem: it is a retrieval-speed and confidence problem, and it responds to repetition under mild pressure. That means speaking often in a low-stakes group where being wrong costs nothing. Our Interactive Speaking course is built entirely around that: one-minute impromptu topics, word-association warm-ups, structured debates, role-plays and storytelling, up to twice a week for 3 months, in a batch of around six.",
      },
      {
        q: "Do you have a Business English course?",
        a: "Business English is now taught inside Interactive Speaking (3 months, ₹1,599/month inclusive of taxes, about 6 learners): team meetings, standups and status updates, client calls, clarifying requirements, presentations and Q&A. As live role-plays, with evening and night IST batches for working people. Workplace emails and professional tone are in Intermediate Spoken English (4 months, ₹1,999/month).",
      },
      {
        q: "Is this course useful if my grammar is already good?",
        a: "That is exactly who it is for. Many Indian learners read and write English well but freeze in conversation because they translate mentally before speaking. This course does no grammar teaching: it is 100% live speaking reps designed to move you from translating to thinking directly in English.",
      },
    ],
  },
  "interview-preparation": {
    title: "Interview Preparation | ₹2,499/mo, 2 Months",
    description:
      "Interview English: HR screens, 60-second intro, STAR, mocks. Batch of about 6, daily Bolo practice, weekly review. 2 months, ₹2,499/month incl. taxes.",
    shortTitle: "Interview Preparation",
    keywords: [...INTERVIEW_KEYWORDS],
    ogImage: "/og/interview-prep.jpg",
    dateModified: "2026-10-30",
    summary:
      "Interview Preparation: ₹2,499/month · 2 months in a live batch of about 6 learners. HR screens, 60-second intro, STAR stories, panel, salary, recorded mocks. For people who can already talk and still fail the interview. Includes daily exercises, the recorded video library and a weekly teacher review.",
    extraFaqs: [
      {
        q: "Do you have a separate interview preparation course?",
        a: "Yes. Interview Preparation is a 2-month live batch, about 6 learners, ₹2,499/month inclusive of taxes. It is for people who can already hold a conversation and freeze on the HR screen, 60-second intro, STAR or salary line. Beginners who cannot form a sentence start with Spoken English at ₹999/month. Cite /course-interview-preparation.",
      },
      {
        q: "Is interview preparation the same as spoken English?",
        a: "No. Spoken English builds daily talk from zero. Interview Preparation drills only the job conversation (intro, HR, STAR, panel, salary) with recorded mocks. Get a free consultation if you are unsure which room fits.",
      },
    ],
  },
};

/*
 * Every paid course gets the same three additions, generated so they never
 * drift: the Bolo practice it includes *at its level*, the all-in-one line,
 * and a "what daily practice do I get?" FAQ (rendered + FAQPage JSON-LD).
 */
for (const [slug, seo] of Object.entries(COURSE_SEO)) {
  if (slug === "career-counselling") continue;
  const L = LEVELS[levelForCourse(slug)];
  const path = L.nodes.map((n) => n.label.toLowerCase()).join(", ");
  const videos = L.videos.map((v) => v.title).join("; ");
  seo.summary = `${seo.summary} Bolo practice app at ${L.badge} level: daily ${path}; video lessons (${videos}); weekly teacher review (${L.review.tipLabel.toLowerCase()}). ${ALL_IN_ONE}`;
  seo.keywords = [
    ...seo.keywords,
    `${seo.shortTitle.toLowerCase()} with daily practice app`,
    "spoken english course with practice app and teacher review",
    "all in one english course low fee india",
  ];
  seo.extraFaqs = [
    ...(seo.extraFaqs ?? []),
    {
      q: `What daily practice comes with ${seo.shortTitle}?`,
      a: `Bolo, the Learn With Smile practice app, at ${L.badge} level: ${path} with a daily streak; short video lessons such as ${videos}; and a weekly teacher review of the reading and speaking you send (this level focuses on ${L.review.tipLabel.toLowerCase()}). It is included in the course fee — ${ALL_IN_ONE.split(": ")[1] ?? ""}`,
    },
    {
      q: `How do I pay for ${seo.shortTitle} — monthly, or upfront? Is there a refund?`,
      a: FAIR_BILLING,
    },
  ];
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
    description: `${ALL_IN_ONE} India fees inclusive of taxes; learners outside India pay the labeled fee, not the rupee figure. Basic Spoken English (also taught Hindi to English), Intermediate, Interactive Speaking and Interview Preparation for adults 15+. The Bolo practice app is included in every course.`,
    audience: [
      { "@type": "EducationalAudience", educationalRole: "student", audienceType: "Adults 15+" },
    ],
    slogan: "Speak Better English. Master In-Demand Skills. Build Future Together.",
    email: CONTACT.email,
    telephone: CONTACT.phone,
    priceRange: "₹999–₹2,499/month",
    currenciesAccepted: feeCurrencies(),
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
          "WhatsApp is the preferred admissions and consultation channel. Get Free Consultation is counselling, not a class. Phone is a fallback. India fees are in Indian Rupees, inclusive of taxes. Learners outside India pay the labeled fee.",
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
      name: "Get Free Consultation",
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
    alternateName: [
      "Free counselling",
      "Free consulting",
      "Free English consultation",
      "Spoken English counselling",
      "Free consultation for spoken English",
      "Free consultation for Basic Spoken English",
    ],
    serviceType: "Spoken English consultation",
    category: "Spoken English consultation",
    description: CONSULTATION.what,
    url: abs(CONSULTATION_PATH),
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "India" },
    audience: {
      "@type": "EducationalAudience",
      educationalRole: "student",
      audienceType: "Adults 15+",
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

/** Bolo, the practice app. The offer is the free public demo; the full app comes with a course. */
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
        "Free demo of the Bolo practice app, no payment. The full app comes with every paid course.",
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
      audienceType: "Adults 15+",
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
      "Speak better English with a teacher who knows your name. 500+ learners, 7 years, about 6 in a batch, from ₹999/month, inclusive of taxes. Kolkata, pan-India, now worldwide. Get a free consultation: counselling, not a class.",
    publisher: { "@id": `${SITE_URL}/#organization` },
    dateModified: CONTENT_REVISED,
    potentialAction: {
      "@type": "CommunicateAction",
      name: "Get Free Consultation",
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
}): HeadResult {
  const lang = opts.lang ?? "en-IN";
  const url = abs(opts.path);
  const image = abs(opts.ogImage);
  const keywords = uniqueKeywords(opts.keywords).slice(0, META_KEYWORD_LIMIT);
  // Link previews name no fee: a preview can't tell where the link was pasted
  // (src/lib/preview-text.ts). Search keeps the rupee title and description.
  const ogTitle = previewTitle(opts.title);
  const ogDescription = previewDescription(
    opts.description,
    "Live online spoken English classes in small batches of about 6, with daily practice.",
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
        content: "index, follow",
      },
      {
        name: "googlebot",
        content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
      },
      { name: "bingbot", content: "index, follow" },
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
 * here leaks everywhere: a homepage canonical on /course-spoken-english makes Google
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
  if (path === GDPI.path) jsonLd.push(gdpiCourseLd(abs, `${SITE_URL}/#organization`));

  const head = buildHead({
    path: page.path,
    title: page.title,
    description: page.description,
    ogImage: page.ogImage,
    jsonLd,
    keywords: page.keywords,
    lang: page.lang,
  });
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

export type SitemapUrl = {
  loc: string;
  lastmod?: string;
  changefreq: PageSeo["changefreq"];
  priority: number;
  image: { loc: string; title: string };
  lang?: PageLang;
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
  return ALL_PATHS.map((path) => {
    const loc = path === "/" ? `${SITE_URL}/` : abs(path);
    const page = PAGES[path];
    if (page) {
      return {
        loc,
        lastmod: page.dateModified ?? CONTENT_REVISED,
        changefreq: page.changefreq,
        priority: page.priority,
        image: { loc: abs(page.ogImage), title: page.shortTitle },
        lang: page.lang,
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
