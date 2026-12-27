import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { ProofVideo } from "@/components/ProofVideo";
import { SectionHeader } from "@/components/ui-bits";
import { COURSE_STORY, type CourseStory } from "@/lib/course-story";
import { LINEUP, type CourseSlug } from "@/lib/fees";
import { PROOF_MEDIA } from "@/lib/proof-media";

/**
 * The course-page template's own blocks, in order (strategy, "Template for
 * every course page"): the two-sentence answer with the course video, for you
 * / not for you, inside a class, the honest timeline, learner stories and the
 * closing "check your level". Fee box, teacher and FAQ have their own files.
 *
 * Blocks, not paragraphs: each idea gets a card in a theme colour, and the
 * longest text on a card is one sentence.
 */

/** Two sentences AI assistants can quote, the person, and the video slot. */
export function CourseAnswer({ slug, story }: { slug: CourseSlug; story?: CourseStory }) {
  const s = story ?? COURSE_STORY[slug];
  const video = PROOF_MEDIA.courseVideos[slug];
  // Two sentences: who it is for (bold), then the format.
  const cut = s.answer.search(/(?<=[.:])\s+(?=It |Week )/);
  const first = cut > 0 ? s.answer.slice(0, cut) : s.answer;
  const rest = cut > 0 ? s.answer.slice(cut + 1) : "";
  return (
    <section className="bg-white section-tight" id="in-short">
      <div
        className={`container-x grid gap-6 ${video ? "lg:grid-cols-[1.1fr_1fr] lg:items-center" : "lg:grid-cols-[1.25fr_1fr]"}`}
      >
        <div>
          <span className="eyebrow">In short</span>
          <p
            className="mt-3 max-w-2xl text-base leading-relaxed text-ink/80 md:text-lg"
            data-course-answer=""
          >
            <strong className="block font-display text-lg font-bold leading-snug text-ink md:text-2xl">
              {first}
            </strong>{" "}
            <span className="mt-2 block">{rest}</span>
          </p>
        </div>
        {video ? (
          <ProofVideo video={video} />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <StoryChip tone="brand" icon="user" label="Who we see" text={s.person} />
            <StoryChip tone="coral" icon="pause" label="Where it stops" text={s.moment} />
          </div>
        )}
      </div>
    </section>
  );
}

function StoryChip({
  tone,
  icon,
  label,
  text,
}: {
  tone: "brand" | "coral";
  icon: "user" | "pause";
  label: string;
  text: string;
}) {
  const t =
    tone === "brand"
      ? {
          box: "bg-brand-soft/60",
          chip: "bg-brand text-white",
          txt: "text-brand-deep",
        }
      : {
          box: "bg-terra-soft",
          chip: "bg-coral-deep text-white",
          txt: "text-coral-deep",
        };
  return (
    <div className={`flex items-start gap-3 rounded-2xl p-4 ${t.box}`}>
      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${t.chip}`}>
        <Icon name={icon} size={17} />
      </span>
      <div>
        <p className={`text-xs font-bold uppercase tracking-wider ${t.txt}`}>{label}</p>
        <p className="mt-1 text-[15px] leading-snug text-ink/90">{text}</p>
      </div>
    </div>
  );
}

/** For you / not for you, side by side on a computer. */
export function CourseFit({
  slug,
  story,
  after,
  name,
}: {
  slug: CourseSlug;
  /** The course name for the heading, so the section makes sense on its own. */
  name?: string;
  story?: CourseStory;
  after?: ReactNode;
}) {
  const s = story ?? COURSE_STORY[slug];
  return (
    <section className="section bg-paper" id="for-you" aria-labelledby="for-you-title">
      <div className="container-x">
        <SectionHeader
          eyebrow="Is it your course?"
          title={
            <span id="for-you-title">
              {name ? `Who ${name} is for, and who it is not` : "For you, and not for you"}
            </span>
          }
        />
        <div className="grid gap-4 md:grid-cols-2">
          <FitList
            title="For you if"
            items={s.forYou}
            icon="check"
            box="bg-brand-soft/60"
            head="text-brand-deep"
            chip="bg-brand text-white"
          />
          <FitList
            title="Not for you if"
            items={s.notForYou}
            icon="close"
            box="bg-terra-soft"
            head="text-coral-deep"
            chip="bg-coral-deep text-white"
          />
        </div>
        {after}
      </div>
    </section>
  );
}

function FitList({
  title,
  items,
  icon,
  box,
  head,
  chip,
}: {
  title: string;
  items: string[];
  icon: "check" | "close";
  box: string;
  head: string;
  chip: string;
}) {
  return (
    <div className={`rounded-2xl p-5 md:p-6 ${box}`}>
      <h3 className={`font-display text-lg font-extrabold ${head}`}>{title}</h3>
      <ul className="mt-3 grid gap-2.5">
        {items.map((t) => (
          <li key={t} className="flex items-start gap-2.5 text-[15px] leading-snug text-ink/90">
            <span
              className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${chip}`}
            >
              <Icon name={icon} size={12} />
            </span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** What happens in a class: three numbered steps, then the class clip if there is one. */
export function CourseInClass({
  slug,
  story,
  children,
  name,
}: {
  slug: CourseSlug;
  /** The course name for the heading. */
  name?: string;
  story?: CourseStory;
  children?: ReactNode;
}) {
  const s = story ?? COURSE_STORY[slug];
  const c = LINEUP[slug];
  const clip = PROOF_MEDIA.classClip;
  const tones = ["bg-brand", "bg-indigo-pop", "bg-tile-saffron"];
  return (
    <section className="section" id="in-class" aria-labelledby="in-class-title">
      <div className="container-x">
        <SectionHeader
          eyebrow="Inside a class"
          eyebrowTone="coral"
          title={
            <span id="in-class-title">
              {name
                ? `What happens in ${/^[AEIOU]/.test(name) ? "an" : "a"} ${name} class`
                : "What happens in a class"}
            </span>
          }
          subtitle={`${c.format}, live, with the same teacher.`}
        />
        <ol className="grid gap-4 md:grid-cols-3">
          {s.inClass.map((step, i) => (
            <li key={step.title} className="rounded-2xl bg-paper p-5">
              <span
                className={`grid h-10 w-10 place-items-center rounded-full font-display text-lg font-extrabold text-white ${tones[i % tones.length]}`}
              >
                {i + 1}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-1.5 text-[15px] leading-snug text-ink/85">{step.body}</p>
            </li>
          ))}
        </ol>
        {clip && <ProofVideo video={clip} className="mt-6 max-w-3xl" />}
        {children}
      </div>
    </section>
  );
}

/** Honest timeline band: the typical stay, the sentence, the next course. */
export function CourseTimeline({ slug }: { slug: CourseSlug }) {
  const c = LINEUP[slug];
  const next = COURSE_STORY[slug].next;
  return (
    <div className="mb-8 grid gap-4 md:grid-cols-[auto_1fr]">
      <div className="dark-tile rounded-2xl bg-brand-deep px-6 py-5 text-white">
        <p className="text-xs font-bold uppercase tracking-wider text-sunshine-light">
          Course length
        </p>
        <p className="mt-1 whitespace-nowrap font-display text-4xl font-extrabold leading-none text-white">
          {c.stayShort}
        </p>
        <p className="mt-1.5 text-sm font-semibold text-white/85">
          {`${c.sessions} live sessions${c.months ? ", extendable" : ""}`}
        </p>
      </div>
      <div className="flex flex-col justify-center gap-3 rounded-2xl bg-paper p-5">
        <p className="text-[15px] leading-snug text-ink/90" data-course-timeline="">
          {c.timeline}
        </p>
        {next && (
          <Link
            to={LINEUP[next.slug].path}
            className="inline-flex min-h-[48px] items-center gap-2 self-start rounded-xl bg-brand-soft px-4 text-sm font-bold text-brand-deep hover:bg-brand-soft/70"
          >
            Next: {LINEUP[next.slug].name} <Icon name="arrow-right" size={15} />
          </Link>
        )}
      </div>
    </div>
  );
}

/** Real learner stories for this course. Renders nothing while there are none. */
export function CourseStories({ slug }: { slug: CourseSlug }) {
  const stories = PROOF_MEDIA.stories.filter((s) => s.permission && s.course === slug);
  if (!stories.length) return null;
  return (
    <section className="section" id="stories" aria-labelledby="stories-title">
      <div className="container-x">
        <SectionHeader
          eyebrow="Learner stories"
          eyebrowTone="coral"
          title={<span id="stories-title">Where they were stuck, and what changed</span>}
        />
        <ul className="grid gap-4 md:grid-cols-3">
          {stories.map((s) => (
            <li key={s.name} className="rounded-2xl bg-paper p-5">
              <p className="font-display font-bold text-ink">{s.name}</p>
              <p className="text-sm text-ink/70">{s.role}</p>
              <p className="mt-3 text-[15px] text-ink/85">
                <strong className="text-coral-deep">Before: </strong>
                {s.problem}
              </p>
              <p className="mt-2 text-[15px] text-ink/85">
                <strong className="text-brand-deep">Now: </strong>
                {s.result}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
