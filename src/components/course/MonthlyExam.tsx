import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { SectionHeader } from "@/components/ui-bits";
import { EXAM_LENGTH, EXAM_PARTS } from "@/lib/monthly-exam";

/**
 * The monthly exam, on every course page: the teacher takes it, at the end of
 * each month, on that month's classes. It is 1 hour, in four parts. Marks and
 * the minutes per part are not decided, so they are not shown here either.
 * Styles: src/styles/snapshots.css (search "Monthly exam").
 */
export function MonthlyExam({
  title = "Every month ends with an exam",
  answer,
  paper,
  topics,
  months,
  green = false,
  mock = false,
}: {
  title?: string;
  /** One or two plain sentences, quotable on their own. */
  answer: ReactNode;
  /** Heading of the drawn paper. */
  paper: string;
  /** What the month's classes covered, one line each. */
  topics: string[];
  /** Course length, for the "3 months, 3 exams" line. Leave out when it is one month. */
  months?: number | null;
  /** Soft green section, for a page whose neighbours are white and grey. */
  green?: boolean;
  /** GDPI: the exam is the week 4 full mock, not the 1-hour monthly exam. */
  mock?: boolean;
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
            aria-label={`Drawing of an exam paper, ${paper}. It looks back at: ${topics.join(", ")}.${mock ? "" : ` ${EXAM_LENGTH}, taken by your teacher.`}`}
          >
            <div className="exam-under" aria-hidden="true" />
            <div className="exam-paper">
              <div className="exam-head">
                <p>
                  <b>{paper}</b>
                  {mock ? "Taken by your teacher" : `${EXAM_LENGTH}, taken by your teacher`}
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

          <div>
            {mock ? (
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
            ) : (
              <>
                <h3 className="flex items-center gap-3 text-2xl font-extrabold text-ink">
                  <Icon name="clock" size={28} className="text-tile-red" />
                  {EXAM_LENGTH}, four parts
                </h3>
                <ul className="mt-5 grid grid-cols-2 gap-3 md:gap-4">
                  {EXAM_PARTS.map((p) => (
                    <li key={p.name} className={`rounded-xl p-4 text-white md:p-5 ${p.tone}`}>
                      <Icon name={p.icon} size={28} />
                      <p className="mt-3 font-display text-lg font-extrabold leading-tight text-white">
                        {p.name}
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">{p.line}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {months ? (
              <p className="mt-5 inline-flex items-center gap-2 font-display text-lg font-extrabold text-ink">
                <Icon name="trophy" size={20} className="text-tile-saffron" />
                {`${months} months, ${months} exams: one at the end of each month`}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
