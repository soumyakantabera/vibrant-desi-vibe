import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/Icon";
import { LINEUP, type CourseSlug } from "@/lib/fees";

/** Colour of the card peeking out behind: theme hues, lit from the top left. */
export type TiltBack = "green" | "blue" | "saffron" | "violet" | "teal" | "red" | "sun";

/** The two numbers under a snapshot: big text, one small line each. */
export type SnapTotal = readonly [{ big: string; small: string }, { big: string; small: string }];

/** Pages about more than one course. */
export const ALL_COURSES_TOTAL: SnapTotal = [
  {
    big: `${LINEUP["spoken-english"].sessions} or ${LINEUP["intermediate-english"].sessions} sessions`,
    small: "live, in 3 or 4 months",
  },
  { big: `${LINEUP["spoken-english"].classMinutes} min`, small: "in every class" },
];

/** One course: "36 sessions, live, in 3 months" and "70 min, in every class". */
export function courseTotal(slug: CourseSlug): SnapTotal {
  const c = LINEUP[slug];
  return [
    { big: `${c.sessions} sessions`, small: `live, in ${c.stayShort}` },
    { big: c.classMinutes ? `${c.classMinutes} min` : "60 or 90 min", small: "in every class" },
  ];
}

/** The same bar under every snapshot, so the numbers always look and sit the same. */
export function SnapTotals({ total }: { total: SnapTotal }) {
  return (
    <ul className="tilt-totals">
      {total.map((t) => (
        <li key={t.big}>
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
  children,
}: {
  back: TiltBack;
  /** What the picture shows, for screen readers. */
  label: string;
  lean?: "right" | "left";
  /** Class of the object itself: paper, blackboard, ticket. */
  card?: string;
  /** Total sessions and class length, in the bar under the card. */
  total?: SnapTotal;
  children: ReactNode;
}) {
  return (
    <div className={`tilt-stage ${lean === "left" ? "tilt-left" : ""}`} lang="en-IN">
      <div className="tilt-back" style={{ background: BACK[back] }} aria-hidden="true" />
      <aside className={`tilt-card ${card}`} aria-label={label}>
        {children}
      </aside>
      <SnapTotals total={total} />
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
  icon: IconName;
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
  total,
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
    <TiltStage back={back} lean={lean} label={label} card="tilt-course" total={total}>
      <div className={`tilt-panel ${panel}`}>{children}</div>
      <p className="tilt-line">
        {line} <span className="snap-mark">{mark}</span>
      </p>
      <ul className="tilt-facts">
        {facts.map((f) => (
          <li key={f.top} className={`f-${f.tone}`}>
            <span aria-hidden="true">
              <Icon name={f.icon} size={17} />
            </span>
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
            <li className="tilt-flag">
              <Icon name="trophy" size={18} />
              <span className="sr-only">Exam</span>
            </li>
          </ol>
        </div>
      )}
    </TiltStage>
  );
}
