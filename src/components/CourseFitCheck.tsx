import { Link, useRouterState } from "@tanstack/react-router";
import { CourseLogo } from "@/components/CourseLogo";

import { WaButton } from "@/components/ui-bits";
import { CHAT_CTA, TEACHER_PROMISE } from "@/lib/whatsapp";
import {
  FIT_DEMANDS,
  FIT_NOT_FOR,
  FIT_WA_MESSAGE,
  fitRow,
  fitSlugsForPath,
  type FitCourseSlug,
} from "@/lib/course-fit";

/**
 * "Is this for you?" — the course-fit check at the end of every blog post and
 * guide. See src/lib/course-fit.ts for why it exists. `slugs` narrows the table
 * to the rooms the page is about; without it the path decides.
 */
export function CourseFitCheck({ slugs }: { slugs?: FitCourseSlug[] }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const rows = (slugs?.length ? slugs : fitSlugsForPath(pathname)).map(fitRow);

  return (
    <section id="course-fit-check" aria-labelledby="course-fit-check-title" className="mt-12">
      <p className="text-xs font-display font-extrabold uppercase tracking-[0.14em] text-brand-deep">
        Before you join
      </p>
      <h2
        id="course-fit-check-title"
        className="mt-2 font-display text-2xl font-extrabold leading-snug text-ink md:text-[1.75rem]"
      >
        Is this right for you?
      </h2>
      <p className="mt-2 text-ink/90 leading-relaxed">
        Here is what each course takes, so you can decide before you message us.
      </p>

      <div className="mt-5 overflow-x-auto rounded-2xl border border-brand/30 bg-white shadow-sm">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">
            Course, who it is for, length and total fee, inclusive of taxes
          </caption>
          <thead className="bg-brand text-white max-sm:sr-only">
            <tr>
              {["Course", "Right for you if", "Length · total"].map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="px-4 py-3 font-display font-bold whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="max-sm:block">
            {rows.map((r) => (
              <tr
                key={r.slug}
                className="border-t border-border align-top even:bg-paper max-sm:block max-sm:py-3 max-sm:first:border-t-0"
              >
                <th
                  scope="row"
                  className="px-4 py-3 font-display font-bold max-sm:block max-sm:py-1"
                >
                  <span className="flex items-center gap-2.5">
                    <CourseLogo slug={r.slug} size={28} />
                    <Link to={r.path} className="text-brand-deep hover:underline">
                      {r.title}
                    </Link>
                  </span>
                </th>
                <td
                  data-label="Right for you if"
                  className={`px-4 py-3 text-ink/90 max-sm:block max-sm:py-1 ${STACK_LABEL}`}
                >
                  {r.forLine}
                </td>
                <td
                  data-label="Length · total"
                  className={`px-4 py-3 text-ink/90 max-sm:block max-sm:py-1 ${STACK_LABEL}`}
                >
                  {r.months} months × {r.monthly} = <strong>{r.total}</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-ink/70">
        Inclusive of taxes, paid monthly. About 6 per batch.
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <FitList title="What it takes" items={FIT_DEMANDS} dot="bg-brand" />
        <FitList title="Not for" items={FIT_NOT_FOR} dot="bg-coral" />
      </div>

      <div className="mt-8 rounded-2xl border-2 border-sunshine/50 bg-amber-soft p-5 md:p-6">
        <h3 className="font-display text-xl font-extrabold text-ink">Sounds like you?</h3>
        <p className="mt-1 text-sm text-ink/85">{TEACHER_PROMISE}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <WaButton
            message={FIT_WA_MESSAGE}
            goal="fit_check_whatsapp"
            size="lg"
            className="btn-chunky"
          >
            {CHAT_CTA}
          </WaButton>
          <Link to="/english-speaking-level-test" className="article-link text-sm">
            Not sure of your level? 1-minute test
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Column label shown above each cell when a row stacks on a phone. */
const STACK_LABEL =
  "max-sm:before:block max-sm:before:text-[11px] max-sm:before:font-display max-sm:before:font-bold max-sm:before:uppercase max-sm:before:tracking-wider max-sm:before:text-ink/60 max-sm:before:content-[attr(data-label)]";

function FitList({ title, items, dot }: { title: string; items: readonly string[]; dot: string }) {
  return (
    <div>
      <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
      <ul className="mt-2 space-y-2 text-ink/90 leading-relaxed">
        {items.map((d) => (
          <li key={d} className="flex gap-3">
            <span aria-hidden="true" className={`mt-2.5 h-2 w-2 shrink-0 rounded-full ${dot}`} />
            <span>{d}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
