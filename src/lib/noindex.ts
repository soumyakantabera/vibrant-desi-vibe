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
 * The Hindi, Bengali, medium, beginner and homemaker pages join this list (or
 * close) in step 8. Kept free of Vite-only imports.
 */
export const NOINDEX_PATHS: ReadonlySet<string> = new Set([
  "/blog/daily-use-english-sentences-with-hindi",
  "/blog/daily-english-speaking-practice-routine",
  "/blog/band-7-writing-4-paragraph-template",
  "/ielts-coaching-fees-india",
]);

/** True for a path (with or without a #hash or ?query) that is kept out of search. */
export function isNoindex(href: string): boolean {
  return NOINDEX_PATHS.has(href.replace(/[?#].*$/, "").replace(/\/$/, ""));
}
