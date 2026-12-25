import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";

import { getRouter } from "./router";
import { recordPaintedImages } from "./lib/painted-images";
import { captureDeferred } from "./components/Deferred";
import "./styles.css";

/**
 * The router's page cross-fade (`defaultViewTransition`) is skipped when a
 * second navigation starts before the first finishes, as happens right after
 * hydration. The browser then rejects the old transition with an AbortError
 * ("Transition was skipped"). Nothing failed, so it is not left as an
 * unhandled rejection in the console or in error monitoring.
 */
window.addEventListener("unhandledrejection", (event) => {
  const reason: unknown = event.reason;
  if (
    reason instanceof Error &&
    reason.name === "AbortError" &&
    /Transition was skipped/i.test(reason.message)
  ) {
    event.preventDefault();
  }
});

/**
 * Drop a trailing slash from the URL before the router ever reads it.
 *
 * `scripts/prerender.mjs` writes both `course-spoken-english.html` and
 * `course-spoken-english/index.html` on purpose, so neither form 404s on GitHub Pages
 * and neither costs a redirect hop. The side effect is that `/course-communication-fundamentals/`
 * answers 200 with the same page, so a crawler that finds both spends its
 * budget twice on every page. The canonical tag already prevents duplicate
 * *indexing*; this is about crawl budget and about the reader's address bar.
 *
 * Done here with `replaceState` rather than as a `beforeLoad` redirect on the
 * root route, which is the obvious place for it and does not work: throwing
 * `redirect()` from the root `beforeLoad` during the initial `router.load()`
 * below leaves that promise unresolved, so the module never finishes, the page
 * never fires DOMContentLoaded and `/course-communication-fundamentals/` hangs on a blank screen.
 * Rewriting the URL first means the router only ever sees canonical paths and
 * no redirect is involved at all.
 *
 * GitHub Pages cannot issue a server redirect, so this is the available half of
 * the fix: it corrects the URL for anyone running JavaScript, and a crawler
 * that does not still reads a page carrying the right canonical.
 */
function stripTrailingSlash() {
  const { pathname, search, hash } = window.location;
  if (pathname === "/" || !pathname.endsWith("/")) return;
  window.history.replaceState(null, "", pathname.replace(/\/+$/, "") + search + hash);
}

stripTrailingSlash();

const router = getRouter();

/**
 * True when #root holds this address's own prerendered page. The empty shell
 * (404.html) and /founder, a copy of /educator, are built from scratch instead.
 */
function hasOwnMarkup(root: HTMLElement): boolean {
  const page = document.querySelector<HTMLMetaElement>('meta[name="lws-page"]');
  return root.firstElementChild !== null && page?.dataset.path === window.location.pathname;
}

async function start() {
  // Resolve the current route, including its lazily split chunk, before React
  // touches the page: it goes from finished page to finished page.
  //
  // No cross-fade for this first load: the router would put the page in place
  // inside the browser's view transition, after load() has already resolved,
  // and React would then start from an empty tree instead of this page.
  router.shouldViewTransition = false;
  try {
    await router.load();
  } catch {
    // A loader failure is the router's business — it renders its own error
    // state. Mount regardless so the reader is never left on a dead page.
  }

  // Keep the prerendered HTML of below-the-fold blocks so React can show it
  // as-is and build those blocks only when they scroll near (Deferred.tsx).
  captureDeferred();

  const root = document.getElementById("root")!;
  const app = (
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  );

  if (hasOwnMarkup(root)) {
    // Reuse the prerendered elements. #root holds the page only, so the
    // <html>/<head>/<body> shell is left out: the prerendered <head> stays and
    // <HeadSync> swaps its page tags on navigation. `ssr` tells the router the
    // markup is already there, so it adds no loading boundary of its own.
    (router.routesById.__root__.options as { shellComponent?: unknown }).shellComponent = undefined;
    router.ssr = { manifest: undefined };
    hydrateRoot(root, app);
    return;
  }

  // Note which photos the reader can already see, so re-creating the DOM does
  // not blink them back to their placeholders.
  recordPaintedImages();
  createRoot(root).render(app);
}

void start();
