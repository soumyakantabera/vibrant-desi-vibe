import { RETIRED_CITY_PATHS, RETIRED_CITY_REDIRECT, RETIRED_CITY_TARGET } from "@/lib/cities";

/**
 * Old URL → new URL. A target may carry `?via=` and a `#section`; the
 * canonical is always the bare path. GitHub Pages cannot send a 301, so `scripts/prerender.mjs`
 * writes a tiny static page at each old path with an instant meta refresh and
 * a canonical to the new URL — Google treats that as a permanent redirect.
 * Old paths stay out of ALL_PATHS, the sitemap and the llms files.
 */
export const REDIRECTS: Record<string, string> = {
  // The course consultation is advice, not a class; the URL said "demo".
  // Moved October 2026.
  "/book-free-demo": "/course-consultation",
  // The consultation page took the self-check and a new name in December
  // 2026: "free" stays in the button subtitle and the FAQ, not the address.
  "/free-consultation": "/course-consultation",
  // The Hindi and Bengali versions of the level check closed in December
  // 2026 (English only; Hindi and Bengali help lives inside Fundamentals).
  "/english-speaking-test-hindi": "/english-speaking-level-test",
  "/english-speaking-test-bengali": "/english-speaking-level-test",
  // /course-business-english redirected to Interactive Speaking from 4 to
  // 29 Nov 2026. It is a page again: the Business English landing page.
  // Basic Spoken English and its Hindi-, Bengali- and Marathi-medium versions
  // closed in December 2026. Their addresses go straight to Communication
  // Fundamentals (Hindi and Bengali to its "Hindi and Bengali support"
  // section). `?via=` lets <WaSourceTag> name the old address in the first
  // WhatsApp message, so lead quality from these addresses can be checked for
  // a month (if they still bring mostly beginners, noindex them instead).
  // Current Basic learners finish their batches as promised.
  // December 2026 audit: the IT professionals and software engineers pages
  // shared over half their wording; they are one page now.
  "/english-for-it-professionals-india": "/english-for-software-engineers-india",
  "/course-spoken-english": "/course-communication-fundamentals?via=basic",
  "/course-spoken-english-hindi":
    "/course-communication-fundamentals?via=hindi#hindi-bengali-support",
  "/course-spoken-english-bengali":
    "/course-communication-fundamentals?via=bengali#hindi-bengali-support",
  "/course-spoken-english-marathi": "/course-communication-fundamentals?via=marathi",
  // The 2-month Interview Preparation course was retired December 2026. The
  // 1-month GDPI course teaches the same HR round (intro, strengths, why us)
  // plus GD and panel interviews, so its reach moves there.
  "/course-interview-preparation": "/course-gdpi-preparation",
  // Two Delhi pages competed for the same searches. December 2026: the Delhi
  // NCR page (Delhi, Gurugram, Noida) is the one kept.
  "/spoken-english-classes-delhi": "/spoken-english-classes-delhi-ncr",
  ...Object.fromEntries(
    RETIRED_CITY_PATHS.map((from) => [from, RETIRED_CITY_TARGET[from] ?? RETIRED_CITY_REDIRECT]),
  ),
};

/**
 * Moved pages whose old `.md` mirror keeps serving the new page's text, for
 * GPT Actions and assistants built on the old URL. Retired pages are not here:
 * their redirect target is a different page, not the same one renamed.
 */
export const MOVED_MARKDOWN = [
  "/book-free-demo",
  "/free-consultation",
  "/course-spoken-english",
  "/spoken-english-classes-delhi",
] as const;
