import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

import { BrandIcon } from "./BrandIcon";
import { Icon } from "./Icon";
import { CONSULT_SUBTITLE_SHORT, DEMO_CTA, chatHref } from "@/lib/whatsapp";
import { CONSULTATION_PATH } from "@/lib/consultation";
import { LEVEL_TEST_PATH } from "@/lib/level-test";
import { usePageLabel } from "@/lib/use-page-label";

/** A page's own chat message for the WhatsApp icon (kept for existing callers). */
export type FabChat = { label: string; message: string; goal: string };

/**
 * Phone sticky bar (December 2026): **Check your level** filling most of the
 * width, and a round green WhatsApp icon beside it. The level test leads to the
 * consultation. On the two pages that hold the test, the button is Book a
 * consultation instead. No bar on computers, no floating bubble.
 *
 * The bar slides away while a consultation button (data-consult-cta) or the
 * level test (data-level-test) is on
 * screen, so the hero and the final call to action are never doubled, and
 * while a form field has focus, so it never hides what someone is typing.
 */
export function WhatsAppFab({ message, chat }: { message?: string; chat?: FabChat }) {
  const page = usePageLabel();
  const path = useRouterState({ select: (s) => s.location.pathname }).replace(/\/$/, "");
  const hasTest = path === LEVEL_TEST_PATH || path === CONSULTATION_PATH;
  const [ctaInView, setCtaInView] = useState(true);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const seen = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) seen.add(e.target);
          else seen.delete(e.target);
        }
        setCtaInView(seen.size > 0);
      },
      { threshold: 0.35 },
    );
    const watch = () => {
      io.disconnect();
      seen.clear();
      const ctas = document.querySelectorAll("[data-consult-cta], [data-level-test]");
      ctas.forEach((el) => io.observe(el));
      if (!ctas.length) setCtaInView(false);
    };
    watch();
    // Client-side navigation swaps the page: watch the new buttons.
    const mo = new MutationObserver(() => window.requestAnimationFrame(watch));
    const main = document.getElementById("main-content");
    if (main) mo.observe(main, { childList: true });
    const field = (t: EventTarget | null) =>
      t instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
    const onIn = (e: FocusEvent) => field(e.target) && setTyping(true);
    const onOut = (e: FocusEvent) => field(e.target) && setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  const hidden = ctaInView || typing;
  return (
    <div
      className="sticky-cta sm:hidden fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-ink/10 bg-white/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-18px_rgba(20,33,61,0.45)] backdrop-blur"
      data-cta-location="sticky"
      data-hidden={hidden ? "true" : "false"}
      aria-hidden={hidden ? "true" : undefined}
      role="region"
      aria-label={hasTest ? "Book a consultation" : "Check your level"}
    >
      <Link
        to={hasTest ? CONSULTATION_PATH : LEVEL_TEST_PATH}
        hash="level-test"
        tabIndex={hidden ? -1 : undefined}
        className="btn btn-sun min-h-14 flex-1 flex-col gap-0 px-3 py-1.5 leading-tight"
        data-cta-goal={hasTest ? "consultation" : "level_test"}
      >
        <span className="inline-flex items-center gap-1.5 text-[15px] font-bold">
          <Icon name={hasTest ? "compass" : "target"} size={16} />
          {hasTest ? DEMO_CTA : "Check your level"}
        </span>
        <span className="text-[12px] font-semibold opacity-90">
          {hasTest ? CONSULT_SUBTITLE_SHORT : "1 minute · 7 taps · no sign-up"}
        </span>
      </Link>
      <a
        href={chatHref(chat?.message ?? message, page)}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={hidden ? -1 : undefined}
        aria-label="WhatsApp"
        className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#25D366] shadow-md"
        data-cta-goal={chat?.goal ?? "whatsapp_chat"}
      >
        <BrandIcon name="whatsapp" size={28} color="#053b1e" />
      </a>
    </div>
  );
}
