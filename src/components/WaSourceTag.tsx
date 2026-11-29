import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

import { pageLabel } from "@/lib/use-page-label";

/**
 * Adds "(From the … page.)" to every WhatsApp message tapped on this site, so
 * each chat names its source page on the first line. <WaButton> and the bottom
 * bar already put the tag in their href; this covers every other link (fit
 * check, city and state pages, Demo Class, level test, article call-outs).
 *
 * Nothing leaves the browser: the visitor sees the sentence in WhatsApp and can
 * edit it before sending. Same click-capture approach as <AiArrival>.
 */
export function WaSourceTag() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    const label = pageLabel(pathname) ?? (pathname.replace(/\/+$/, "") || "home");
    const onClick = (e: MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!(a instanceof HTMLAnchorElement)) return;
      let url: URL;
      try {
        url = new URL(a.href);
      } catch {
        return;
      }
      if (url.hostname !== "wa.me" && url.hostname !== "api.whatsapp.com") return;
      const text = url.searchParams.get("text") ?? "";
      if (!text || /\(From the /.test(text)) return;
      // Encode by hand: URLSearchParams writes spaces as "+", which some
      // WhatsApp clients show literally.
      a.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(`${text} (From the ${label} page.)`)}`;
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname]);
  return null;
}
