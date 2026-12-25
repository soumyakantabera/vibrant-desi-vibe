import { SectionHeader } from "@/components/ui-bits";
import { COURSE_EXAMPLES, courseFacts } from "@/lib/course-examples";
import type { FeeSlug } from "@/lib/fees";

/** The course on one table, as text, so buyers and search engines read the same facts. */
export function CourseFacts({ slug, name }: { slug: FeeSlug; name: string }) {
  return (
    <section className="section" id="course-facts" aria-labelledby="course-facts-title">
      <div className="container-x">
        <SectionHeader
          eyebrow="Course facts"
          title={
            <span id="course-facts-title">{`${name}: level, classes, length and full cost`}</span>
          }
        />
        <table className="w-full max-w-4xl border-separate border-spacing-0 overflow-hidden rounded-2xl border border-border bg-white text-left">
          <caption className="sr-only">{`${name}: course facts`}</caption>
          <tbody>
            {courseFacts(slug).map((f) => (
              <tr key={f.label} className="align-top even:bg-paper">
                <th
                  scope="row"
                  className="w-[34%] px-4 py-3 font-display text-sm font-bold text-ink md:w-56 md:px-5"
                >
                  {f.label}
                  <span className="sr-only">:</span>
                </th>
                <td className="px-4 py-3 text-sm leading-relaxed text-ink/90 md:px-5 md:text-base">
                  {f.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** Four examples of what a class works on. Ours, not learners' words. */
export function CourseExamples({ slug }: { slug: FeeSlug }) {
  const e = COURSE_EXAMPLES[slug];
  return (
    <section className="section" id="examples" aria-labelledby="examples-title">
      <div className="container-x">
        <SectionHeader
          eyebrow="Examples from the course"
          eyebrowTone="sun"
          title={<span id="examples-title">{e.title}</span>}
          subtitle={e.intro}
        />
        <ul className="grid gap-3 md:grid-cols-2 md:gap-4">
          {e.items.map((x) => (
            <li key={x.from} className="rounded-2xl border border-border bg-white p-4 md:p-5">
              <p className="text-sm text-ink/75">
                <span className="font-display font-bold">{e.fromLabel}:</span> {x.from}
              </p>
              <p className="mt-2 font-display text-lg font-bold leading-snug text-brand-deep">
                <span className="block text-sm">{e.toLabel}:</span> {x.to}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">{x.why}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ink/70">
          We wrote these examples to show what class works on. They are not learners&apos; words.
        </p>
      </div>
    </section>
  );
}
