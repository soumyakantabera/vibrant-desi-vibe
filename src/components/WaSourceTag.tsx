import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";

import { pageLabel } from "@/lib/use-page-label";
import { ARRIVAL_KEY } from "@/lib/whatsapp";

const WA_HOSTS = new Set(["wa.me", "api.whatsapp.com"]);
const HAS_PAGE_TAG = /\(From the /;

/**
 * Closed course addresses redirect with `?via=` (src/lib/redirects.ts). The
 * first WhatsApp message names the old address, so leads from those addresses
 * can be counted for a month after the December 2026 reset.
 */
const VIA_KEY = "lws-via";
const VIA_LABEL: Record<string, string> = {
  basic: "the old Basic Spoken English page",
  hindi: "the old Hindi-medium course page",
  bengali: "the old Bengali-medium course page",
  marathi: "the old Marathi-medium course page",
};

function viaNote(): string | null {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("via");
    if (fromUrl && VIA_LABEL[fromUrl]) window.sessionStorage.setItem(VIA_KEY, fromUrl);
    const via = window.sessionStorage.getItem(VIA_KEY);
    return via && VIA_LABEL[via] ? `(Arrived through ${VIA_LABEL[via]}.)` : null;
  } catch {
    return null;
  }
}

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
    // Read once on arrival: client-side navigation drops the ?via= query.
    viaNote();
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
      // A share to a friend (wa.me/?text=) has no number: leave it untagged.
      if (url.pathname === "/" || url.pathname === "") return;
      let text = url.searchParams.get("text") ?? "";
      if (!text) return;
      if (!HAS_PAGE_TAG.test(text)) text += ` (From the ${label.current} page.)`;
      const source = arrivalSource();
      const note = source ? `(I found you through ${source}.)` : "";
      if (note && !text.includes(note)) text += ` ${note}`;
      const via = viaNote();
      if (via && !text.includes(via)) text += ` ${via}`;
      // Encode by hand: URLSearchParams writes spaces as "+", which some
      // WhatsApp clients show literally.
      a.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(text)}`;
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
