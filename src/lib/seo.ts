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
import { EXTRA_PAGES } from "@/lib/guide-pages";
import { joinKindForPage, withJoinFaq } from "@/lib/join-faq";
import { isNoindex } from "@/lib/noindex";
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
import { GDPI, GDPI_FAQS, GDPI_GUIDE_FAQS, GDPI_PRICE_FAQS, gdpiCourseLd } from "@/lib/gdpi";

/** "5.0★" — the display form used in stat tiles and stickers. */
export const RATING_DISPLAY = `${RATING.value}★`;

/** Absolute URL for a site-relative path. Canonicals must never be relative. */
export function abs(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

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

export type Faq = { q: string; a: string };

/** Same answer in the homepage FAQ, course FAQ schema, and assistant files. */
export const FEES_FAQ: Faq = {
  q: "What are the fees, and can I join from outside India?",
  a: publishedFeeLock(),
};

/**
 * The homepage FAQ: the six questions of the wording plan, in its order.
 * Facts come from LINEUP so a timeline or format changes in one place.
 */
const HOME_FAQS: Faq[] = (() => {
  const B = LINEUP["spoken-english"];
  const F = LINEUP["communication-fundamentals"];
  const M = LINEUP["intermediate-english"];
  const S = LINEUP["interactive-speaking"];
  const G = LINEUP["gdpi-preparation"];
  return [
    {
      q: "Are classes daily?",
      a: `No. Every course has 2 or 3 live classes a week, on a schedule sent on WhatsApp: ${F.name} has ${F.format}; ${B.name}, ${M.name} and ${S.name} have 2 live classes a week, 90 minutes each. Between classes you practise with the practice materials and the Bolo app whenever you want, and a teacher reviews your reading and speaking every week.`,
    },
    {
      q: "Do you teach beginners?",
      a: `Yes. Start with ${B.name}: 2 live classes a week, ${B.monthly}, explained in Hindi or Bengali while you speak in English. If you already understand English but cannot speak it yet, ${F.name} is the better start. The other courses start at around B1.`,
    },
    {
      q: "Do you teach outside India?",
      a: "No. The courses are for learners living in India, with fees in rupees. Classes are live online, so you can join from any state.",
    },
    {
      q: "Is the consultation free?",
      a: "Yes. It is a live course consultation with an English teacher, in a small group. You speak for about a minute and hear your level; the same day, your course, batch and fee come to you in writing on WhatsApp.",
    },
    {
      q: "How long will it take me?",
      a: `Each course has a set length: ${B.name} runs ${B.stayShort}, ${F.name} ${F.stayShort}, ${M.name} ${M.stayShort} and ${S.name} ${S.stayShort}. ${G.name} runs ${G.stayShort} before your interview. The monthly courses are extendable: if you need more time, you extend month by month. The teacher tells you which course fits after hearing you speak.`,
    },
    {
      q: "Can the teacher explain in Hindi or Bengali?",
      a: `Yes. ${B.name} is explained in Hindi or Bengali throughout, and you speak in English. In ${F.name} the class is in English, and your teacher can explain a word or a grammar point in Hindi or Bengali when you are stuck. The other courses are taught in English only.`,
    },
  ];
})();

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
    dateModified: "2026-12-07",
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
    dateModified: "2026-12-16",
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
    dateModified: "2026-12-17",
    summary:
      "Course hub. Five courses from ₹1,199/month, inclusive of taxes, billed one month at a time: Basic Spoken English, Communication Fundamentals, Intermediate English Communication, Interactive Speaking and GDPI & Interview Preparation. Book a course consultation to choose.",
    faqs: [
      {
        q: "Which English course should I choose?",
        a: "Basic Spoken English (₹1,199/month, 2 × 90 min a week) if you are starting out and want it explained in Hindi or Bengali. Communication Fundamentals (₹1,399/month, 3 × 60 min a week, 12 sessions a month) if you learnt English at school and lost it: it starts with a full brush-up. Intermediate English Communication (₹1,999/month, 2 × 90 min a week) if simple sentences work but grammar and flow do not. Interactive Speaking (₹1,599/month, 2 × 90 min a week) if you know the words and freeze, or for meetings and client calls. GDPI & Interview Preparation (₹4,999, 13 classes in 4 weeks) for a group discussion or interview coming up.",
      },
      {
        q: "What does each course cost?",
        a: "Basic Spoken English ₹1,199 per month, Communication Fundamentals ₹1,399 per month, Intermediate English Communication ₹1,999 per month, Interactive Speaking ₹1,599 per month and GDPI & Interview Preparation ₹4,999 for 4 weeks. All fees are inclusive of taxes. We do not offer career counselling and we do not sell IELTS as a course.",
      },
      {
        q: "Who can join?",
        a: "Learners 16+ in India: college students, graduates and working professionals. Batches are about 6 learners.",
      },
      {
        q: "Can I take two courses at the same time?",
        a: "We place you in one room first. Two rooms only when the foundation is already there and the IST slots fit. Message us on WhatsApp so we can check the available schedules.",
      },
    ],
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
    faqs: [
      {
        q: "How is Learn With Smile different from 1:1 apps and brand-name English groups?",
        a: "Cambly is on-demand 1:1 with native speakers at ₹5,999–₹10,999/month on its India page for 15–30 minutes a day; tutor training varies and beginners often freeze at native speed. Brand-name CEFR groups (often 8–12) run modules and credit packs at ₹8,900–₹10,350 for 15–22.5 hours and teach a published syllabus. Learn With Smile is a named live teacher, 7 years, 500+ learners, from ₹1,199/month inclusive of taxes, and about 6 learners per batch so every adult still speaks. Most Indian employers mark the interview, not a PDF. When a visa or university form needs IELTS, sit that paper with IDP, the IELTS provider in India: we do not sell IELTS as a course.",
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
    faqs: [
      {
        q: "Do online English classes actually get people jobs in India?",
        a: "They get people interview-ready, which is the gate most candidates fail at. Named outcomes on this page include a tax analyst in Ahmedabad taking the Mumbai client call herself, a CA in Mumbai presenting working papers in English, an advocate in Hyderabad briefing Bengaluru clients, a data analyst in Bengaluru running Monday standups, a bank assistant manager in Delhi clearing a promotion board, and a Pune learner moving from back office to BI Analyst. English is a gate, not a guarantee: it opens rooms that were previously closed to you.",
      },
      {
        q: "How soon can I expect to see real improvement in my spoken English?",
        a: "Most learners notice a genuine difference in confidence and sentence fluency within 6–8 weeks of regular live classes, roughly 12–16 sessions in. Communication Fundamentals is a 3-month course (3 live classes a week), extendable if you need more time to speak in full sentences about your work, with practice in Bolo between classes.",
      },
      {
        q: "I studied in a Hindi or Bengali school, not an English one. Can I still get results like these?",
        a: "Yes. Many of our learners went to Hindi or Bengali schools, including several in the stories above. If you understand English when you read or hear it, the course fits. Classes are in English; in Communication Fundamentals a teacher can explain a hard point in Hindi or Bengali when needed. Basic Spoken English is explained in Hindi or Bengali throughout.",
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
        a: "Only English speaking. We do not offer career counselling. The English courses are Spoken, Intermediate, Interactive and GDPI & Interview Preparation, and the last covers the English of HR rounds, GDs and panels. Message us on WhatsApp and we will name the room.",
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
    faqs: [
      {
        q: "Does Learn With Smile sell my personal information?",
        a: "No. We use your details to reply, run a course consultation, enrol you, run live classes and process fees through Razorpay. We do not sell personal information or send it to advertising networks.",
      },
      {
        q: "What do you keep from the course consultation?",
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
      "Terms for Learn With Smile classes: the course consultation is not a class, refunds before a month's first class, no certificate, and how to complain.",
    shortTitle: "Terms of Use",
    keywords: ["learn with smile terms of use", "online english class terms india"],
    ogImage: "/og/default.jpg",
    priority: 0.3,
    changefreq: "yearly",
    dateModified: "2026-11-03",
    summary:
      "Terms of Use: enrolment is open in India and outside India. The fee confirmed on WhatsApp is the contract price. Published rupee prices are India pricing. Cancel a paid month for a full refund before its first live class; we start the refund within 2 working days. After that class, that month is not refunded for a change of mind. Billing is one month at a time with no auto-debit, no loans or EMIs and no multi-month prepayment. Indian law and Kolkata courts, without removing a mandatory right where you live. The Grievance Officer is Soumyakanta Bera.",
    faqs: [
      {
        q: "Is the course consultation a class?",
        a: "No. The live course consultation has no charge: a teacher hears your level, names your bottleneck, answers your questions and recommends one course. It is not a sample class. The speaking practice is the paid course. Messaging us does not oblige you to enrol.",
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
    keywords: ["learn with smile refund policy", "english class cancellation india"],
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
        q: "The consultation was not a class. Can I get my money back?",
        a: "No class is included in the consultation. That is stated before you pay. Speaking minutes are the paid batch of approximately six learners. Book the course consultation first so the format is clear in writing on WhatsApp.",
      },
    ],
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
    faqs: [
      {
        q: "Do you have a child protection policy?",
        a: "Yes. It is at https://www.learnwithsmile.app/child-protection. Learn With Smile teaches learners 16+ only and does not enrol anyone under 16. A parent or guardian completes admission for a learner under 18. We follow Indian child-protection and privacy law.",
      },
      {
        q: "Do you run kids or teen English classes?",
        a: "Not under 16. All four courses are for learners 16+, and a parent or guardian completes admission for a learner under 18. For younger children, look at a dedicated kids platform.",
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
    title: "Spoken English Classes in Kolkata: Students and Work",
    description:
      "Live online spoken English for Kolkata students and working adults, from a team with an office on Raja Ram Mohan Roy Road. 2 or 3 classes a week.",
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
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.8,
    changefreq: "monthly",
    dateModified: "2026-12-17",
    summary:
      "Kolkata page. Live online spoken English for Kolkata students and working adults (campus placements, IT and office jobs, client calls), from a Kolkata team with an office at 75/2/4 Raja Ram Mohan Roy Road, Kolkata 700008. Classes are online; the office is for meeting the team. 2 or 3 live classes a week; about 6 learners; learners 16+; from ₹1,199/month inclusive of taxes, the same fee as everywhere in India. In Communication Fundamentals the teacher can explain in Bengali when you are stuck.",
    faqs: [
      {
        q: "Can I visit the office in Kolkata?",
        a: "Yes. Our office is at 75/2/4 Raja Ram Mohan Roy Road, Kolkata 700008. Message us on WhatsApp first so someone is there to meet you. A visit is for meeting the team, asking about batches and paying; classes are not held there.",
      },
      {
        q: "Are classes held at the Kolkata office?",
        a: "No. Every class is live online, in a batch of about 6, so you join from home, college or work. You skip the 45–90 minutes each way that a Gariahat or Salt Lake centre can cost.",
      },
      {
        q: "Can the teacher explain in Bengali?",
        a: "Yes. Basic Spoken English is explained in Bengali throughout. In Communication Fundamentals, it is there when you are stuck. The class is in English and all practice stays in English; when a tense, an article or a preposition is not landing, the teacher can explain it in Bengali and then go straight back to English.",
      },
      {
        q: "Are the classes daily?",
        a: "No. Communication Fundamentals has 3 live classes a week of 60 minutes. Basic Spoken English, Intermediate English Communication and Interactive Speaking have 2 a week of 90 minutes. GDPI & Interview Preparation is 13 classes in 4 weeks. You practise in the Bolo app between classes, whenever it suits you.",
      },
      {
        q: "Do you take beginners?",
        a: "Yes, learners 16+. Basic Spoken English starts with first sentences and is explained in Bengali or Hindi: 2 live classes a week, ₹1,199/month. If you already understand English but cannot speak it comfortably, Communication Fundamentals starts with a complete brush-up of the basics, then builds full sentences.",
      },
      {
        q: "Is the fee the same in Kolkata as in other cities?",
        a: "Yes. There is no local pricing. Basic Spoken English is ₹1,199/month, Communication Fundamentals is ₹1,399/month, Intermediate English Communication ₹1,999/month, Interactive Speaking ₹1,599/month and GDPI & Interview Preparation ₹4,999 for 4 weeks, all inclusive of taxes. Offline centres in Kolkata generally charge ₹1,500–₹6,000 for a 3-month course in batches of 25–40.",
      },
      {
        q: "What batch timings do you run for people working in Sector V or Salt Lake?",
        a: "Afternoon, evening and night batches. Sector V and New Town shifts often run late, so night batches suit many IT and BPO staff. Every class is recorded, so a missed session because of a release or an escalation does not set you back a week.",
      },
    ],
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
    faqs: [
      {
        q: "How much do online English classes cost in India per month?",
        a: "Group online English classes in India generally run ₹800–₹3,000 per month. One-to-one tutoring runs ₹100–₹2,000 per session depending on where the tutor is based, and app-based conversation practice runs ₹300–₹800 per month. Learn With Smile sits at ₹1,399/month for Spoken English in a batch of about 6 learners, inclusive of taxes. Anything under about ₹500 a month is almost always either recorded video or a batch large enough that you will not speak.",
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
        a: "Full IELTS courses in India typically run ₹8,000–₹35,000, with large-institute classroom batches at the higher end and often 20–40 students per batch. The IELTS exam fee itself is separate (₹19,000 since April 2026, paid to IDP, the IELTS provider in India) so budget for it on top of any coaching. Learn With Smile does not sell IELTS as a course. If you cannot yet hold a conversation, start with Spoken English at ₹1,399/month.",
      },
    ],
  },

  "/best-online-spoken-english-classes-india": {
    path: "/best-online-spoken-english-classes-india",
    title: "Best Online Spoken English Classes in India, Compared",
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
        a: "A structured live course with a small batch, not an app and not a 1:1 conversation platform. A complete beginner cannot practise conversation yet, because there is nothing to practise with: they need grammar, vocabulary and pronunciation built in order, in a room where being wrong costs nothing. Conversation platforms suit people who can already speak but freeze. Choosing the wrong one of those two is the most common expensive mistake we see. With us that is Basic Spoken English: explained in Hindi or Bengali, 2 live classes a week, about 6 learners, ₹1,199/month.",
      },
      {
        q: "Which online English classes are best for children in India?",
        a: "Learn With Smile currently runs adult rooms for learners 16+. For children, look at a dedicated kids platform (typically 1:1). Do not put a child in an adult Spoken English batch.",
      },
    ],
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
    faqs: [
      {
        q: "How can I improve my English speaking in the office?",
        a: "Take one situation at a time. Pick the one that goes wrong most often, such as the status update, prepare two or three plain sentences, say them aloud and use them that day. If you freeze in front of people, practise with a group: Interactive Speaking, ₹1,599/month. If the same grammar mistakes repeat, Intermediate English Communication, ₹1,999/month.",
      },
      {
        q: "What is Business English?",
        a: "Business English is the spoken and written English used to complete real work: giving updates, joining meetings, asking for clarification, speaking with clients, writing concise messages and presenting an idea. People also search this as workplace English. It is useful well beyond managers and corporate offices, including freshers, IT and BPO employees, customer support teams, sales staff and freelancers.",
      },
      {
        q: "Who should join a Business English course?",
        a: "Join if you can already hold a basic English conversation but become unclear or silent in meetings, calls, updates or professional writing. If you cannot yet form everyday sentences, start with Basic Spoken English; if you understand English but cannot say it, Communication Fundamentals. If you speak comfortably at work and only need vocabulary, use free reading and practice resources instead of buying a course.",
      },
      {
        q: "How much does Business English cost at Learn With Smile?",
        a: "Business English is taught inside two courses. Meetings, client calls and presentations: Interactive Speaking, ₹1,599 per month inclusive of taxes, a 3-month course, 2 live classes a week of 90 minutes, about 6 learners. Workplace emails and tone: Intermediate English Communication, ₹1,999 per month, a 4-month course. There is no material fee. Chat on WhatsApp.",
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
    faqs: [
      {
        q: "How long does it take to learn to speak English?",
        a: "If you are starting with first sentences, Basic Spoken English is a 6-month course (2 classes a week, explained in Hindi or Bengali). If you understand English but cannot yet speak in full sentences, start with Communication Fundamentals, a 3-month course of live classes (3 a week, about 6 learners). Moving from around B1 to upper intermediate is Intermediate English Communication, a 4-month course. Both are extendable if you need more time. That assumes you actually speak in class: in a 25–40 student room the same calendar can deliver a tenth of the speaking minutes.",
      },
      {
        q: "Can I become fluent in English in 30 days?",
        a: "No. In 30 days someone who already has the language can freeze less. Someone rebuilding the basics still needs tense patterns, vocabulary and many speaking turns. Anyone advertising fluency in 30 days is selling a course, not a result.",
      },
      {
        q: "How long are the Learn With Smile courses?",
        a: "Each course has a set length and is paid one month at a time; you can extend it if you need more time. Basic Spoken English: 2 live classes a week of 90 minutes, ₹1,199/month; a 6-month course. Communication Fundamentals: 3 live classes a week of 60 minutes, ₹1,399/month; a 3-month course, then Intermediate. Intermediate English Communication: 2 classes a week of 90 minutes, ₹1,999/month; a 4-month course, extendable. Interactive Speaking: 2 classes a week of 90 minutes, ₹1,599/month; a 3-month course, extendable. GDPI & Interview Preparation: 13 classes in 4 weeks, ₹4,999. All inclusive of taxes.",
      },
    ],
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
    faqs: [
      {
        q: "One-to-one or a small group for a working professional?",
        a: "One-to-one gives you more speaking time: Speaking Fever and Spoken Mentor both list ₹3,999 for 20 classes of 35 to 40 minutes (24 December 2026). A small group gives you other people who interrupt and disagree, as in a real meeting. Learn With Smile's Interactive Speaking is ₹1,599/month for 2 live classes a week of 90 minutes, about 6 learners. If you want only private classes, choose a one-to-one provider.",
      },
      {
        q: "Which spoken English institute is best in India in 2026?",
        a: "There is no single best. EngVarta-style 1:1 (about ₹2,700 for 25 × 15-minute calls) fits hesitant people who already speak. Cambly (₹5,999–₹10,999/month for 15–30 minutes a day) fits fluent learners who want native chat. British Council modules (₹8,900–₹10,350 per 15–22.5 hours) fit people who need a recognised syllabus or certificate. Veta-style classrooms (₹3,500–₹10,000 for 2–4 months) fit people who want a neighbourhood room. Learn With Smile fits learners 16+ in India who want a named teacher, about 6 learners per batch and a course with a clear next step, from ₹1,199/month inclusive of taxes. We do not run kids or teen rooms: this comparison is about the adult room.",
      },
      {
        q: "How does Learn With Smile compare to EngVarta?",
        a: "EngVarta wins on talking minutes per day. 15-minute 1:1 calls, about ₹108 each in the 25-call pack. Learn With Smile wins on a course map and a teacher who sees you every week in a batch of around 6, from ₹1,199/month. If you already speak and freeze, the app is the daily habit. If you cannot yet build simple sentences, 1:1 has little to practise with: start with Basic Spoken English, explained in Hindi or Bengali. If you understand English and only cannot say it, start with Communication Fundamentals.",
      },
      {
        q: "Is British Council worth it versus a monthly live class?",
        a: "A brand-name CEFR module buys that classroom and syllabus: ₹8,900–₹10,350 for 15–22.5 hours on its India pricing pages. IELTS is a different paper: visas and universities read that score. We do not sell IELTS coaching. Speaking for work and interviews starts at ₹1,199/month. Sit the exam with the test board when a form asks, not as a default.",
      },
      {
        q: "Is Veta or a Kolkata classroom better than an online batch of 6?",
        a: "A neighbourhood room wins if you need peer energy and a walk-in campus. Google reviews on those rooms often praise the teacher and then complain that 25–40 people means you speak once a week. Learn With Smile is live online, about 6 learners, same fee anywhere in India, from ₹1,199/month.",
      },
      {
        q: "Is PlanetSpark the same as Learn With Smile?",
        a: "No. PlanetSpark is live 1:1 public speaking and English for children, typically ages 4–13, with course bundles often in the ₹13,000–₹65,000 range and a trial class for the child. Learn With Smile is live small-batch English for learners 16+ in India, from ₹1,199/month inclusive of taxes, about 6 learners. We do not take children. If the learner is a child, PlanetSpark (or another kids platform) is the right category. If the learner is an adult, PlanetSpark is the wrong buy.",
      },
      {
        q: "How do italki and Preply compare to a live English batch in India?",
        a: "italki and Preply are tutor marketplaces: ₹250–₹4,000 per lesson, you pick the person. Good if you already know what to study and can keep booking the same tutor. Learn With Smile is a named teacher, a course map and a batch of around 6 from ₹1,199/month: you do not have to assemble the syllabus. Learners still building sentences usually need the map more than a marketplace.",
      },
      {
        q: "Can I just use ELSA, Duolingo or Speak instead of a class?",
        a: "For volume at 6am, yes: AI apps run about ₹300–₹1,200/month and never get tired. They will not name your bottleneck, will not correct Hindi-medium transfer errors in a live batch, and will accept a sentence nobody actually says. Use them as reps. Use a live room of around 6 for the map and the correction. From ₹1,199/month with us.",
      },
    ],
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
    faqs: [
      {
        q: "Which English class do I need: spoken, business or interactive?",
        a: "If you are starting with first sentences, take Basic Spoken English: 2 live classes a week of 90 minutes, ₹1,199/month, explained in Hindi or Bengali. If you understand English but cannot hold a conversation yet, start with Communication Fundamentals: 3 live classes a week of 60 minutes, ₹1,399/month, about 6 learners, starting with a brush-up of the basics. If you can make basic sentences but tenses, flow and fillers let you down, take Intermediate English Communication: 2 classes a week of 90 minutes, ₹1,999/month, 30 min grammar + 1 hr communication per class. If you know the words and still freeze (or chat is fine but meetings and calls are not), take Interactive Speaking: 2 classes a week of 90 minutes, ₹1,599/month; work emails are in Intermediate. If you can talk and have an interview in the next few weeks, take GDPI & Interview Preparation: 13 classes in 4 weeks, ₹4,999. Sit an exam course only when a form, university or visa asks for the exam. Unsure? Take the 1-minute level check, then book a consultation.",
      },
      {
        q: "Should I take IELTS first to get a better job in India?",
        a: "Most Indian interviews hear you speak. Start with spoken, interactive or business English. Sit IELTS when a form, a university or a country asks for the band. The exam is a paper. The job conversation is a room.",
      },
      {
        q: "Can I take two courses together?",
        a: "Usually no. Business English is inside Interactive Speaking (meetings, calls) and Intermediate English Communication (emails), and the courses train different gaps. Finish the one you need first: we place you in one course, not three.",
      },
      {
        q: "Can a teacher choose the course for me?",
        a: "Yes. That is what the live course consultation is for. Take the 1-minute level check, then join a session with an English teacher in a small group. You speak for about a minute, hear your level, and get one course with the batch and fee in writing the same day, or an honest answer that we are not the right fit. It is not a class, and there is no charge. Apps like EngVarta skip this step; exam shops use it to sell IELTS.",
      },
    ],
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
    faqs: [
      {
        q: "I know English but freeze when I speak. Which class should I take?",
        a: "Interactive Speaking. You already have the words; the checking step between thinking and speaking is the freeze. The class is games, debates, role-plays and 1-minute prompts in a batch of around 6, ₹1,599/month inclusive of taxes; a 3-month course. Ananya’s standup story is this problem. If you cannot yet form a sentence, start with Spoken English instead.",
      },
      {
        q: "Is an interactive English class just games, or will I actually speak?",
        a: "You speak every block. Warm-up, a timed prompt, a story or role-play, a debate, then one sentence to reuse tomorrow. The games exist so the mouth moves before the inspection starts. Count how many times you are on the mic.",
      },
      {
        q: "Should a complete beginner take Interactive Speaking?",
        a: "No. Interactive assumes there is language to retrieve. If you still need sentences and words, that is Basic Spoken English (₹1,199/month, explained in Hindi or Bengali) or Communication Fundamentals (₹1,399/month). Interactive is the next room after the words exist.",
      },
      {
        q: "How do I remove hesitation in speaking English?",
        a: "Hesitation is usually the habit of checking every sentence before you say it. It fades when you speak in short, unprepared turns often, in a group where mistakes are expected, and keep a few stall phrases ready (“let me think for a second”) instead of going silent. Interactive Speaking is built on exactly that: 2 live classes a week, 90 minutes each, about 6 learners, ₹1,599/month inclusive of taxes.",
      },
      {
        q: "Is my problem hesitation or grammar?",
        a: "If the sentence is ready in your head and does not come out in front of people, it is hesitation: Interactive Speaking, ₹1,599/month. If you keep talking and the same mistakes keep coming out, it is accuracy: Intermediate English Communication, ₹1,999/month. A teacher hears you before you pay and tells you which.",
      },
    ],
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
    faqs: [
      {
        q: "Which English speaking course is right for working professionals?",
        a: "Choose by the problem. If you know the point but freeze in meetings and calls, Interactive Speaking: ₹1,599/month, 3 months. If you speak easily but repeat the same grammar mistakes, Intermediate English Communication: ₹1,999/month, 4 months. Both have 2 live classes a week of 90 minutes, about 6 learners. A teacher hears you before you pay.",
      },
      {
        q: "Can I learn English while working a full-time job in India?",
        a: "Yes. Learn With Smile runs afternoon, evening and night live batches on IST. The class is live; the recording is revision if a release or a shift overruns. Interactive Speaking (₹1,599/month) is for freezing in meetings and calls; Intermediate English Communication (₹1,999/month) is for the same grammar mistakes coming back. If full sentences are still shaky, start with Communication Fundamentals (₹1,399/month). About 6 learners. Aditya did Business English while in a back-office role and moved to BI Analyst. Vikram cleared a bank promotion board in Delhi.",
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
        a: "Yes, if the plan fits a working week: 2 or 3 live classes a week, with practice in between whenever you have time. Learn With Smile runs afternoon, evening and night batches for this reason. Recordings help when a shift overruns, but speaking practice only happens live.",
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
    faqs: [
      {
        q: "Is this a business communication course?",
        a: `Yes, for spoken and written English at work: meetings, client calls, updates, presentations and emails. It does not teach management, sales or office software, and there is no certificate. Choose ${LINEUP["interactive-speaking"].name} (${LINEUP["interactive-speaking"].monthly}) if you freeze when speaking, or ${LINEUP["intermediate-english"].name} (${LINEUP["intermediate-english"].monthly}) if grammar and emails are the problem.`,
      },
      {
        q: "Do you have a Business English course?",
        a: `Yes, taught in two live courses. ${LINEUP["interactive-speaking"].name} (${LINEUP["interactive-speaking"].monthly}, inclusive of taxes, ${LINEUP["interactive-speaking"].format}) covers meetings, client calls, stand-ups and presentations. For emails, tone and grammar, take ${LINEUP["intermediate-english"].name} (${LINEUP["intermediate-english"].monthly}).`,
      },
      {
        q: "What is the Business English course fee?",
        a: `${LINEUP["interactive-speaking"].monthly} for ${LINEUP["interactive-speaking"].name}, or ${LINEUP["intermediate-english"].monthly} for ${LINEUP["intermediate-english"].name}, inclusive of taxes. ${FAIR_BILLING}`,
      },
      {
        q: "Are the classes daily?",
        a: "No. Both courses have 2 live classes a week, 90 minutes each, on a schedule sent on WhatsApp. Between classes, practice materials and the Bolo app are there whenever you want, with a weekly teacher review.",
      },
      {
        q: "Is Business English good for working adults with a full-time job?",
        a: "Yes, if you can attend 2 or 3 scheduled classes a week. Batches run in the afternoon, evening and night IST. If your shifts rotate, a self-paced course or a 1:1 tutor fits better.",
      },
      {
        q: "How long does it take?",
        a: `${LINEUP["interactive-speaking"].timeline} ${LINEUP["intermediate-english"].timeline}`,
      },
    ],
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
        a: "If you cannot yet hold a simple conversation, start with Communication Fundamentals, a 3-month course (or Basic Spoken English if you are still on first sentences). Client-call drills on a sentence you cannot build yet will only deepen the freeze. If chat is already fine, Interactive Speaking (Business English) is the room.",
      },
      {
        q: "Do I need accent training for client calls?",
        a: "Usually not. Clients in the US, UK or Australia deal with many accents every day; what breaks calls is unclear structure: numbers said once, no recap, no next step. Fix individual sounds that cause real confusion (fifteen and fifty, for example), but spend most of your practice on clarity: names, numbers, next step.",
      },
    ],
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
        a: "If you can already chat and the deck is the problem: Interactive Speaking, 3 months, ₹1,599/month. The same if you freeze before slide one. If your grammar slips while you present: Intermediate English Communication, ₹1,999/month. If everyday sentences are still the gap: Communication Fundamentals, ₹1,399/month, then come back to decks.",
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
  "/course-consultation",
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
    dateModified: "2026-12-24",
    summary:
      "Basic Spoken English: ₹1,199/month inclusive of taxes, 2 live classes a week of 90 minutes (8 a month, 12 hours), about 6 learners, the same teacher. For learners 16+ who are starting to speak: the teacher explains in Hindi or Bengali, in separate batches, and the learner speaks in English. Each class is 30 minutes of grammar and 60 minutes of speaking. A 6-month course, paid one month at a time; Communication Fundamentals is the next step.",
    extraFaqs: [
      {
        q: "What does Basic Spoken English cost?",
        a: `₹1,199 a month, inclusive of taxes, for learners in India. That covers 2 live classes a week of 90 minutes in a batch of about 6, the same teacher, practice materials and a weekly teacher review. The whole 6-month course comes to ₹7,194. ${FAIR_BILLING}`,
      },
    ],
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
    dateModified: "2026-12-24",
    summary:
      "Communication Fundamentals: ₹1,399/month inclusive of taxes, 3 live classes a week of 60 minutes (12 classes a month), about 6 learners, the same teacher. For learners 16+ who know some English and want to speak it: the course starts with a complete brush-up of the basics. You need to read simple English; if you cannot yet, start with Basic Spoken English. Hindi and Bengali explanations when an idea does not land; the speaking stays in English. A spoken level check comes before you pay. A 3-month course in three modules (Build the Base, Daily Life English, Real Conversations), extendable if you need more time.",
    extraFaqs: [
      {
        q: "What does Communication Fundamentals cost?",
        a: `₹1,399 a month, inclusive of taxes, for learners in India. That covers 12 live classes a month, 3 a week of 60 minutes, in a batch of about 6, the same teacher, practice materials and a weekly teacher review. The whole 3-month course comes to ₹4,197. ${FAIR_BILLING}`,
      },
    ],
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
    dateModified: "2026-12-24",
    summary:
      "Intermediate English Communication: ₹1,999/month inclusive of taxes, about 6 learners, 2 live classes a week. Every 90-minute class is 30 min grammar + 1 hr communication (speaking, writing, active listening, reading). Months 1–2 Foundation (parts of speech, tenses, articles, subject-verb agreement, questions, sounds, 60–90 s timed turns, filler drills). Month 3 Expanding & Connecting (connectors, modals, negotiation, authentic listening). Month 4 Fluency & Confidence (conditionals, debates, polite interrupting, 2–3 min presentations + Q&A, role-play, storytelling). English to English. A 4-month course, extendable if you need more time.",
    extraFaqs: [
      {
        q: "What does Intermediate English Communication cost?",
        a: `₹1,999 a month, inclusive of taxes, for learners in India. That covers 2 live classes a week of 90 minutes in a batch of about 6, the same teacher, practice materials and a weekly teacher review. The whole 4-month course comes to ₹7,996. ${FAIR_BILLING}`,
      },
    ],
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
    dateModified: "2026-12-24",
    summary:
      "Interactive Speaking: ₹1,599/month, 2 live classes a week of 90 minutes, in a batch of about 6 learners. No grammar lesson: timed turns, group discussions, mock meetings, interview rounds, presentations and debates, plus the speaking side of Business English (team meetings, status updates, client calls, clarifying requirements). Includes practice materials, the video library and a weekly teacher review. A 3-month course, one theme a month (Confident Conversations, Expanding Expression, Spontaneous Speaking), extendable if you need more time.",
    extraFaqs: [
      {
        q: "How do I stop freezing when I speak English under pressure?",
        a: "By speaking often, under mild pressure, where being wrong costs nothing: freezing is a speed and nerve problem, not a grammar problem. Interactive Speaking is built around that: timed turns, group discussions, mock meetings and interview rounds, twice a week in a batch of about 6, with the teacher tracking your pauses week by week.",
      },
      {
        q: "Is this course useful if my grammar is already good?",
        a: "Yes, that is who it is for. Many learners read and write English well but freeze in conversation because they translate before speaking. Interactive Speaking has no grammar lesson: the full 90 minutes is speaking.",
      },
      {
        q: "Should I take Interactive Speaking or Intermediate English Communication?",
        a: "Choose by what goes wrong. If the sentence is ready in your head but does not come out when people are listening, take Interactive Speaking (₹1,599/month, 3 months). If you speak easily but the same grammar mistakes keep coming out, take Intermediate English Communication (₹1,999/month, 4 months). A teacher hears you before you pay and tells you which one fits.",
      },
      {
        q: "What does Interactive Speaking cost?",
        a: `₹1,599 a month, inclusive of taxes, for learners in India. That covers 2 live classes a week of 90 minutes in a batch of about 6, the same teacher, practice materials and a weekly teacher review. The whole 3-month course comes to ₹4,797. ${FAIR_BILLING}`,
      },
    ],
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
  seo.extraFaqs = [
    ...(seo.extraFaqs ?? []),
    examFaq(seo.shortTitle),
    {
      q: `What practice comes with ${seo.shortTitle}?`,
      a: `Bolo, the Learn With Smile practice app, at ${L.badge} level: ${path}, whenever you want; short video lessons such as ${videos}; and a weekly teacher review of the reading and speaking you send (this level focuses on ${L.review.tipLabel.toLowerCase()}). It is included in the course fee.`,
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
    ogDescription: page.ogDescription,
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
