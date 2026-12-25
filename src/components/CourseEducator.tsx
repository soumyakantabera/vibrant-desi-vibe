import { Link } from "@tanstack/react-router";
import { ConsultButton } from "@/components/ConsultCta";
import { Icon } from "@/components/Icon";
import { SmartImage } from "@/components/SmartImage";
import { SectionHeader } from "@/components/ui-bits";
import type { Educator } from "@/lib/educators";

/**
 * "Meet your educator": the named teacher of this course, placed mid-page.
 * Built from the same parts as the Outcomes section (photo left, section
 * header, white check cards, primary CTA) so it reads as part of the page.
 */
export function CourseEducator({
  educator: e,
  slug,
  courseTitle,
  name,
}: {
  educator: Educator;
  slug: string;
  /** The course name for the heading. */
  name?: string;
  /** The page's course, named even when the educator's own list does not carry it. */
  courseTitle?: string;
}) {
  const course = e.courses.find((c) => c.slug === slug);
  const title = courseTitle ?? course?.title ?? e.courses[0].title;
  const firstName = e.name.split(" ")[0];
  return (
    <section className="section bg-paper" id="educator" aria-labelledby="educator-heading">
      <div className="container-x grid md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr] gap-8 lg:gap-12 items-center">
        <SmartImage
          src={e.image}
          alt={`${e.name}, ${e.role} at Learn With Smile`}
          ratio="4/5"
          position="top"
          className="rounded-2xl shadow-md w-full max-w-[168px] md:max-w-[300px]"
          sizes="(min-width: 768px) 300px, 80vw"
        />
        <div>
          <SectionHeader
            eyebrow={
              <>
                <Icon name="user" size={12} /> Your teacher
              </>
            }
            eyebrowTone="indigo"
            title={
              <span id="educator-heading">
                {name && course ? `${e.name} teaches ${name}` : `Meet ${e.name}`}
              </span>
            }
            subtitle={
              course ? (
                <>
                  <strong className="text-ink">
                    {e.id === "sunanda" ? "Lead Educator" : "Co-Educator"}, {title}.
                  </strong>{" "}
                  {e.headline}
                </>
              ) : (
                // Not this educator's own course (no teacher assigned yet): say
                // only what is true, and none of her other course's bio.
                <>
                  <strong className="text-ink">Lead Educator, Learn With Smile.</strong> Ask in the
                  consultation who teaches your {title} batch; it stays the same teacher.
                </>
              )
            }
          />
          <ul className={`grid sm:grid-cols-2 gap-3 ${course ? "" : "hidden"}`}>
            {e.focus.slice(0, course ? 4 : 0).map((f) => (
              <li
                key={f}
                className="flex items-start gap-3 p-4 bg-white rounded-xl border border-border"
              >
                <span className="mt-0.5 h-6 w-6 rounded-full bg-brand text-white flex items-center justify-center shrink-0">
                  <Icon name="check" size={14} />
                </span>
                <span className="text-ink/85 text-sm leading-relaxed">{f}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <ConsultButton size="md" />
            <Link to="/educator" hash={e.id} className="btn btn-outline">
              About {firstName} <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * A course taught by more than one educator (GDPI): one card each, lead
 * educator first. One educator falls back to the full block above.
 */
export function CourseTeachers({
  educators,
  slug,
  courseTitle,
}: {
  educators: Educator[];
  slug: string;
  courseTitle: string;
}) {
  if (educators.length === 1)
    return <CourseEducator educator={educators[0]} slug={slug} courseTitle={courseTitle} />;
  return (
    <section className="section bg-paper" id="educator" aria-labelledby="educator-heading">
      <div className="container-x">
        <SectionHeader
          eyebrow={
            <>
              <Icon name="user" size={12} /> Your teachers
            </>
          }
          eyebrowTone="indigo"
          title={<span id="educator-heading">Who teaches {courseTitle}</span>}
          subtitle="The same teachers for your whole batch."
        />
        <ul className="grid gap-4 md:grid-cols-3">
          {educators.map((e) => (
            <li key={e.id} className="flex flex-col rounded-2xl border border-border bg-white p-5">
              <SmartImage
                src={e.image}
                alt={`${e.name}, ${e.id === "sunanda" ? "Lead Educator" : "Co-Educator"} at Learn With Smile`}
                ratio="1/1"
                position="top"
                className="w-24 rounded-2xl"
                sizes="96px"
              />
              <h3 className="mt-3 font-display text-lg font-bold text-ink">{e.name}</h3>
              <p className="text-sm font-semibold text-brand-deep">
                {e.id === "sunanda" ? "Lead Educator" : "Co-Educator"}
              </p>
              <p className="mt-2 flex-1 text-[15px] leading-snug text-ink/85">
                {e.sharedLine?.[slug] ?? e.headline}
              </p>
              <Link
                to="/educator"
                hash={e.id}
                className="mt-3 inline-flex min-h-[48px] items-center gap-1 self-start font-display text-sm font-bold text-brand-deep hover:underline"
              >
                About {e.name.split(" ")[0]} <Icon name="arrow-right" size={15} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
