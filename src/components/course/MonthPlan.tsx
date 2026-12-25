import { useState, type CSSProperties } from "react";
import { Icon } from "@/components/Icon";
import { SectionHeader } from "@/components/ui-bits";
import { VizIn } from "@/components/viz/Viz";
import { LINEUP, type FeeSlug } from "@/lib/fees";
import {
  DAY_NAMES,
  DAYS_NOTE,
  MONTH_PLAN,
  TALK_PER_HOUR,
  type MonthPlanData,
} from "@/lib/month-plan";

/**
 * An example month: a calendar of the classes, the topics week by week and a
 * forecast of what adds up by the end of each week. Every week's topics and
 * numbers are in the HTML; choosing a week highlights it, and on a phone shows
 * only that one.
 */
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function MonthPlan({
  slug,
  plan: own,
  name,
}: {
  slug: FeeSlug;
  plan?: MonthPlanData;
  /** The course name for the heading. */
  name?: string;
}) {
  const plan = own ?? MONTH_PLAN[slug];
  const c = LINEUP[slug];
  const [week, setWeek] = useState(0);
  if (!plan || !c.classMinutes) return null;

  const perWeek = plan.weeks[0].days.length;
  const total = perWeek * plan.weeks.length;
  const forecast = plan.weeks.map((_, i) => {
    const classes = perWeek * (i + 1);
    const hours = (classes * (c.classMinutes ?? 60)) / 60;
    return {
      classes,
      hours,
      low: Math.round(hours * TALK_PER_HOUR.low),
      high: Math.round(hours * TALK_PER_HOUR.high),
    };
  });
  const max = forecast[forecast.length - 1].high;
  const now = forecast[week];

  return (
    <section className="section bg-white" id="month-plan" aria-labelledby="month-plan-title">
      <div className="container-x">
        <SectionHeader
          eyebrow="Example weekly plan"
          title={
            <span id="month-plan-title">
              {name
                ? `Your first month of ${name}: ${total} live classes`
                : `Your first month: ${total} live classes`}
            </span>
          }
          subtitle={`${perWeek} classes a week, ${c.classMinutes} minutes each. The days differ from week to week. Choose a week to see its plan.`}
        />
        <div>
          <div className="grid grid-cols-4 gap-2" role="group" aria-label="Choose a week">
            {plan.weeks.map((w, i) => (
              <button
                key={w.title}
                type="button"
                aria-pressed={i === week}
                onClick={() => setWeek(i)}
                className={`min-h-[48px] rounded-xl px-2 font-display text-sm font-extrabold transition-colors md:text-base ${
                  i === week
                    ? "bg-brand-deep text-white"
                    : "bg-paper text-ink/80 hover:bg-brand-soft"
                }`}
              >
                {`Week ${i + 1}`}
              </button>
            ))}
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_1fr]">
            {/* Calendar: weeks down, days across. */}
            <VizIn className="rounded-2xl bg-paper p-4 md:p-6">
              <h3 className="font-display text-lg font-extrabold text-ink">
                The month at a glance
              </h3>
              <div className="mt-4 grid grid-cols-7 gap-1.5 md:gap-2" aria-hidden="true">
                {DAY_NAMES.map((day) => (
                  <span key={day} className="text-center text-xs font-bold text-ink/70">
                    {day}
                  </span>
                ))}
                {plan.weeks.flatMap((wk, w) =>
                  DAY_NAMES.map((day, di) => {
                    const at = wk.days.indexOf(di);
                    const n = w * perWeek + at + 1;
                    const on = w === week;
                    if (at >= 0)
                      return (
                        <span
                          key={`${w}-${day}`}
                          title={`Class ${n}: ${wk.classes[at]}`}
                          style={d(w * 120 + di * 30)}
                          className={`viz-pop grid h-11 place-items-center rounded-xl font-display text-base font-extrabold md:h-14 ${
                            on ? "bg-tile-green text-white" : "bg-brand/20 text-brand-deep"
                          }`}
                        >
                          {n}
                        </span>
                      );
                    const review = di === 6;
                    return (
                      <span
                        key={`${w}-${day}`}
                        title={review ? "Weekly teacher review" : "Bolo practice, if you want"}
                        className={`grid h-11 place-items-center rounded-xl md:h-14 ${on ? "bg-white" : "bg-white/60"}`}
                      >
                        {review ? (
                          <Icon name="review" size={18} className="text-tile-violet" />
                        ) : (
                          <span className="h-1.5 w-1.5 rounded-full bg-ink/25" />
                        )}
                      </span>
                    );
                  }),
                )}
              </div>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink/80">
                <li className="inline-flex items-center gap-2">
                  <span className="h-3.5 w-3.5 rounded bg-tile-green" aria-hidden="true" />
                  Live class
                </li>
                <li className="inline-flex items-center gap-2">
                  <Icon name="review" size={16} className="text-tile-violet" />
                  Weekly teacher review
                </li>
                <li className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink/40" aria-hidden="true" />
                  Practise if you want
                </li>
              </ul>
            </VizIn>

            {/* Forecast: running totals by week. */}
            <VizIn className="flex flex-col rounded-2xl bg-brand-soft/60 p-4 md:p-6">
              <h3 className="font-display text-lg font-extrabold text-ink">
                {`Forecast: end of week ${week + 1}`}
              </h3>
              <dl className="mt-3 grid grid-cols-2 gap-3" aria-live="polite">
                <div>
                  <dd className="whitespace-nowrap font-display text-2xl font-extrabold text-ink md:text-3xl">{`${now.hours} hours`}</dd>
                  <dt className="text-sm text-ink/75">{`in ${now.classes} live classes`}</dt>
                </div>
                <div>
                  <dd className="whitespace-nowrap font-display text-2xl font-extrabold text-ink md:text-3xl">{`${now.low}–${now.high} min`}</dd>
                  <dt className="text-sm text-ink/75">of you speaking</dt>
                </div>
              </dl>
              <p className="mt-5 text-sm font-semibold text-ink/80">
                Your speaking minutes, added up
              </p>
              <ul className="mt-2 grid flex-1 grid-cols-4 items-end gap-3 border-b border-ink/20">
                {forecast.map((f, i) => (
                  <li
                    key={f.classes}
                    title={`End of week ${i + 1}: ${f.low}–${f.high} minutes of speaking`}
                    className="flex flex-col items-center"
                  >
                    <span className="mb-1 whitespace-nowrap font-display text-xs font-extrabold text-ink md:text-sm">
                      <span className="sr-only">{`Week ${i + 1}: `}</span>
                      {`${f.low}–${f.high}`}
                    </span>
                    <span
                      aria-hidden="true"
                      style={{ height: `${Math.round((f.high / max) * 120)}px`, ...d(i * 120) }}
                      className={`viz-col flex w-full max-w-14 flex-col justify-end overflow-hidden rounded-t ${i <= week ? "bg-tile-green/45" : "bg-brand/15"}`}
                    >
                      <span
                        className={`block w-full ${i <= week ? "bg-tile-green" : "bg-brand/20"}`}
                        style={{ height: `${(f.low / f.high) * 100}%` }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
              <div
                className="mt-1 grid grid-cols-4 gap-3 text-center text-xs text-ink/75"
                aria-hidden="true"
              >
                {forecast.map((f, i) => (
                  <span key={f.classes}>{`Week ${i + 1}`}</span>
                ))}
              </div>
            </VizIn>
          </div>

          <ol className="mt-4 grid gap-3 md:grid-cols-2">
            {plan.weeks.map((w, i) => (
              <li
                key={w.title}
                className={`rounded-2xl border-2 p-4 transition-colors md:block md:p-5 ${
                  i === week ? "border-brand bg-white" : "hidden border-transparent bg-paper"
                }`}
              >
                <h3 className="font-display text-lg font-extrabold text-ink">
                  {`Week ${i + 1}: ${w.title}`}
                </h3>
                <ul className="mt-3 grid gap-2">
                  {w.classes.map((topic, k) => (
                    <li key={topic} className="flex items-center gap-3 text-[15px] text-ink/90">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-xl bg-brand-soft font-display text-sm font-extrabold text-brand-deep">
                        <span className="sr-only">Class </span>
                        {i * perWeek + k + 1}
                      </span>
                      <span className="w-9 shrink-0 text-sm font-bold text-ink/70">
                        {DAY_NAMES[w.days[k]]}
                      </span>
                      {topic}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 border-t border-ink/10 pt-3 text-sm text-ink/80">
                  By the end of the week: <span className="font-semibold text-ink">“{w.say}”</span>
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-ink/70">
            {`An example, not your timetable. ${DAYS_NOTE} The teacher adjusts the topics to the batch. Speaking time is our estimate of ${TALK_PER_HOUR.low}–${TALK_PER_HOUR.high} minutes for each learner in an hour of class, in a batch of about 6. It is not a promise of results.`}
          </p>
        </div>
      </div>
    </section>
  );
}
