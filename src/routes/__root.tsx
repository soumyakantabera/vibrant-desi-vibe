import { HeadSync } from "@/components/HeadSync";
import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import { lazy, Suspense, useEffect } from "react";
import { SpeechBubble } from "@/components/mascots/SpeechBubble";
import { BOLO_LINES } from "@/lib/bolo";

// Only the 404 page shows Mithu, so his drawing loads with it, not with every page.
const MithuMacaw = lazy(() =>
  import("@/components/mascots/MithuMacaw").then((m) => ({ default: m.MithuMacaw })),
);

import appCss from "../styles.css?url";
// The faces the boot gate waits for (src/lib/boot-script.ts → ask()).
// Preloaded so they download alongside the stylesheet instead of after it.
import dmSans500 from "@fontsource/dm-sans/files/dm-sans-latin-500-normal.woff2?url";
import dmSans700 from "@fontsource/dm-sans/files/dm-sans-latin-700-normal.woff2?url";
import bricolage from "@/assets/fonts/bricolage-grotesque-latin-wght.woff2?url";
import { withBasePath } from "@/lib/site-path";
import { CHAT_MSG, waLink, withPageTag } from "@/lib/whatsapp";
import { siteHead } from "@/lib/site-head";
import { RouteProgress } from "@/components/RouteProgress";
import { BOOT_SCRIPT, BOOT_CSS, FONT_CSS } from "@/lib/boot-script";
import { markAppReady, prefetchWhenIdle } from "@/lib/boot";

/** Pages a reader is most likely to open next, fetched during idle time. */
const LIKELY_NEXT = [
  "/english-career",
  "/course-communication-fundamentals",
  "/course-consultation",
];

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="mx-auto flex w-fit flex-col items-center gap-1 sm:flex-row sm:items-end">
          <Suspense fallback={<div style={{ width: 150, height: 150 }} aria-hidden />}>
            <MithuMacaw pose="lost" size={150} title="Mithu the macaw, holding a map upside down" />
          </Suspense>
          <SpeechBubble tail="left" tone="mithu" className="text-left sm:mb-24">
            {BOLO_LINES.lost}
          </SpeechBubble>
        </div>
        <h1 className="mt-4 text-6xl font-bold text-foreground">404</h1>
        <h2 className="mt-3 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
          {/* A dead link should still reach a person. */}
          <a
            href={waLink(withPageTag(CHAT_MSG, "a missing (404)"))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            data-cta-goal="whatsapp_chat"
          >
            Ask us on WhatsApp
          </a>
          <Link
            to="/bolo"
            className="inline-flex items-center justify-center rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Meet Bolo
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href={withBasePath("/")}
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => {
    // Site-wide only — no title, description, canonical or page JSON-LD here.
    // Every route supplies those through `pageHead()` / `courseSeo()`.
    const site = siteHead();
    return {
      meta: [
        // No charSet here: RootShell renders it literally, above the inline
        // boot gate, so it stays inside the first 1024 bytes of the document.
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        ...site.meta,
      ],
      links: [
        {
          rel: "preload",
          href: dmSans500,
          as: "font",
          type: "font/woff2",
          crossOrigin: "anonymous",
        },
        {
          rel: "preload",
          href: dmSans700,
          as: "font",
          type: "font/woff2",
          crossOrigin: "anonymous",
        },
        {
          rel: "preload",
          href: bricolage,
          as: "font",
          type: "font/woff2",
          crossOrigin: "anonymous",
        },
        { rel: "stylesheet", href: appCss },
        { rel: "icon", type: "image/svg+xml", href: withBasePath("/favicon.svg") },
        { rel: "icon", type: "image/png", sizes: "48x48", href: withBasePath("/favicon.png") },
        { rel: "icon", type: "image/x-icon", href: withBasePath("/favicon.ico") },
        { rel: "apple-touch-icon", sizes: "180x180", href: withBasePath("/apple-touch-icon.png") },
        ...site.links,
      ],
      scripts: site.scripts,
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        {/* The boot gate — the same code index.html carries for the static
            build, so both deploys of this site load identically. See
            src/lib/boot-script.ts.

            As early in the head as React will allow: it hoists the stylesheet
            links it renders above anything written here, and a classic
            <script> does not run until the stylesheets above it have loaded.
            That is survivable for the app's own stylesheet, which the page is
            waiting for anyway; it is why the fonts are not requested with a
            <link> at all. The charset goes first of all — it only counts
            inside the document's first 1024 bytes. */}
        <meta charSet="utf-8" />
        <style data-boot="" dangerouslySetInnerHTML={{ __html: BOOT_CSS }} />
        <script data-boot="" dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        {/* Readers with JavaScript off never reach the line in the gate that
            asks for the fonts, so ask here on their behalf. Written as raw
            markup because React hoists a <link> element out of wherever it was
            rendered — including out of here, which would defeat the point. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: FONT_CSS.map((href) => `<link rel="stylesheet" href="${href}">`).join(""),
          }}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const router = useRouter();

  // The page is built and painted: let the boot gate open (once everything
  // else it waits for has arrived), then quietly warm the next likely pages.
  useEffect(() => {
    markAppReady();
    prefetchWhenIdle((to) => router.preloadRoute({ to }), LIKELY_NEXT);
  }, [router]);

  return (
    <>
      <RouteProgress />
      <HeadSync />
      <Outlet />
    </>
  );
}
