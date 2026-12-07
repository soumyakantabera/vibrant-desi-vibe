import {
  CHAT_CTA,
  CHAT_MSG,
  DEMO_CTA,
  DEMO_MSG,
  consultRequest,
  waLink,
  withPageTag,
} from "@/lib/whatsapp";
import { Link, useRouterState } from "@tanstack/react-router";

import { usePageLabel } from "@/lib/use-page-label";
import { BrandIcon } from "./BrandIcon";
import { FeeText } from "./FeeText";
import { Icon } from "./Icon";

/**
 * Pages whose first screen already shows the course fee keep both WhatsApp
 * buttons in the phone bar. Everywhere else (articles, guides, city and state
 * pages, the level test) the bar shows the fee and one chat button, so the
 * price is on screen before anyone taps. Added 29 Nov 2026 after chats from
 * article readers who had not seen the fee became most of the volume.
 */
function showsFeeFirst(pathname: string): boolean {
  const p = pathname.replace(/\/+$/, "") || "/";
  return p.startsWith("/course-") || p === "/free-consultation";
}

/** Phone bottom bar: each label stays on one line (type scales 10.5–12px with the
 * screen, so it fits down to 320px wide); taps are 44px tall (WCAG 2.5.5). */
const BAR_BTN =
  "min-h-11 justify-center gap-1 whitespace-nowrap px-1.5 text-[clamp(10.5px,3.2vw,12px)]";

/** A page's own first button in the phone bar, in place of the generic chat. */
export type FabChat = { label: string; message: string; goal: string };

export function WhatsAppFab({ message, chat }: { message?: string; chat?: FabChat }) {
  const page = usePageLabel();
  // Select the boolean, not the path, so the bar re-renders only when it flips.
  const feeFirst = useRouterState({ select: (st) => !showsFeeFirst(st.location.pathname) });
  // Chat asks a question; the consultation button uses the page's own message
  // (it usually names the course or city) as a booking-link request.
  const whatsapp = waLink(withPageTag(chat?.message ?? CHAT_MSG, page));
  const consult = waLink(withPageTag(message ? consultRequest(message) : DEMO_MSG, page));
  return (
    <>
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={CHAT_CTA}
        className="fixed bottom-5 right-5 z-50 hidden sm:block"
        data-cta-location="fab"
      >
        {/* Speech-bubble tail sits at the corner of the 24×24 mark, so the
            glyph has to sit inside the inscribed square or the tail clips
            the round. ~70% of the disc keeps the whole logo in the circle. */}
        <span className="relative flex items-center justify-center overflow-hidden rounded-full bg-white shadow-2xl animate-wa-bob h-16 w-16 md:h-[68px] md:w-[68px] ring-[3px] ring-[#25D366]/35">
          <BrandIcon name="whatsapp" size={42} className="md:!h-[46px] md:!w-[46px]" />
        </span>
      </a>

      <div
        className="sm:hidden fixed bottom-3 inset-x-2 z-50 grid grid-cols-2 gap-1.5 rounded-2xl bg-white p-1.5 shadow-2xl ring-1 ring-ink/10"
        data-cta-location="sticky"
        aria-label="Contact Learn With Smile"
      >
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn btn-wa btn-sm ${BAR_BTN}`}
          data-cta-goal={chat?.goal ?? "whatsapp_chat"}
        >
          <BrandIcon name="whatsapp" size={14} color="#053b1e" /> {chat?.label ?? CHAT_CTA}
        </a>
        {feeFirst && !chat ? (
          <Link
            to="/english-class-fees-india"
            className={`btn btn-ink btn-sm ${BAR_BTN}`}
            data-cta-goal="fees_from_bar"
          >
            <span>
              <FeeText text="From ₹999/mo" /> · Fees
            </span>
            <Icon name="caret-right" size={12} />
          </Link>
        ) : (
          <a
            href={consult}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-sun btn-sm ${BAR_BTN}`}
            data-cta-goal="free_consultation"
          >
            <Icon name="compass" size={14} /> {DEMO_CTA}
          </a>
        )}
      </div>
    </>
  );
}
