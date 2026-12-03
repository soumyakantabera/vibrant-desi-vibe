import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { PageSkeleton } from "./components/PageSkeleton";

/**
 * A country link (/gb, /us/course-spoken-english …) keeps its prefix in the
 * address bar: the inline boot script (src/lib/boot-script.ts) sets
 * `__lwsCountryBase`, and the router runs under it, so every link on the page
 * stays on /gb. Server, prerender and crawlers: the plain base.
 */
function basepath(): string {
  const base = import.meta.env.BASE_URL;
  if (typeof window === "undefined") return base;
  const country = (window as Window & { __lwsCountryBase?: string }).__lwsCountryBase;
  return country ? base.replace(/\/+$/, "") + country : base;
}

export const getRouter = () => {
  // No React Query: nothing on this static site fetches data at runtime, and
  // the provider alone put ~90 kB of unused code in every page load.
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    basepath: basepath(),

    // Start fetching a page's chunk as soon as the reader shows intent
    // (hovering a link, or touching it on a phone). On a slow connection that
    // head start is usually the whole wait: by the time the tap registers, the
    // page is already there.
    defaultPreload: "intent",
    defaultPreloadDelay: 60,

    // If a page is not ready in time, show the skeleton rather than freezing
    // on the old page — but only after 150 ms, so quick navigations stay
    // seamless, and then for at least 400 ms so it cannot flicker.
    defaultPendingComponent: PageSkeleton,
    defaultPendingMs: 150,
    defaultPendingMinMs: 400,

    // Cross-fade between pages where the browser supports view transitions.
    defaultViewTransition: true,
  });

  return router;
};
