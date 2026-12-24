import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { SectionHeader } from "@/components/ui-bits";
import { VizIn } from "@/components/viz/Viz";

/**
 * The monthly exam, on every course page: the teacher takes it, at the end of
 * each month, on that month's classes. State only that. The format, length
 * and marks are not published, so they are not shown here either.
 * Styles: src/styles/snapshots.css (search "Monthly exam").
 */
export function MonthlyExam({
  title = "Every month ends with an exam",
  answer,
  paper,
  topics,
  months,
  green = false,
}: {
  title?: string;
  /** One or two plain sentences, quotable on their own. */
  answer: ReactNode;
  /** Heading of the drawn paper. */
  paper: string;
  /** What the month's classes covered, one line each. */
  topics: string[];
  /** Course length; draws one exam per month. Leave out when it is one month. */
  months?: number | null;
  /** Soft green section, for a page whose neighbours are white and grey. */
  green?: boolean;
}) {
  return (
    <section
      className={`section exam-section ${green ? "exam-green" : ""}`}
      id="monthly-exam"
      aria-labelledby="monthly-exam-title"
    >
      <div className="container-x">
        <SectionHeader
          eyebrow="Monthly exam"
          eyebrowTone="coral"
          title={<span id="monthly-exam-title">{title}</span>}
          subtitle={<span data-exam-answer="">{answer}</span>}
        />
        <div className="exam-grid">
          <figure
            className="exam-stage"
            aria-label={`Drawing of an exam paper, ${paper}. It looks back at: ${topics.join(", ")}.`}
          >
            <div className="exam-under" aria-hidden="true" />
            <div className="exam-paper">
              <div className="exam-head">
                <p>
                  <b>{paper}</b>
                  Taken by your teacher
                </p>
                <span className="exam-seal" aria-hidden="true">
                  <Icon name="trophy" size={30} />
                </span>
              </div>
              <p className="exam-sub">What this month covered</p>
              <ol>
                {topics.map((t) => (
                  <li key={t}>
                    <span>{t}</span>
                    <Icon name="check" size={18} />
                  </li>
                ))}
              </ol>
            </div>
          </figure>

          <ol className="exam-steps">
            <li>
              <b>You come to class</b>
              The month&apos;s live classes, with the same teacher.
            </li>
            <li>
              <b>Your teacher takes the exam</b>
              At the end of the month, on what you did in class.
            </li>
            <li>
              <b>You see what stuck</b>
              And what still needs practice.
            </li>
          </ol>
        </div>

        {months ? (
          <figure className="exam-year">
            <figcaption>{`${months} months, ${months} exams`}</figcaption>
            <VizIn as="ol" className="exam-months" style={{ "--n": months }}>
              {Array.from({ length: months }, (_, i) => (
                <li key={i} className="viz-pop">
                  <b>{`Month ${i + 1}`}</b>
                  <span className="exam-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="exam-stub">
                    <Icon name="trophy" size={16} /> Exam
                  </span>
                </li>
              ))}
            </VizIn>
          </figure>
        ) : null}
      </div>
    </section>
  );
}
