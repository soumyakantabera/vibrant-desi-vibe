import { BrandIcon, GoogleG } from "./BrandIcon";
import { Icon } from "./Icon";
import { LEVEL_OPTIONS, LEVEL_QUESTIONS, LEVEL_TAPS, LEVEL_TEST_PATH } from "@/lib/level-test";
import { RATING } from "@/lib/rating";
import { CHAT_CTA } from "@/lib/whatsapp";

const ANSWER_BG = ["bg-tile-green", "bg-tile-saffron", "bg-tile-violet"];

/** Where each result starts, lowest step first (roomFor in lib/level-test.ts). */
const STEPS = [
  { level: "A1", course: "Basic", slug: "spoken-english", h: "h-[1.15rem]", bg: "bg-tile-red" },
  {
    level: "A2",
    course: "Fundamentals",
    slug: "communication-fundamentals",
    h: "h-6",
    bg: "bg-tile-saffron",
  },
  {
    level: "B1",
    course: "Intermediate",
    slug: "intermediate-english",
    h: "h-[1.9rem]",
    bg: "bg-tile-green",
  },
  {
    level: "B1+",
    course: "Interactive",
    slug: "interactive-speaking",
    h: "h-9",
    bg: "bg-tile-blue",
  },
] as const;

/** Question 1 without its examples, which the test shows on the next visit to it. */
const question = `Can you ${LEVEL_QUESTIONS[0].charAt(0).toLowerCase()}${LEVEL_QUESTIONS[0].slice(1).split(":")[0]}?`;

/**
 * Phones, in every page head: the level test itself, already on question 1.
 * A tap opens the test at question 2 with that answer saved (`?q1=`). The
 * staircase under it shows where a result can place you; on a course page
 * that course's step is marked.
 */
export function LevelStarter({ courseSlug, chat }: { courseSlug?: string; chat: string }) {
  const here = STEPS.find((s) => s.slug === courseSlug);
  return (
    <div className="mt-3 sm:hidden">
      <div
        className="rounded-2xl bg-white p-3 text-ink min-[350px]:p-4 shadow-md"
        data-level-starter=""
      >
        <p className="flex items-center justify-between gap-2 text-xs font-bold text-ink/75">
          <span className="inline-flex items-center gap-1.5 text-brand-deep">
            <Icon name="target" size={15} /> 1-minute level test
          </span>
          <span className="inline-flex items-center gap-1" aria-hidden="true">
            {Array.from({ length: LEVEL_TAPS }, (_, i) => (
              <i
                key={i}
                className={`h-2 rounded-full ${i === 0 ? "w-4 bg-tile-green" : "w-2 bg-ink/20"}`}
              />
            ))}
          </span>
          <span className="sr-only">{`Question 1 of ${LEVEL_TAPS}`}</span>
        </p>
        <p className="mt-2 text-balance font-display text-base font-extrabold leading-snug text-ink">
          {question.split(" in ")[0]} in{" "}
          <span className="whitespace-nowrap">{question.split(" in ")[1]}</span>
        </p>
        <ul className="mt-3 grid grid-cols-3 gap-2" aria-label="Your answer">
          {LEVEL_OPTIONS.map((o, i) => (
            <li key={o.points}>
              <a
                href={`${LEVEL_TEST_PATH}?q1=${o.points}#level-test`}
                rel="nofollow"
                data-cta-goal="level_test"
                className={`grid min-h-12 place-items-center rounded-xl px-1 text-center font-display text-xs font-bold leading-tight text-white active:brightness-90 ${ANSWER_BG[i]}`}
              >
                {o.label}
              </a>
            </li>
          ))}
        </ul>
        <ol
          className="mt-4 grid grid-cols-[1fr_minmax(max-content,1.45fr)_minmax(max-content,1.35fr)_minmax(max-content,1.2fr)] items-end gap-1"
          aria-label={`Four steps, from around A1 to B1 plus: ${STEPS.map((s) => s.course).join(", ")}.${here ? ` This page is ${here.course}.` : ""}`}
        >
          {STEPS.map((s) => (
            <li key={s.level} className="min-w-0 text-center">
              <span
                className={`grid place-items-center rounded-t-md text-[12px] font-extrabold leading-none text-white ${s.h} ${s.bg}`}
              >
                {s.level}
              </span>
              <span
                className={`mt-1 block rounded-sm py-0.5 text-[12px] leading-tight tracking-tight ${here === s ? "-mx-0.5 bg-ink font-bold text-white" : "font-semibold text-ink/80"}`}
              >
                {s.course}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-3 grid gap-2 text-white min-[350px]:grid-cols-2">
        <a
          href={chat}
          target="_blank"
          rel="noopener noreferrer"
          data-cta-goal="whatsapp_chat"
          className="flex min-h-14 items-center gap-1.5 rounded-xl bg-wa px-2 min-[380px]:gap-2 min-[380px]:px-3 py-1 leading-tight text-ink shadow-md"
        >
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white">
            <BrandIcon name="whatsapp" size={18} />
          </span>
          <span className="text-[12px]">
            <b className="block whitespace-nowrap">{CHAT_CTA}</b>Reply in 24 hours
          </span>
        </a>
        <a
          href={RATING.readUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-14 items-center gap-1.5 rounded-xl bg-tile-blue px-2 min-[380px]:gap-2 min-[380px]:px-3 py-1 leading-tight text-white shadow-md"
        >
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white">
            <GoogleG className="h-4 w-4" />
          </span>
          <span className="text-[12px]">
            <b className="flex items-center gap-1">
              {RATING.value} <Icon name="star" size={13} variant="fill" className="text-sunshine" />{" "}
              {RATING.source}
            </b>
            {`${RATING.count} reviews`}
          </span>
        </a>
      </div>
    </div>
  );
}
