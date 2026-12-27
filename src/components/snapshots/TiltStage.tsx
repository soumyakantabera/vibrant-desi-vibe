import type { ReactNode } from "react";
import { LINEUP, type CourseSlug } from "@/lib/fees";

/** Colour of the card peeking out behind: theme hues, lit from the top left. */
export type TiltBack = "green" | "blue" | "saffron" | "violet" | "teal" | "red" | "sun";

/** The two colourful number tiles of a snapshot: a very large number, then what it counts. */
export type SnapTotal = readonly [SnapNumber, SnapNumber];
/** `more` is for the alt text only: the tile keeps to a number and two words. */
type SnapNumber = { big: string; small: string; more: string };

/** Pages about more than one course. */
export const ALL_COURSES_TOTAL: SnapTotal = [
  {
    big: `${LINEUP["spoken-english"].sessions} or ${LINEUP["intermediate-english"].sessions}`,
    small: "live sessions",
    more: "in 3 or 4 months",
  },
  { big: `${LINEUP["spoken-english"].classMinutes}`, small: "minutes a class", more: "" },
];

/** One course: "36 live sessions in 3 months" and "70 minutes in every class". */
export function courseTotal(slug: CourseSlug): SnapTotal {
  const c = LINEUP[slug];
  return [
    { big: `${c.sessions}`, small: "live sessions", more: `in ${c.stayShort}` },
    { big: c.classMinutes ? `${c.classMinutes}` : "60 or 90", small: "minutes a class", more: "" },
  ];
}

/** The numbers in words, for the picture's alt text. */
export const totalText = (total: SnapTotal) =>
  `${total.map((t) => `${t.big} ${t.small} ${t.more}`.trim()).join(", ")}.`;

export function SnapTotals({ total }: { total: SnapTotal }) {
  return (
    <ul className="tilt-totals">
      {total.map((t) => (
        <li key={t.small}>
          <b>{t.big}</b> <span>{t.small}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * The home page's tilted snapshot, as a shell: a card leaning one way over a
 * coloured card leaning the other, both floating slowly (CSS:
 * src/styles/snapshots.css). Every hero puts a different object on it.
 * On phones it sits below the buttons and leans less.
 */
export function TiltStage({
  back,
  label,
  lean = "right",
  card = "",
  total = ALL_COURSES_TOTAL,
  totalInside = false,
  children,
}: {
  back: TiltBack;
  /** What the picture shows, for screen readers. */
  label: string;
  lean?: "right" | "left";
  /** Class of the object itself: paper, blackboard, ticket. */
  card?: string;
  /** Total sessions and class length: tiles under the card, and words in its alt text. */
  total?: SnapTotal;
  /** The card draws the tiles itself. */
  totalInside?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`tilt-stage ${lean === "left" ? "tilt-left" : ""}`} lang="en-IN">
      <div className="tilt-back" style={{ background: BACK[back] }} aria-hidden="true" />
      <aside className={`tilt-card ${card}`} aria-label={`${label}. ${totalText(total)}`}>
        {children}
      </aside>
      {!totalInside && <SnapTotals total={total} />}
    </div>
  );
}

const BACK: Record<TiltBack, string> = {
  green: "var(--brand)",
  blue: "var(--tile-blue)",
  saffron: "var(--tile-saffron)",
  violet: "var(--tile-violet)",
  teal: "var(--tile-teal)",
  red: "var(--tile-red)",
  sun: "var(--sunshine)",
};

export type SnapFact = {
  tone: "green" | "blue" | "sun" | "violet";
  top: string;
  sub: string;
};

/**
 * A course's tilted card, built like the home page's: the object in a panel,
 * one line with a marker stroke, two facts, and the month ending in an exam.
 */
export function CourseCard({
  back,
  lean,
  label,
  panel,
  line,
  mark,
  facts,
  exam = false,
  total = ALL_COURSES_TOTAL,
  children,
}: {
  back: TiltBack;
  lean?: "right" | "left";
  label: string;
  /** Class of the object's panel. */
  panel: string;
  line: ReactNode;
  mark: string;
  facts: [SnapFact, SnapFact];
  /** Monthly courses: the four weeks and the exam that closes them. */
  exam?: boolean;
  total?: SnapTotal;
  children: ReactNode;
}) {
  return (
    <TiltStage back={back} lean={lean} label={label} card="tilt-course" total={total} totalInside>
      <div className={`tilt-panel ${panel}`}>{children}</div>
      <p className="tilt-line">
        {line} <span className="snap-mark">{mark}</span>
      </p>
      <SnapTotals total={total} />
      <ul className="tilt-facts">
        {facts.map((f) => (
          <li key={f.top} className={`f-${f.tone}`}>
            <p>
              <b>{f.top}</b>
              {f.sub}
            </p>
          </li>
        ))}
      </ul>
      {exam && (
        <div className="tilt-exam">
          <p>
            <b>Monthly exam</b>
            <span>1 hour: write, talk, speak, listen.</span>
          </p>
          <ol aria-label="Four weeks, then the exam">
            {[1, 2, 3, 4].map((w) => (
              <li key={w}>{w}</li>
            ))}
            <li className="tilt-flag">Exam</li>
          </ol>
        </div>
      )}
    </TiltStage>
  );
}
