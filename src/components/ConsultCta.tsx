import { Link } from "@tanstack/react-router";
import { BrandIcon } from "./BrandIcon";
import { FactBlocks, type FactBlock } from "./FactBlocks";
import { Icon } from "./Icon";
import { LevelStarter } from "./LevelStarter";
import { CHAT_CTA, CONSULT_SUBTITLE, DEMO_CTA, chatHref } from "@/lib/whatsapp";
import { CONSULTATION_PATH } from "@/lib/consultation";
import { LEVEL_TEST_PATH } from "@/lib/level-test";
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
  /** Show the facts line under the buttons. */
  facts?: boolean;
  factsText?: string;
  /** Page heads: one full-width button, then the level test (question 1 on phones, a link on wider screens) and WhatsApp. */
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
  const sub = dark ? "text-white/85" : "text-ink/70";
  const dates = nextDatesLine(courseSlug);
  return (
    <div
      className={`consult-cta w-full ${levelTest ? "max-w-2xl" : ""} ${className}`}
      data-consult-cta
    >
      <div className={`flex flex-col gap-3 ${levelTest ? "" : "sm:flex-row sm:items-start"}`}>
        <div className={levelTest ? "w-full" : "w-full sm:w-auto"}>
          <Link
            to={CONSULTATION_PATH}
            hash="level-test"
            className={`btn btn-sun btn-lg w-full ${levelTest ? "" : "sm:w-auto sm:min-w-[17rem]"}`}
            data-cta-goal="consultation"
          >
            <Icon name="compass" size={19} />
            <span className="leading-tight">
              {DEMO_CTA}
              {levelTest && (
                <span className="block text-[13px] font-semibold sm:hidden">
                  {CONSULT_SUBTITLE}
                </span>
              )}
            </span>
          </Link>
          <p
            className={`${levelTest ? "hidden sm:block" : ""} mt-1.5 text-center text-[13px] font-semibold ${sub}`}
          >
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
        <LevelStarter courseSlug={courseSlug} chat={chatHref(chatMessage ?? message, page)} />
      )}
      {levelTest ? (
        <ul
          className={`mt-2 hidden flex-wrap justify-center gap-x-6 text-[15px] sm:flex font-semibold ${dark ? "text-white" : "text-brand-deep"}`}
        >
          <li>
            <Link
              to={LEVEL_TEST_PATH}
              hash="level-test"
              className="inline-flex min-h-[44px] items-center gap-1.5 underline underline-offset-4"
              data-cta-goal="level_test"
            >
              <Icon name="target" size={16} /> Check your level in 1 minute
            </Link>
          </li>
          <li>
            <a
              href={chatHref(chatMessage ?? message, page)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 underline underline-offset-4"
              data-cta-goal="whatsapp_chat"
            >
              <BrandIcon name="whatsapp" size={16} color={dark ? "#ffffff" : "#0b6e3a"} />
              {CHAT_CTA}
            </a>
          </li>
        </ul>
      ) : (
        <p className="mt-2 text-center sm:hidden">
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
            className={`mt-3 text-sm leading-relaxed ${dark ? "text-white/90" : "text-ink/75"} max-w-xl`}
          >
            {factsText}
          </p>
        ) : (
          <FactBlocks
            tone={tone}
            items={factItems}
            className={`mt-3 max-w-2xl text-left ${factsClassName}`}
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
      className={`btn btn-sun ${size === "lg" ? "btn-lg" : ""} ${className}`}
      data-cta-goal="consultation"
    >
      <Icon name="compass" size={size === "lg" ? 19 : 16} />
      <span>{DEMO_CTA}</span>
    </Link>
  );
}
