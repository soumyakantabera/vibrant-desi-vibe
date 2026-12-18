import { Link } from "@tanstack/react-router";
import { BrandIcon } from "./BrandIcon";
import { FactBlocks, type FactBlock } from "./FactBlocks";
import { Icon } from "./Icon";
import { CHAT_CTA, CONSULT_SUBTITLE, DEMO_CTA, chatHref } from "@/lib/whatsapp";
import { CONSULTATION_PATH } from "@/lib/consultation";
import { LEVEL_OPTIONS, LEVEL_QUESTIONS, LEVEL_TEST_PATH } from "@/lib/level-test";
import { nextDatesLine } from "@/lib/batch-dates";
import { usePageLabel } from "@/lib/use-page-label";

/**
 * The one call to action (December 2026). **Book a consultation** sells;
 * WhatsApp is the quieter second option.
 *
 * Phone: a full-width button at least 52 px tall, "Free · live with an English teacher" under it, then "or ask on WhatsApp" as a text link.
 * Computer: the same button and subtitle, with Ask on WhatsApp as a green
 * button beside it. The facts line follows, so the fee and format are read
 * before anyone taps.
 *
 * Every instance carries data-consult-cta; the phone sticky bar hides while
 * one is on screen, so the two never repeat each other.
 */
export function ConsultCta({
  message,
  chatMessage,
  tone = "light",
  align = "left",
  facts = true,
  factsText,
  levelTest = false,
  courseSlug,
  factsClassName = "",
  factItems,
  className = "",
}: {
  /** Page-specific consultation message, e.g. waConsult("Interactive Speaking"). */
  message?: string;
  /** Page-specific chat message; defaults to the consultation message. */
  chatMessage?: string;
  /** "dark" on green or ink backgrounds. */
  tone?: "light" | "dark";
  align?: "left" | "center";
  /** Show the facts line under the buttons. */
  facts?: boolean;
  factsText?: string;
  /** Add a "Check your level" button beside WhatsApp (course heroes). */
  levelTest?: boolean;
  /** Course slug, so the hero can show that course's next batch date. */
  courseSlug?: string;
  /** Extra classes for the facts blocks, e.g. "lg:hidden" when a page shows them elsewhere. */
  factsClassName?: string;
  /** Override the fact blocks, e.g. without the fee. */
  factItems?: readonly FactBlock[];
  className?: string;
}) {
  const page = usePageLabel();
  const dark = tone === "dark";
  const center = align === "center";
  const sub = dark ? "text-white/85" : "text-ink/70";
  const dates = nextDatesLine(courseSlug);
  return (
    <div
      className={`consult-cta w-full ${levelTest ? "max-w-2xl" : ""} ${center ? "text-center" : ""} ${className}`}
      data-consult-cta
    >
      <div
        className={`flex flex-col gap-3 ${levelTest ? "" : "sm:flex-row sm:items-start"} ${center && !levelTest ? "sm:justify-center" : ""}`}
      >
        <div className={levelTest ? "w-full" : "w-full sm:w-auto"}>
          <Link
            to={CONSULTATION_PATH}
            hash="level-test"
            className={`btn btn-sun btn-lg consult-btn w-full ${levelTest ? "" : "sm:w-auto sm:min-w-[17rem]"}`}
            data-cta-goal="consultation"
          >
            <Icon name="compass" size={19} />
            <span>{DEMO_CTA}</span>
          </Link>
          <p className={`mt-1.5 text-center text-[13px] font-semibold ${sub}`}>
            {CONSULT_SUBTITLE}
          </p>
        </div>
        <a
          href={chatHref(chatMessage ?? message, page)}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn btn-lg hidden whitespace-nowrap ${levelTest ? "" : "sm:inline-flex"} ${dark ? "wa-btn" : "btn-outline-wa"}`}
          data-cta-goal="whatsapp_chat"
        >
          <BrandIcon name="whatsapp" size={18} color="#053b1e" />
          <span>{CHAT_CTA}</span>
        </a>
      </div>
      {levelTest && dates && (
        <p className={`mt-2 text-center text-[13px] font-semibold ${sub}`}>{dates}</p>
      )}
      {levelTest && (
        <div
          className={`mt-2.5 rounded-2xl p-2 sm:p-2.5 ${dark ? "quick-check" : "bg-amber-soft"}`}
        >
          <p
            className={`text-[13px] font-display font-bold leading-snug ${dark ? "text-white" : "text-ink"}`}
          >
            Can you {LEVEL_QUESTIONS[0].charAt(0).toLowerCase()}
            {LEVEL_QUESTIONS[0].slice(1).replace(/\.$/, "?")}
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1.5 sm:gap-2">
            {LEVEL_OPTIONS.map((o) => (
              <a
                key={o.points}
                href={`${LEVEL_TEST_PATH}?q1=${o.points}#level-test`}
                className={`btn qc-btn qc-${o.points} min-h-[40px] justify-center px-2 text-center text-[13px]`}
                data-cta-goal="hero_quick_check"
              >
                {o.label}
              </a>
            ))}
          </div>
          <Link
            to={LEVEL_TEST_PATH}
            hash="level-test"
            className="btn qc-full mt-1.5 min-h-[40px] w-full justify-center text-[13px]"
            data-cta-goal="level_test"
          >
            <Icon name="target" size={16} />
            <span>Take the full level test</span>
            <span className="font-semibold opacity-70">· 1 min, 7 taps</span>
          </Link>
        </div>
      )}
      {levelTest ? (
        <p className={`mt-1 ${center ? "" : "text-center"}`}>
          <a
            href={chatHref(chatMessage ?? message, page)}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-[44px] items-center gap-1.5 px-2 text-[15px] font-semibold underline underline-offset-4 ${dark ? "text-white" : "text-brand-deep"}`}
            data-cta-goal="whatsapp_chat"
          >
            <BrandIcon name="whatsapp" size={16} color={dark ? "#ffffff" : "#0b6e3a"} />
            <span>or ask on WhatsApp</span>
          </a>
        </p>
      ) : (
        <p className={`mt-2 sm:hidden ${center ? "" : "text-center"}`}>
          <a
            href={chatHref(chatMessage ?? message, page)}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-[48px] items-center gap-1.5 px-2 text-[15px] font-semibold underline underline-offset-4 ${dark ? "text-white" : "text-brand-deep"}`}
            data-cta-goal="whatsapp_chat"
          >
            or ask on WhatsApp
          </a>
        </p>
      )}
      {facts &&
        (factsText ? (
          <p
            className={`mt-3 text-sm leading-relaxed ${dark ? "text-white/90" : "text-ink/75"} ${center ? "mx-auto max-w-xl" : "max-w-xl"}`}
          >
            {factsText}
          </p>
        ) : (
          <FactBlocks
            tone={tone}
            items={factItems}
            className={`mt-3 text-left ${center ? "mx-auto max-w-2xl" : "max-w-2xl"} ${factsClassName}`}
          />
        ))}
    </div>
  );
}

/**
 * A lone Book a consultation button for rows that already carry their own
 * WhatsApp button. Like every Book button, it goes through the level check.
 */
export function ConsultButton({
  size = "lg",
  className = "",
}: {
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <Link
      to={CONSULTATION_PATH}
      hash="level-test"
      className={`btn btn-sun ${size === "lg" ? "btn-lg" : ""} consult-btn ${className}`}
      data-cta-goal="consultation"
    >
      <Icon name="compass" size={size === "lg" ? 19 : 16} />
      <span>{DEMO_CTA}</span>
    </Link>
  );
}
