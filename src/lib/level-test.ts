/**
 * The 1-minute spoken English self-check at /english-speaking-level-test,
 * also embedded on /course-consultation (December 2026).
 *
 * A self-assessment, not an exam. Seven taps: four can-do statements, one per
 * level, scored 2 / 1 / 0 (out of 8), then the learner's goal, deadline and
 * whether they can attend 3 fixed live classes a week. The result names a
 * rough band and one course, then opens WhatsApp with every answer written in,
 * so the consultation starts with what a teacher needs to hear.
 *
 * English only. Kept free of Vite-only imports so the prerender and llms
 * builders read the same questions and bands the page renders.
 */
import { LINEUP } from "@/lib/fees";

export const LEVEL_TEST_PATH = "/english-speaking-level-test";

export const LEVEL_QUESTIONS: string[] = [
  "Introduce yourself in 3–4 sentences: name, city, work or studies.",
  "Tell someone what you did last weekend, in the past tense.",
  "Speak for one minute on a familiar topic without stopping, with tenses mostly right.",
  "Speak in a meeting or an interview, even with an unexpected question, without freezing.",
];

/** Highest possible score: 2 points per question. */
export const LEVEL_MAX = LEVEL_QUESTIONS.length * 2;

export const LEVEL_OPTIONS = [
  { label: "Yes, easily", points: 2 },
  { label: "With difficulty", points: 1 },
  { label: "Not yet", points: 0 },
] as const;

export type LevelGoal = "interviews" | "meetings" | "studies" | "confidence";
export const LEVEL_GOALS: { id: LevelGoal; label: string; say: string }[] = [
  { id: "interviews", label: "Placements and interviews", say: "placements and interviews" },
  {
    id: "meetings",
    label: "Meetings, client calls and emails",
    say: "meetings and client calls",
  },
  {
    id: "studies",
    label: "Higher studies and presentations",
    say: "higher studies and presentations",
  },
  { id: "confidence", label: "Confidence at work", say: "confidence at work" },
];

export type LevelDeadline = "1m" | "1-3m" | "3-6m" | "none";
export const LEVEL_DEADLINES: { id: LevelDeadline; label: string; say: string }[] = [
  { id: "1m", label: "Within 1 month", say: "within 1 month" },
  { id: "1-3m", label: "1–3 months", say: "1–3 months" },
  { id: "3-6m", label: "3–6 months", say: "3–6 months" },
  { id: "none", label: "No fixed date", say: "no fixed date" },
];

export const FIXED_CLASSES_QUESTION = "Can you attend 3 fixed live classes a week?";
export const FIXED_CLASSES_OPTIONS = [
  { id: true, label: "Yes" },
  { id: false, label: "Not right now" },
] as const;
export const NOT_NOW_LINE =
  "Live batches need 3 fixed classes a week. Come back when you can attend.";

export const LEVEL_SMALL_PRINT =
  "Your band is a rough level, not a certificate. There is no charge for the consultation or the voice-note review.";

/** Seven taps in all: four questions, goal, deadline, fixed classes. */
export const LEVEL_TAPS = LEVEL_QUESTIONS.length + 3;

export type LevelBandId = "a1" | "a2" | "b1" | "b2";
export type LevelBand = {
  id: LevelBandId;
  /** Score range, inclusive, out of LEVEL_MAX (8). */
  min: number;
  max: number;
  name: string;
  /** Rough CEFR neighbourhood. Not a certificate. */
  cefr: string;
  headline: string;
  meaning: string;
};

export const LEVEL_BANDS: LevelBand[] = [
  {
    id: "a1",
    min: 0,
    max: 2,
    name: "First sentences",
    cefr: "around A1",
    headline: "Start from the first sentence, with help in Hindi or Bengali.",
    meaning:
      "You know some words, but the sentence does not come yet. Basic Spoken English builds it step by step: the teacher explains in Hindi or Bengali and you speak in English.",
  },
  {
    id: "a2",
    min: 3,
    max: 4,
    name: "Building basics",
    cefr: "around A2",
    headline: "You understand English. Now let's get it out.",
    meaning:
      "Simple sentences work, but you stop often, switch to your own language, and tenses slip.",
  },
  {
    id: "b1",
    min: 5,
    max: 6,
    name: "Connecting sentences",
    cefr: "around B1",
    headline: "You can talk about familiar things. Let's make it correct and complete.",
    meaning: "Grammar, flow and fillers let you down in longer answers.",
  },
  {
    id: "b2",
    min: 7,
    max: 8,
    name: "Performing",
    cefr: "around B1+ to B2",
    headline: "Your English is there. Let's make it work under pressure.",
    meaning:
      "Pressure is the problem, not grammar: meetings, calls, interviews and unexpected questions.",
  },
];

export type LevelRoomId = "basic" | "fundamentals" | "intermediate" | "interactive" | "gdpi";
export type LevelRoom = { id: LevelRoomId; path: string; title: string; fee: string };

const room = (id: LevelRoomId, slug: keyof typeof LINEUP, fee: string): LevelRoom => ({
  id,
  path: LINEUP[slug].path,
  title: LINEUP[slug].name,
  fee,
});

export const LEVEL_ROOMS: Record<LevelRoomId, LevelRoom> = {
  basic: room(
    "basic",
    "spoken-english",
    `36 sessions · 3 × 70 min a week · ${LINEUP["spoken-english"].monthly}`,
  ),
  fundamentals: room(
    "fundamentals",
    "communication-fundamentals",
    `36 sessions · 3 × 70 min a week · ${LINEUP["communication-fundamentals"].monthly}`,
  ),
  intermediate: room(
    "intermediate",
    "intermediate-english",
    `48 sessions · 3 × 70 min a week · ${LINEUP["intermediate-english"].monthly}`,
  ),
  interactive: room(
    "interactive",
    "interactive-speaking",
    `36 sessions · 3 × 70 min a week · ${LINEUP["interactive-speaking"].monthly}`,
  ),
  gdpi: room(
    "gdpi",
    "gdpi-preparation",
    `13 classes in 4 weeks · ${LINEUP["gdpi-preparation"].display}`,
  ),
};

export function bandFor(score: number): LevelBand {
  return LEVEL_BANDS.find((b) => score >= b.min && score <= b.max) ?? LEVEL_BANDS[0];
}

/**
 * One course per result. GDPI only at the top band, for a placement or
 * interview within 3 months: the course is 4 weeks and its page says to join
 * about 4 weeks before (24 December 2026; it was "within 1 month", which sent
 * people with interviews in 1-3 months to a 3-month course). Scores 0-2 start
 * with Basic Spoken English.
 */
export function roomFor(score: number, goal: LevelGoal, deadline: LevelDeadline): LevelRoom {
  const band = bandFor(score);
  if (band.id === "a1") return LEVEL_ROOMS.basic;
  if (band.id === "a2") return LEVEL_ROOMS.fundamentals;
  if (band.id === "b1") return LEVEL_ROOMS.intermediate;
  const soon = deadline === "1m" || deadline === "1-3m";
  return goal === "interviews" && soon ? LEVEL_ROOMS.gdpi : LEVEL_ROOMS.interactive;
}

export type LevelAnswers = {
  score: number;
  goal: LevelGoal;
  deadline: LevelDeadline;
  fixed: boolean;
};

/**
 * The WhatsApp message, word for word as the plan sets it. `voice` swaps the
 * last sentence for the voice-note one.
 */
export function levelMessage(a: LevelAnswers, kind: "consult" | "voice" = "consult"): string {
  const band = bandFor(a.score);
  const goal = LEVEL_GOALS.find((g) => g.id === a.goal)?.say ?? a.goal;
  const deadline = LEVEL_DEADLINES.find((d) => d.id === a.deadline)?.say ?? a.deadline;
  const ask =
    kind === "voice" ? "I'm sending my voice note now." : "I'd like to book a course consultation.";
  const cap = deadline.charAt(0).toUpperCase() + deadline.slice(1);
  return `Hi, I took the level check. Score: ${a.score}/${LEVEL_MAX} (${band.cefr}). Goal: ${goal}. Deadline: ${cap}. Fixed classes: ${a.fixed ? "yes" : "not right now"}. City: ___. ${ask}`;
}

/** "0–2" style range for a band, for keys and copy. */
export function bandRange(b: LevelBand): string {
  return `${b.min}–${b.max}`;
}

const R = LEVEL_ROOMS;
/** Plain-text scoring key, rendered on the page so it works without JavaScript. */
export const LEVEL_KEY_ROWS: string[][] = LEVEL_BANDS.map((b) => [
  bandRange(b),
  `${b.name} (${b.cefr})`,
  b.id === "a1"
    ? `${R.basic.title}: ${R.basic.fee}`
    : b.id === "b1"
      ? `${R.intermediate.title}: ${R.intermediate.fee}`
      : b.id === "b2"
        ? `${R.interactive.title}: ${R.interactive.fee} (interview within 3 months: ${R.gdpi.title}, ${R.gdpi.fee})`
        : `${R.fundamentals.title}: ${R.fundamentals.fee}`,
]);
