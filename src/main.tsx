import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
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
 * and neither costs a redirect hop. The side effect is that `/course-spoken-english/`
 * answers 200 with the same page, so a crawler that finds both spends its
 * budget twice on every page. The canonical tag already prevents duplicate
 * *indexing*; this is about crawl budget and about the reader's address bar.
 *
 * Done here with `replaceState` rather than as a `beforeLoad` redirect on the
 * root route, which is the obvious place for it and does not work: throwing
 * `redirect()` from the root `beforeLoad` during the initial `router.load()`
 * below leaves that promise unresolved, so the module never finishes, the page
 * never fires DOMContentLoaded and `/course-spoken-english/` hangs on a blank screen.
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

async function start() {
  // Resolve the current route — including its lazily split chunk — before
  // handing the DOM to React.
  //
  // `createRoot().render()` empties #root, so mounting straight away would
  // wipe the prerendered page and put a blank screen in its place for as long
  // as the route chunk took to arrive: fine on fibre, several seconds of white
  // on a slow phone. Loading first means the swap happens in a single frame,
  // from finished page to finished page.
  try {
    await router.load();
  } catch {
    // A loader failure is the router's business — it renders its own error
    // state. Mount regardless so the reader is never left on a dead page.
  }

  // Static pages ship a fully populated <head>, and the client build carries
  // no per-page head code (vite/strip-route-head-plugin.ts), so the
  // prerendered head stays. <HeadSync> removes the twins of the few site-wide
  // tags the root route renders itself, and swaps the page-specific head on
  // navigation.

  // Note which photos the reader can already see, so re-creating the DOM does
  // not blink them back to their placeholders.
  recordPaintedImages();

  // Print the visitor's local-currency fee list into the prerendered page
  // first, so the static copies kept below show it too (boot-script.ts).
  const market = (window as Window & { __lwsMarket?: { fx?: () => void } }).__lwsMarket;
  market?.fx?.();
  (window as Window & { __lwsFxReact?: boolean }).__lwsFxReact = true;

  // Keep the prerendered HTML of below-the-fold blocks so React can show it
  // as-is and build those blocks only when they scroll near (Deferred.tsx).
  captureDeferred();

  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}

void start();
