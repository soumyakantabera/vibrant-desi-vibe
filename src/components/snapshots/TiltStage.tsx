import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/Icon";

/** Colour of the card peeking out behind: theme hues, lit from the top left. */
export type TiltBack = "green" | "blue" | "saffron" | "violet" | "teal" | "red" | "sun";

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
  children,
}: {
  back: TiltBack;
  /** What the picture shows, for screen readers. */
  label: string;
  lean?: "right" | "left";
  /** Class of the object itself: paper, blackboard, ticket. */
  card?: string;
  children: ReactNode;
}) {
  return (
    <div className={`tilt-stage ${lean === "left" ? "tilt-left" : ""}`} lang="en-IN">
      <div className="tilt-back" style={{ background: BACK[back] }} aria-hidden="true" />
      <aside className={`tilt-card ${card}`} aria-label={label}>
        {children}
      </aside>
    </div>
  );
}

const BACK: Record<TiltBack, string> = {
  green: "linear-gradient(150deg, #35c08f, var(--brand))",
  blue: "linear-gradient(150deg, #86a4ff, var(--tile-blue))",
  saffron: "linear-gradient(150deg, #ffb27a, #e8622a)",
  violet: "linear-gradient(150deg, #b9a5ff, var(--tile-violet))",
  teal: "linear-gradient(150deg, #7fdccb, #1a9c8d)",
  red: "linear-gradient(150deg, #ff9d9d, #e2506a)",
  sun: "linear-gradient(150deg, #ffdc7a, var(--sunshine))",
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
  children: ReactNode;
}) {
  return (
    <TiltStage back={back} lean={lean} label={label} card="tilt-course">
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
            <span>See what stuck, every month.</span>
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
