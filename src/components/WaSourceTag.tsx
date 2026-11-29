import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";

import { pageLabel } from "@/lib/use-page-label";
import { ARRIVAL_KEY } from "@/lib/whatsapp";

const WA_HOSTS = new Set(["wa.me", "api.whatsapp.com"]);
const HAS_PAGE_TAG = /\(From the /;

/** Name of the AI assistant or search engine this tab arrived from, if any. */
function arrivalSource(): string | null {
  try {
    const raw = window.sessionStorage.getItem(ARRIVAL_KEY);
    return raw ? ((JSON.parse(raw) as { name?: string }).name ?? null) : null;
  } catch {
    return null;
  }
}

/**
 * Adds "(From the … page.)" and, when known, "(I found you through ….)" to
 * every WhatsApp message tapped on this site, so each chat names its source on
 * the first line. <WaButton> and the bottom bar already put the page tag in
 * their href; this covers every other link (fit check, city and state pages,
 * Demo Class, level test, article call-outs).
 *
 * One capture listener for the whole site, added once; the current page label
 * is read from a ref so navigation does not re-register it. Nothing leaves the
 * browser: the visitor sees the sentences in WhatsApp and can edit them.
 */
export function WaSourceTag() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const label = useRef("home");
  useEffect(() => {
    label.current = pageLabel(pathname) ?? (pathname.replace(/\/+$/, "") || "home");
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!(a instanceof HTMLAnchorElement)) return;
      let url: URL;
      try {
        url = new URL(a.href);
      } catch {
        return;
      }
      if (!WA_HOSTS.has(url.hostname)) return;
      let text = url.searchParams.get("text") ?? "";
      if (!text) return;
      if (!HAS_PAGE_TAG.test(text)) text += ` (From the ${label.current} page.)`;
      const source = arrivalSource();
      const note = source ? `(I found you through ${source}.)` : "";
      if (note && !text.includes(note)) text += ` ${note}`;
      // Encode by hand: URLSearchParams writes spaces as "+", which some
      // WhatsApp clients show literally.
      a.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(text)}`;
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
