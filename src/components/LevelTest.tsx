import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";

import { BrandIcon } from "@/components/BrandIcon";
import { Icon, type IconName } from "@/components/Icon";
import { BoloParrot, type BoloPose } from "@/components/mascots/BoloParrot";
import { MithuMacaw, type MithuPose } from "@/components/mascots/MithuMacaw";
import {
  FIXED_CLASSES_OPTIONS,
  FIXED_CLASSES_QUESTION,
  LEVEL_BANDS,
  LEVEL_DEADLINES,
  LEVEL_GOALS,
  LEVEL_MAX,
  LEVEL_OPTIONS,
  LEVEL_QUESTIONS,
  LEVEL_SMALL_PRINT,
  LEVEL_TAPS,
  NOT_NOW_LINE,
  bandFor,
  levelMessage,
  roomFor,
  NOT_YET_GUIDE,
  type LevelBandId,
  type LevelDeadline,
  type LevelGoal,
} from "@/lib/level-test";
import { tone } from "@/lib/tones";
import { usePageLabel } from "@/lib/use-page-label";
import {
  CHAT_CTA,
  DEMO_CTA,
  SHARE_LEVEL_HREF,
  chatHref,
  waLink,
  withPageTag,
} from "@/lib/whatsapp";

/**
 * The 1-minute level check (December 2026), English only. Bolo the parakeet
 * hosts: he asks, listens, thinks, reads and holds the mic. Mithu the macaw
 * arrives once on the result and hands over to the teacher.
 *
 * Screens: 0 intro · 1–4 can-do questions · 5 goal · 6 deadline · 7 fixed
 * classes · 8 working out · 9 result. Seven taps, seven stars.
 *
 * Motion rules: CSS transform and opacity only, once per step change (200 ms
 * slide, one pulse on the tapped answer, a 600 ms meter, one star burst on A2
 * and above). Nothing loops; the mascots change pose, they do not animate.
 * With reduced motion everything appears at once and screen 8 is skipped.
 * Scoring and the WhatsApp text live in src/lib/level-test.ts.
 */

const Q = LEVEL_QUESTIONS.length; // 4
const GOAL = Q + 1; // 5
const DEADLINE = Q + 2; // 6
const FIXED = Q + 3; // 7
const WORKING = Q + 4; // 8
const RESULT = Q + 5; // 9
const ADVANCE_MS = 200;
const WORKING_MS = 900;

/** Bolo's pose on screens 0–8. */
const POSES: BoloPose[] = [
  "wave",
  "talk",
  "listen",
  "talk",
  "listen",
  "think",
  "read",
  "mic",
  "think",
];

const ANSWER_LOOK: { icon: IconName; tone: number }[] = [
  { icon: "smile", tone: 0 },
  { icon: "puzzle", tone: 1 },
  { icon: "rocket", tone: 3 },
];
const GOAL_ICON: Record<LevelGoal, IconName> = {
  interviews: "user",
  meetings: "headset",
  studies: "school",
  confidence: "trend",
};
const DEADLINE_ICON: Record<LevelDeadline, IconName> = {
  "1m": "bolt",
  "1-3m": "calendar",
  "3-6m": "clock",
  none: "compass",
};

const BAND_LOOK: Record<
  LevelBandId,
  { tone: number; short: string; mithu: MithuPose; bolo?: BoloPose; burst: boolean }
> = {
  a1: { tone: 3, short: "A1", mithu: "explain", burst: false },
  a2: { tone: 1, short: "A2", mithu: "nod", bolo: "cheer", burst: true },
  b1: { tone: 2, short: "B1", mithu: "review", burst: true },
  b2: { tone: 0, short: "B1+–B2", mithu: "clap", bolo: "cheer", burst: true },
};

function reducedMotion() {
  return (
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

/* ------------------------------------------------------------------ state */

function useTest() {
  const [answers, setAnswers] = useState<(number | null)[]>(() => LEVEL_QUESTIONS.map(() => null));
  const [goal, setGoal] = useState<LevelGoal | null>(null);
  const [deadline, setDeadline] = useState<LevelDeadline | null>(null);
  const [fixed, setFixed] = useState<boolean | null>(null);
  const [step, setStep] = useState(0);
  const [moving, setMoving] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // The hero's one-tap question: /english-speaking-level-test?q1=0|1|2 records
  // the first answer and opens question 2.
  useEffect(() => {
    const q1 = new URLSearchParams(window.location.search).get("q1");
    if (q1 !== "0" && q1 !== "1" && q1 !== "2") return;
    setAnswers((prev) => prev.map((a, j) => (j === 0 ? Number(q1) : a)));
    setStep(2);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Each new screen: focus its heading (screen readers announce it) and bring
  // the card back into view if the page scrolled away.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    const top = sectionRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) sectionRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [step]);

  // Screen 8 shows the meter once, then the result.
  useEffect(() => {
    if (step !== WORKING) return;
    const id = window.setTimeout(() => setStep(RESULT), WORKING_MS);
    return () => window.clearTimeout(id);
  }, [step]);

  const go = (next: number) => {
    const still = reducedMotion();
    const target = next === WORKING && still ? RESULT : next;
    if (still) {
      setStep(target);
      return;
    }
    setMoving(true);
    window.setTimeout(() => {
      setStep(target);
      setMoving(false);
    }, ADVANCE_MS);
  };

  const done =
    answers.filter((a) => a !== null).length +
    (goal ? 1 : 0) +
    (deadline ? 1 : 0) +
    (fixed === null ? 0 : 1);

  return {
    answers,
    goal,
    deadline,
    fixed,
    step,
    moving,
    sectionRef,
    headingRef,
    done,
    score: answers.reduce<number>((sum, a) => sum + (a ?? 0), 0),
    start: () => go(1),
    answer(i: number, points: number) {
      if (moving) return;
      setAnswers((prev) => prev.map((a, j) => (j === i ? points : a)));
      go(i + 2);
    },
    chooseGoal(g: LevelGoal) {
      if (moving) return;
      setGoal(g);
      go(DEADLINE);
    },
    chooseDeadline(d: LevelDeadline) {
      if (moving) return;
      setDeadline(d);
      go(FIXED);
    },
    chooseFixed(f: boolean) {
      if (moving) return;
      setFixed(f);
      go(WORKING);
    },
    back() {
      if (!moving && step > 1) setStep(step - 1);
    },
    restart() {
      setAnswers(LEVEL_QUESTIONS.map(() => null));
      setGoal(null);
      setDeadline(null);
      setFixed(null);
      setStep(1);
    },
  };
}
type TestState = ReturnType<typeof useTest>;

/* ------------------------------------------------------------------ view */

export function LevelTest({ className = "" }: { className?: string }) {
  const s = useTest();
  const asking = s.step >= 1 && s.step <= FIXED;

  return (
    <section
      ref={s.sectionRef}
      id="level-test"
      data-level-test=""
      aria-labelledby="level-test-title"
      className={`lt ${className || "mb-10"} scroll-mt-20 overflow-hidden rounded-[2rem] bg-white shadow-lg ring-1 ring-ink/5`}
    >
      <div className="flex items-center justify-between gap-3 bg-tile-green px-4 py-3 md:px-6">
        <h2
          id="level-test-title"
          className="text-base font-display font-extrabold leading-tight text-white md:text-lg"
        >
          1-minute level check
        </h2>
        <span className="shrink-0 whitespace-nowrap label-shape bg-white px-2.5 py-1 text-xs font-display font-extrabold text-[#0a5c55]">
          7 taps
        </span>
      </div>

      {s.step > 0 && s.step < RESULT && <StarProgress s={s} />}

      <div className="px-4 pb-5 pt-4 md:px-6 md:pb-7" aria-live="polite">
        <div
          key={s.step}
          className={s.moving ? "opacity-0 transition-opacity duration-200" : "lt-step"}
        >
          {s.step === 0 && <Intro s={s} />}
          {asking && <Ask s={s} />}
          {s.step === WORKING && <Working s={s} />}
          {s.step === RESULT && s.goal && s.deadline && s.fixed !== null && <Result s={s} />}
        </div>
      </div>
    </section>
  );
}

function Intro({ s }: { s: TestState }) {
  return (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:gap-5">
      <BoloParrot pose="wave" size={92} perch={false} decorative className="shrink-0" />
      <div className="w-full flex-1">
        <h3
          ref={s.headingRef}
          tabIndex={-1}
          className="text-xl font-display font-extrabold leading-snug text-ink outline-none md:text-2xl"
        >
          Find your spoken English level in 1 minute.{" "}
          <span className="text-[#0a5c55]">Then hear it from a teacher.</span>
        </h3>
        <p className="mt-2 text-sm text-ink/75">
          For learners in India who already understand English.
        </p>
        <button
          type="button"
          onClick={s.start}
          className="btn btn-primary btn-lg mt-4 w-full justify-center sm:w-auto"
        >
          Start <Icon name="arrow-right" size={18} />
        </button>
      </div>
    </div>
  );
}

function Bubble({ s, kicker, children }: { s: TestState; kicker: string; children: ReactNode }) {
  return (
    <div className="flex items-end gap-2">
      <BoloParrot pose={POSES[s.step]} size={72} perch={false} decorative className="shrink-0" />
      <div className="relative mb-3 flex-1 rounded-2xl bg-slate-soft px-4 py-3">
        <span
          aria-hidden="true"
          className="absolute -left-[7px] bottom-4 h-3.5 w-3.5 rotate-45 bg-slate-soft"
        />
        <p className="relative text-xs font-display font-bold text-ink/70">{kicker}</p>
        <h3
          ref={s.headingRef}
          tabIndex={-1}
          className="relative mt-0.5 text-base font-display font-bold leading-snug text-ink outline-none"
        >
          {children}
        </h3>
      </div>
    </div>
  );
}

function canYou(q: string) {
  return `Can you ${q.charAt(0).toLowerCase()}${q.slice(1).replace(/\.$/, "?")}`;
}

function Ask({ s }: { s: TestState }) {
  let prompt: string;
  let options: ReactNode;
  if (s.step <= Q) {
    const i = s.step - 1;
    prompt = canYou(LEVEL_QUESTIONS[i]);
    options = LEVEL_OPTIONS.map((o, k) => (
      <Choice
        key={o.points}
        icon={ANSWER_LOOK[k].icon}
        tone={ANSWER_LOOK[k].tone}
        on={s.answers[i] === o.points}
        disabled={s.moving}
        onClick={() => s.answer(i, o.points)}
      >
        {o.label}
      </Choice>
    ));
  } else if (s.step === GOAL) {
    prompt = "What do you need English for most?";
    options = LEVEL_GOALS.map((g, k) => (
      <Choice
        key={g.id}
        icon={GOAL_ICON[g.id]}
        tone={k}
        on={s.goal === g.id}
        disabled={s.moving}
        onClick={() => s.chooseGoal(g.id)}
      >
        {g.label}
      </Choice>
    ));
  } else if (s.step === DEADLINE) {
    prompt = "When do you need it?";
    options = LEVEL_DEADLINES.map((d, k) => (
      <Choice
        key={d.id}
        icon={DEADLINE_ICON[d.id]}
        tone={k + 1}
        on={s.deadline === d.id}
        disabled={s.moving}
        onClick={() => s.chooseDeadline(d.id)}
      >
        {d.label}
      </Choice>
    ));
  } else {
    prompt = FIXED_CLASSES_QUESTION;
    options = FIXED_CLASSES_OPTIONS.map((f) => (
      <Choice
        key={f.label}
        icon={f.id ? "calendar" : "pause"}
        tone={f.id ? 0 : 3}
        on={s.fixed === f.id}
        disabled={s.moving}
        onClick={() => s.chooseFixed(f.id)}
      >
        {f.label}
      </Choice>
    ));
  }
  return (
    <>
      <Bubble s={s} kicker={`Step ${s.step} of ${LEVEL_TAPS}`}>
        {prompt}
      </Bubble>
      <div className={`mt-3 grid gap-2.5 ${s.step === GOAL ? "sm:grid-cols-2" : ""}`}>
        {options}
      </div>
      {s.step > 1 && (
        <button
          type="button"
          onClick={s.back}
          disabled={s.moving}
          className="mt-3 inline-flex min-h-[48px] items-center gap-1.5 rounded-full px-3 text-sm font-display font-bold text-ink/70 hover:bg-paper hover:text-ink"
        >
          <Icon name="arrow-right" size={16} className="rotate-180" /> Back
        </button>
      )}
    </>
  );
}

function Choice({
  icon,
  tone: n,
  on,
  disabled,
  onClick,
  children,
}: {
  icon: IconName;
  tone: number;
  on: boolean;
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  const t = tone(n);
  return (
    <button
      type="button"
      aria-pressed={on}
      disabled={disabled}
      onClick={onClick}
      className={`flex min-h-[52px] w-full items-center gap-3 rounded-2xl px-3 py-2 text-left text-[15px] font-display font-bold text-ink transition-[filter] hover:brightness-[0.97] ${t.soft} ${
        on ? "lt-pulse ring-2 ring-[#0a5c55]" : ""
      }`}
    >
      <span
        aria-hidden="true"
        className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${t.solid}`}
      >
        <Icon name={icon} size={20} />
      </span>
      <span className="flex-1">{children}</span>
      {on && <Icon name="check" size={20} className="text-[#0a5c55]" />}
    </button>
  );
}

function StarProgress({ s }: { s: TestState }) {
  return (
    <div className="px-4 pt-4 md:px-6">
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={LEVEL_TAPS}
        aria-valuenow={s.done}
        aria-label={`${s.done} of ${LEVEL_TAPS} answered`}
      >
        <ol className="flex items-center justify-between gap-1">
          {Array.from({ length: LEVEL_TAPS }, (_, i) => {
            const filled = i < s.done;
            const current = i + 1 === s.step;
            return (
              <li key={i}>
                <span
                  className={`grid h-8 w-8 place-items-center rounded-full transition-colors ${
                    filled
                      ? "bg-sunshine text-ink"
                      : current
                        ? "bg-[#0a5c55] text-white"
                        : "bg-slate-soft text-ink/40"
                  }`}
                >
                  <Icon name="star" size={16} filled={filled} />
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function Working({ s }: { s: TestState }) {
  return (
    <div className="flex items-center gap-3 py-2">
      <BoloParrot pose="think" size={72} perch={false} decorative className="shrink-0" />
      <div className="flex-1">
        <h3
          ref={s.headingRef}
          tabIndex={-1}
          className="font-display font-bold text-ink outline-none"
        >
          Working out your level…
        </h3>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-soft">
          <div className="lt-meter-fill h-full w-full rounded-full bg-sunshine" />
        </div>
      </div>
    </div>
  );
}

const BURST: [string, string][] = [
  ["-14px", "-16px"],
  ["10px", "-22px"],
  ["30px", "-10px"],
];

function Result({ s }: { s: TestState }) {
  const page = usePageLabel();
  const goal = s.goal as LevelGoal;
  const deadline = s.deadline as LevelDeadline;
  const fixed = s.fixed as boolean;
  const band = bandFor(s.score);
  const look = BAND_LOOK[band.id];
  const room = roomFor(s.score, goal, deadline);
  const notYet = room === null;
  const canBook = !notYet && fixed;
  const t = tone(look.tone);
  const idx = LEVEL_BANDS.findIndex((b) => b.id === band.id);
  const answers = { score: s.score, goal, deadline, fixed };
  const consult = waLink(withPageTag(levelMessage(answers, "consult"), page));
  const voice = waLink(withPageTag(levelMessage(answers, "voice"), page));

  return (
    <div>
      {!fixed && (
        <div className="mb-4 flex items-center gap-3 rounded-2xl bg-amber-soft p-3">
          <BoloParrot pose="oops" size={56} perch={false} decorative className="shrink-0" />
          <p className="text-sm font-display font-bold text-ink">{NOT_NOW_LINE}</p>
        </div>
      )}

      <div className="flex items-end gap-2">
        {look.bolo && fixed && (
          <BoloParrot
            pose={look.bolo}
            size={50}
            perch={false}
            decorative
            className="-mr-3 shrink-0"
          />
        )}
        <MithuMacaw
          pose={look.mithu}
          size={look.bolo && fixed ? 58 : 66}
          perch={false}
          decorative
          className="lt-enter shrink-0"
        />
        <div className="relative min-w-0 flex-1 pb-1">
          {look.burst && (
            <span aria-hidden="true" className="lt-burst pointer-events-none absolute left-3 top-1">
              {BURST.map(([x, y]) => (
                <span
                  key={x}
                  className="absolute text-sunshine"
                  style={{ ["--x" as string]: x, ["--y" as string]: y }}
                >
                  <Icon name="star" size={12} filled />
                </span>
              ))}
            </span>
          )}
          <p
            className={`text-xs font-display font-extrabold uppercase tracking-[0.12em] whitespace-nowrap ${t.text}`}
          >
            Your level · {s.score}/{LEVEL_MAX}
          </p>
          <h3
            ref={s.headingRef}
            tabIndex={-1}
            className="mt-0.5 text-lg font-display font-extrabold leading-tight text-ink outline-none md:text-xl"
          >
            {band.name} ({band.cefr})
          </h3>
        </div>
      </div>

      <div className="mt-4" aria-hidden="true">
        <div className="h-3 overflow-hidden rounded-full bg-slate-soft">
          <div
            className={`lt-meter-fill h-full rounded-full ${t.solid}`}
            style={{ width: `${((idx + 1) / LEVEL_BANDS.length) * 100}%` }}
          />
        </div>
        <ol className="mt-1.5 grid grid-cols-4 text-center text-xs font-display font-bold">
          {LEVEL_BANDS.map((b, i) => (
            <li key={b.id} className={i === idx ? t.text : "text-ink/60"}>
              {BAND_LOOK[b.id].short}
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-4 font-display font-bold text-ink">{band.headline}</p>
      <p className="mt-1 text-sm text-ink/80">{band.meaning}</p>

      <div className={`mt-4 rounded-2xl p-4 ${t.soft}`}>
        <p className={`text-xs font-display font-extrabold uppercase tracking-[0.14em] ${t.text}`}>
          {notYet ? "Read first" : "Start with"}
        </p>
        <p className="mt-1 flex items-center gap-2 font-display font-extrabold text-ink">
          <span
            aria-hidden="true"
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${t.solid}`}
          >
            <Icon name="school" size={17} />
          </span>
          <Link
            to={room ? room.path : NOT_YET_GUIDE.path}
            className="inline-flex min-h-[44px] items-center underline decoration-2 underline-offset-4"
          >
            {room ? room.title : NOT_YET_GUIDE.title}
          </Link>
        </p>
        {room && <p className="mt-2 text-sm font-display font-bold text-ink">{room.fee}</p>}
      </div>

      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
        {canBook && (
          <a
            href={consult}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg justify-center"
            data-cta-goal="level_test_consultation"
          >
            <Icon name="compass" size={18} /> <span>{DEMO_CTA}</span>
          </a>
        )}
        <a
          href={voice}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn btn-lg justify-center ${canBook ? "btn-outline" : "btn-primary"}`}
          data-cta-goal="level_test_voice_note"
        >
          <Icon name="mic" size={18} /> <span>Send a voice note</span>
        </a>
      </div>
      <p className="mt-2 text-center text-sm sm:text-left">
        or{" "}
        <a
          href={chatHref(undefined, page)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center gap-1.5 font-display font-bold text-[#0b6e3a] underline underline-offset-4"
          data-cta-goal="level_test_chat"
        >
          <BrandIcon name="whatsapp" size={16} color="#0b6e3a" /> {CHAT_CTA.replace("Ask", "ask")}
        </a>
      </p>
      <p className="mt-1 text-xs text-ink/70">{LEVEL_SMALL_PRINT}</p>
      <a
        href={SHARE_LEVEL_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-brand-soft px-4 text-sm font-display font-bold text-ink"
        data-cta-goal="level_test_share"
      >
        <BrandIcon name="whatsapp" size={16} color="#0b6e3a" /> Send this check to a friend
      </a>
      <button
        type="button"
        onClick={s.restart}
        className="mt-2 inline-flex min-h-[48px] items-center gap-1.5 rounded-full px-3 text-sm font-display font-bold text-ink/70 hover:bg-paper hover:text-ink"
      >
        <Icon name="refresh" size={16} /> Take it again
      </button>
    </div>
  );
}
