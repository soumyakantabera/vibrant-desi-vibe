import type { PageSeo } from "@/lib/seo";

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

export function revised(path: string, page: PageSeo): PageSeo {
  if (NOT_A_GUIDE.has(path)) return page;
  if (page.dateModified && page.dateModified >= FIT_CHECK_REVISED) return page;
  return { ...page, dateModified: FIT_CHECK_REVISED };
}
