/**
 * Pages kept live but out of search (December 2026 strategy, "existing guides
 * and blog posts"). They bring readers the courses do not serve: daily-practice
 * and Hindi-sentence searchers, and IELTS seekers. Each one:
 *   - sends `noindex, follow` (crawlable, so search engines see the tag;
 *     robots.txt never blocks them),
 *   - is left out of the sitemap, llms.txt / llms.json and the blog lists,
 *   - loses its internal links: an article link to it renders as plain text.
 * The pages themselves still open for anyone holding the link.
 *
 * Kept free of Vite-only imports.
 */
export const NOINDEX_PATHS: ReadonlySet<string> = new Set([
  "/blog/daily-use-english-sentences-with-hindi",
  "/blog/daily-english-speaking-practice-routine",
  "/blog/band-7-writing-4-paragraph-template",
  "/ielts-coaching-fees-india",
  // December 2026 audit: it answered "yes" to complete beginners.
  "/spoken-english-for-beginners-india",
  // Step 7: state pages and the four wave-2 cities. One office (Kolkata) and
  // live online classes make these near-duplicates of each other; the seven
  // wave-1 cities (Kolkata, Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune,
  // Chennai) stay in search.
  // December 2026 audit: Hyderabad, Chennai and Bengaluru shared about 70% of
  // their wording with Pune and Mumbai. Out of search until each has its own
  // local material; Delhi NCR, Mumbai, Pune and Kolkata stay.
  "/spoken-english-classes-hyderabad",
  "/spoken-english-classes-chennai",
  "/spoken-english-classes-bengaluru",
  "/spoken-english-classes-maharashtra",
  "/spoken-english-classes-uttar-pradesh",
  "/spoken-english-classes-bihar",
  "/spoken-english-classes-madhya-pradesh",
  "/spoken-english-classes-rajasthan",
  "/spoken-english-classes-karnataka",
  "/spoken-english-classes-telangana",
  "/spoken-english-classes-jharkhand",
  "/spoken-english-classes-gujarat",
  "/spoken-english-classes-tamil-nadu",
  "/spoken-english-classes-assam",
  "/spoken-english-classes-patna",
  "/spoken-english-classes-lucknow",
  "/spoken-english-classes-jaipur",
  "/spoken-english-classes-ahmedabad",
  // Step 8: closed offers (Hindi- and Bengali-language guides, the medium
  // page, daytime batches). Each renders <ClosedPage>; keep them live until
  // at least March 2027.
  "/spoken-english-in-hindi",
  "/spoken-english-in-bengali",
  "/english-hindi-bengali-medium",
  "/spoken-english-for-homemakers-india",
]);

/** True for a path (with or without a #hash or ?query) that is kept out of search. */
export function isNoindex(href: string): boolean {
  return NOINDEX_PATHS.has(href.replace(/[?#].*$/, "").replace(/\/$/, ""));
}
