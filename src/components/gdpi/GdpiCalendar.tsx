import { GDPI_WEEKS } from "@/lib/gdpi";
import { DAY_NAMES, DAYS_NOTE, GDPI_PLAN_DAYS } from "@/lib/month-plan";

/** Example month for the 13 classes: weeks down, days across. */
export function GdpiCalendar() {
  return (
    <div
      id="month-plan"
      className="mt-10 scroll-mt-32 rounded-2xl border border-border bg-white p-4 shadow-md md:p-8"
    >
      <h3 className="font-display text-xl font-extrabold text-ink md:text-2xl">
        An example month, day by day
      </h3>
      <p className="mt-2 max-w-3xl text-ink/80">{DAYS_NOTE}</p>
      <div className="mt-5 grid gap-6 lg:grid-cols-2">
        <div>
          <div className="grid grid-cols-7 gap-1.5 md:gap-2" aria-hidden="true">
            {DAY_NAMES.map((day) => (
              <span key={day} className="text-center text-xs font-bold text-ink/70">
                {day}
              </span>
            ))}
            {GDPI_WEEKS.flatMap((w, wi) =>
              DAY_NAMES.map((day, di) => {
                const c = w.classes[GDPI_PLAN_DAYS[wi].indexOf(di)];
                return c ? (
                  <span
                    key={`${wi}-${day}`}
                    title={`Class ${c.n}: ${c.title}`}
                    className={`grid h-11 place-items-center rounded-xl font-display text-base font-extrabold md:h-14 ${
                      c.kind === "private" ? "bg-sunshine text-ink" : "bg-tile-green text-white"
                    }`}
                  >
                    {c.n}
                  </span>
                ) : (
                  <span key={`${wi}-${day}`} className="h-11 rounded-xl bg-paper md:h-14" />
                );
              }),
            )}
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink/80">
            <li className="inline-flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded-sm bg-sunshine" aria-hidden="true" />
              One-to-one, 60 minutes
            </li>
            <li className="inline-flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded-sm bg-tile-green" aria-hidden="true" />
              Group, 90 minutes
            </li>
          </ul>
        </div>
        <ol className="grid content-start gap-4 sm:grid-cols-2">
          {GDPI_WEEKS.map((w, wi) => (
            <li key={w.week}>
              <h4 className="font-display font-extrabold text-ink">{`Week ${w.week}`}</h4>
              <ul className="mt-1 grid gap-1 text-sm text-ink/85">
                {w.classes.map((c, k) => (
                  <li key={c.n} className="flex gap-2">
                    <span className="w-10 shrink-0 whitespace-nowrap font-bold text-ink">
                      {DAY_NAMES[GDPI_PLAN_DAYS[wi][k]]}
                    </span>
                    {c.title}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
