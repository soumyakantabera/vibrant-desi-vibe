import { Link } from "@tanstack/react-router";
import { courseTotal, totalText } from "@/components/snapshots/TiltStage";
import { LINEUP, SELL_ORDER, liveHours, type CourseSlug } from "@/lib/fees";

/** Solid tile colours, one per course, as on the course cards. */
const TILE: Record<CourseSlug, string> = {
  "spoken-english": "bg-tile-red",
  "communication-fundamentals": "bg-tile-green",
  "interactive-speaking": "bg-tile-saffron",
  "intermediate-english": "bg-tile-violet",
  "gdpi-preparation": "bg-tile-blue",
};

const BIG = "block font-display font-extrabold leading-none text-white";

/** Course pages: this course's total sessions, as the biggest number on the page. */
export function CourseSessions({ slug, name }: { slug: CourseSlug; name?: string }) {
  const c = LINEUP[slug];
  const hours = liveHours(c);
  const side = hours
    ? [
        { big: c.classMinutes, small: "minutes in every live class" },
        { big: c.perWeek, small: `classes a week, ${hours} live hours in all` },
      ]
    : [
        { big: 4, small: "one-to-one classes of 60 minutes" },
        { big: 9, small: "group classes of 90 minutes" },
      ];
  return (
    <section className="section-tight" id="sessions" aria-labelledby="sessions-title">
      <div className="container-x">
        <h2 id="sessions-title" className="section-title">
          {`${name ?? c.name}: ${c.sessions} live sessions`}
        </h2>
        <ul
          aria-label={`${name ?? c.name}: ${totalText(courseTotal(slug))}`}
          className="mt-5 grid grid-cols-2 gap-3 md:mt-8 md:gap-4 lg:grid-cols-4"
        >
          <li
            className={`col-span-2 flex items-center gap-4 rounded-2xl p-4 text-white md:gap-7 md:p-8 ${TILE[slug]}`}
          >
            <strong className={`${BIG} text-8xl md:text-9xl`}>{c.sessions}</strong>{" "}
            <span className="font-display text-xl font-extrabold leading-tight text-white md:text-4xl">
              sessions <span className="whitespace-nowrap">in {c.stayShort}</span>
            </span>
          </li>
          {side.map((s) => (
            <li
              key={s.small}
              className="flex flex-col justify-center rounded-2xl bg-brand-deep p-4 text-white md:p-6"
            >
              <strong className={`${BIG} text-7xl md:text-8xl`}>{s.big}</strong>{" "}
              <span className="mt-2 block text-sm font-semibold leading-snug text-white md:text-base">
                {s.small}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Pages about more than one course: every course's total, side by side. */
export function AllSessions() {
  return (
    <section
      className="section-tight bg-brand-soft"
      id="sessions"
      aria-labelledby="sessions-title"
      lang="en-IN"
    >
      <div className="container-x">
        <h2 id="sessions-title" className="section-title">
          Total live sessions in each course
        </h2>
        <ul
          aria-label="Total live sessions and minutes per class, course by course"
          className="mt-5 grid gap-2 md:mt-8 md:grid-cols-5 md:gap-4"
        >
          {SELL_ORDER.map((slug) => {
            const c = LINEUP[slug];
            return (
              <li key={slug}>
                <Link
                  to={c.path}
                  className={`flex h-full items-center gap-4 rounded-2xl px-4 py-3 text-white hover:shadow-xl md:flex-col md:items-start md:gap-3 md:p-4 lg:p-5 ${TILE[slug]}`}
                >
                  <strong className={`${BIG} w-24 shrink-0 text-7xl md:w-auto lg:text-8xl`}>
                    {c.sessions}
                  </strong>{" "}
                  <span className="block min-w-0 md:flex md:flex-1 md:flex-col">
                    <span className="block font-display text-lg font-extrabold leading-tight text-white lg:text-xl">
                      sessions <span className="whitespace-nowrap">in {c.stayShort}</span>
                      <span className="sr-only">,</span>
                    </span>{" "}
                    <span className="block text-base font-bold leading-snug text-white md:mt-1 lg:text-lg">
                      {c.classMinutes ? `${c.classMinutes} min each` : "60 or 90 min each"}
                      <span className="sr-only">:</span>
                    </span>{" "}
                    <span className="block text-sm font-semibold leading-snug text-white md:mt-auto md:pt-4">
                      {c.name}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
