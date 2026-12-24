import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { moduleAnchor, monthAnchor } from "@/lib/anchors";
import { SectionHeader } from "@/components/ui-bits";
import { Icon, type IconName } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { COURSES } from "@/lib/courses";
import { LINEUP } from "@/lib/fees";

/**
 * The "what exactly happens, and when" layer of a course page.
 *
 * Every figure here comes from the course record — minutes per block, month
 * spans per phase, the topics in each phase. The coverage map counts topics;
 * it does not score or rate anything, so nothing on it is a made-up number.
 */

export type Tone = "coral" | "indigo" | "brand" | "sun";

export type ClassBlock = {
  label: string;
  minutes: number;
  detail: string;
  tone: Tone;
};

export type RoadmapTrack = { skill: string; items: string[] };

export type RoadmapPhase = {
  /** First and last month the phase runs in, 1-based and inclusive. */
  from: number;
  to: number;
  title: string;
  goal: string;
  tone: Tone;
  tracks: RoadmapTrack[];
};

export type CourseVisuals = {
  classBlocks: ClassBlock[];
  /** "Communication covers…" — the skills worked in the communication block. */
  skills: { label: string; icon: IconName }[];
  /** Medium of instruction as printed on the brochure. */
  medium: string[];
  facts: string[];
  roadmap: RoadmapPhase[];
  roadmapNote?: string;
  vocabulary?: string[];
  practice?: string[];
};

const TONE = {
  coral: {
    bar: "bg-coral-deep text-white",
    soft: "bg-terra-soft border-coral/30",
    text: "text-coral-deep",
  },
  indigo: {
    bar: "bg-indigo-pop text-white",
    soft: "bg-slate-soft border-indigo-pop/25",
    text: "text-indigo-pop",
  },
  brand: {
    bar: "bg-brand-deep text-white",
    soft: "bg-brand-soft border-brand/25",
    text: "text-brand-deep",
  },
  sun: {
    bar: "bg-sunshine text-ink",
    soft: "bg-amber-soft border-sunshine/40",
    text: "text-ink",
  },
} as const;

export function monthSpan(p: Pick<RoadmapPhase, "from" | "to">): string {
  return p.from === p.to ? `Month ${p.from}` : `Months ${p.from}–${p.to}`;
}

export function totalMonths(roadmap: RoadmapPhase[]): number {
  return Math.max(...roadmap.map((p) => p.to));
}

/** 30 + 60 → a bar split one third / two thirds, labelled in minutes. */
export function ClassSplit({ title, visuals }: { title: string; visuals: CourseVisuals }) {
  const total = visuals.classBlocks.reduce((n, b) => n + b.minutes, 0);
  return (
    <section className="section" id="class-split" aria-labelledby="class-split-title">
      <div className="container-x">
        <SectionHeader
          eyebrow="Inside Every Class"
          eyebrowTone="coral"
          title={<span id="class-split-title">What one {total}-minute class looks like</span>}
          subtitle={`The same rhythm every session of ${title}, so you always know what the hour is for.`}
        />
        <div>
          <div
            className="flex w-full overflow-hidden rounded-2xl shadow-md"
            role="img"
            aria-label={visuals.classBlocks
              .map((b) => `${b.minutes} minutes ${b.label}`)
              .join(", ")}
          >
            {visuals.classBlocks.map((b) => (
              <div
                key={b.label}
                className={`${TONE[b.tone].bar} min-w-0 px-4 py-5 md:py-7`}
                style={{ flexGrow: b.minutes, flexBasis: 0 }}
              >
                <div className="font-display font-extrabold text-lg md:text-2xl leading-tight">
                  {b.minutes} min
                </div>
                <div className="font-display font-bold text-sm md:text-base">{b.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between text-xs font-semibold text-ink/70">
            <span aria-hidden>0 min</span>
            <span aria-hidden>{total} min</span>
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {visuals.classBlocks.map((b) => (
              <li key={b.label} className={`rounded-xl border p-4 ${TONE[b.tone].soft}`}>
                <strong className={`font-display ${TONE[b.tone].text}`}>
                  {b.label} · {b.minutes} min
                </strong>
                <p className="mt-1 text-sm text-ink/85">{b.detail}</p>
              </li>
            ))}
          </ul>

          <h3 className="mt-8 font-display font-bold text-ink">The communication block covers</h3>
          <ul className="mt-3 flex flex-wrap gap-3">
            {visuals.skills.map((s) => (
              <li
                key={s.label}
                className="flex w-[calc(50%-0.375rem)] flex-col items-center gap-2 md:w-[calc(25%-0.5625rem)] rounded-xl border border-indigo-pop/20 bg-[#F4F4FF] px-3 py-4 text-center"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-indigo-pop text-white">
                  <Icon name={s.icon} size={20} />
                </span>
                <span className="font-display font-bold text-sm text-ink">{s.label}</span>
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-wrap justify-center gap-2 text-sm font-display font-bold">
            {[...visuals.medium, ...visuals.facts].map((f) => (
              <li
                key={f}
                className="inline-flex items-center gap-1.5 label-shape bg-brand-soft px-3 py-1.5 text-brand-deep"
              >
                <Icon name="check" size={14} /> {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Lower-case text, so "Phone calls" in two places counts as one topic. */
const key = (s: string) => s.trim().toLowerCase();

/**
 * The syllabus on its timeline: a month ruler, one card per phase with its
 * topics, then the modules that hold anything the month cards leave out, as
 * rows that open on tap. A module fully listed in the cards gets no row; its
 * anchor moves to the card that has its topics, so old links still land.
 */
export function Roadmap({
  name,
  visuals,
  modules,
  lead,
}: {
  name: string;
  visuals: CourseVisuals;
  modules: { title: string; items: string[] }[];
  /** Shown above the month ruler: the course page's honest-timeline band. */
  lead?: ReactNode;
}) {
  const months = totalMonths(visuals.roadmap);
  const cols = { gridTemplateColumns: `repeat(${months}, minmax(0, 1fr))` };
  const topics = visuals.roadmap.map((p) => new Set(p.tracks.flatMap((t) => t.items.map(key))));
  const inCards = (item: string) => topics.some((set) => set.has(key(item)));
  const extra = modules.filter((m) => !m.items.every(inCards));
  const anchors = visuals.roadmap.map((): string[] => []);
  for (const m of modules.filter((x) => !extra.includes(x))) {
    const hits = topics.map((set) => m.items.filter((item) => set.has(key(item))).length);
    anchors[hits.indexOf(Math.max(...hits))].push(moduleAnchor(m.title));
  }
  return (
    <section className="section" id="syllabus" aria-labelledby="roadmap-title">
      <div className="container-x">
        <span id="roadmap" className="block scroll-mt-32" />
        <SectionHeader
          eyebrow="Syllabus and timeline"
          eyebrowTone="sun"
          title={<span id="roadmap-title">{`Full ${name} syllabus, month by month`}</span>}
          subtitle={`${visuals.roadmap.length} phases across ${months} months. Each one builds on the last, and topics come back later, harder, so you keep them.`}
        />
        {lead}
        <div>
          {/* Decorative ruler: aria-hidden spans, so screen readers and the
              Markdown twin get the phase cards below, not "M1 M2 M3". */}
          <div className="hidden gap-1.5 md:grid" style={cols}>
            {Array.from({ length: months }, (_, i) => (
              <span
                key={i}
                aria-hidden
                className="block rounded-md bg-white border border-border py-1.5 text-center text-xs font-display font-bold text-ink/80"
              >
                {`M${i + 1}`}
              </span>
            ))}
          </div>
          <div className="mt-1.5 hidden gap-1.5 md:grid" style={cols}>
            {visuals.roadmap.map((p, i) => (
              <span
                key={p.title}
                aria-hidden
                className={`${TONE[p.tone].bar} block rounded-lg px-2 py-2 text-xs md:text-sm font-display font-bold truncate`}
                style={{ gridColumn: `${p.from} / ${p.to + 1}` }}
                title={p.title}
              >
                {`${i + 1}. ${p.title}`}
              </span>
            ))}
          </div>

          <Reveal stagger className="grid gap-4 md:mt-8 md:grid-cols-3 md:gap-5">
            {visuals.roadmap.map((p, i) => (
              <article
                key={p.title}
                id={monthAnchor(p.from)}
                className={`relative rounded-2xl border p-5 ${TONE[p.tone].soft}`}
              >
                {anchors[i].map((id) => (
                  <span key={id} id={id} className="absolute top-0" />
                ))}
                <div className="flex items-center gap-3">
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-display font-extrabold ${TONE[p.tone].bar}`}
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <div
                      className={`text-xs font-bold uppercase tracking-wider ${TONE[p.tone].text}`}
                    >
                      {monthSpan(p)}
                    </div>
                    <h3 className="font-display font-bold text-ink text-lg leading-tight">
                      {p.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-sm text-ink/85">{p.goal}</p>
                {p.tracks.map((t) => (
                  <div key={t.skill} className="mt-4">
                    <div
                      className={`text-xs font-bold uppercase tracking-wider ${TONE[p.tone].text}`}
                    >
                      {t.skill}
                    </div>
                    <ul className="mt-1.5 space-y-1.5 text-sm text-ink/90">
                      {t.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <Icon name="check" size={14} className="mt-0.5 shrink-0 text-brand" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </article>
            ))}
          </Reveal>
          {extra.length > 0 && (
            <div className="mt-8">
              <h3 className="font-display text-lg font-extrabold text-ink">Also in this course</h3>
              <div className="mt-3 grid items-start gap-2 md:grid-cols-2 md:gap-3">
                {extra.map((m) => (
                  <details
                    key={m.title}
                    id={moduleAnchor(m.title)}
                    className="group scroll-mt-32 rounded-xl border border-border bg-white"
                  >
                    <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-2.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/25">
                      <h4 className="font-display text-base font-bold leading-snug text-ink">
                        {m.title}
                      </h4>
                      <Icon
                        name="arrow-right"
                        size={16}
                        className="shrink-0 rotate-90 text-brand transition group-open:rotate-[-90deg]"
                      />
                    </summary>
                    <ul className="space-y-1.5 px-4 pb-4 text-sm text-ink/90">
                      {m.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <Icon name="check" size={14} className="mt-0.5 shrink-0 text-brand" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </div>
          )}
          {visuals.roadmapNote && <p className="mt-5 text-sm text-ink/80">{visuals.roadmapNote}</p>}
        </div>
      </div>
    </section>
  );
}

/**
 * Skill × phase matrix. A cell shows how many topics that phase introduces
 * for that skill — counted from the roadmap, never estimated.
 */
export function CoverageMap({ title, visuals }: { title: string; visuals: CourseVisuals }) {
  const phases = visuals.roadmap;
  const skills = Array.from(new Set(phases.flatMap((p) => p.tracks.map((t) => t.skill))));
  const count = (phase: RoadmapPhase, skill: string) =>
    phase.tracks.find((t) => t.skill === skill)?.items.length ?? 0;
  const max = Math.max(1, ...phases.flatMap((p) => skills.map((s) => count(p, s))));
  const topics = phases.reduce((n, p) => n + p.tracks.reduce((m, t) => m + t.items.length, 0), 0);
  return (
    <section className="section" id="skills" aria-labelledby="coverage-title">
      <div className="container-x">
        <SectionHeader
          eyebrow="Coverage Map"
          eyebrowTone="indigo"
          title={<span id="coverage-title">{topics} topics, mapped skill by skill</span>}
          subtitle={`Where each skill in ${title} gets its new topics. Darker cells mean more new topics in that phase.`}
        />
        <div
          data-swipe=""
          tabIndex={0}
          role="region"
          aria-label="Topics by skill and phase (scrolls sideways)"
          className="overflow-x-auto rounded-2xl border border-border bg-white"
        >
          <table className="w-full min-w-[480px] text-sm">
            <caption className="sr-only">
              Number of new topics per skill in each phase of {title}
            </caption>
            <thead>
              <tr className="bg-brand-soft/50">
                <th scope="col" className="px-3 py-3 text-left font-display text-ink">
                  Skill
                </th>
                {phases.map((p, i) => (
                  <th key={p.title} scope="col" className="px-3 py-3 text-center font-display">
                    <span className={`block ${TONE[p.tone].text}`}>
                      {i + 1}. {p.title}
                    </span>
                    <span className="block text-xs font-semibold text-ink/70">{monthSpan(p)}</span>
                  </th>
                ))}
                <th scope="col" className="px-3 py-3 text-center font-display text-ink">
                  Total
                </th>
              </tr>
            </thead>
            <tbody>
              {skills.map((skill) => {
                const total = phases.reduce((n, p) => n + count(p, skill), 0);
                return (
                  <tr key={skill} className="border-t border-border">
                    <th
                      scope="row"
                      className="px-3 py-2.5 text-left font-display font-bold text-ink"
                    >
                      {skill}
                    </th>
                    {phases.map((p) => {
                      const n = count(p, skill);
                      return (
                        <td key={p.title} className="px-2 py-2 text-center">
                          {n === 0 ? (
                            <span className="text-ink/40" aria-label="none">
                              —
                            </span>
                          ) : (
                            <span
                              className={`inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-2 font-display font-extrabold ${TONE[p.tone].bar}`}
                              style={{ opacity: 0.45 + 0.55 * (n / max) }}
                            >
                              {n}
                            </span>
                          )}
                        </td>
                      );
                    })}
                    <td className="px-2 py-2 text-center font-display font-bold text-ink">
                      {total}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {(visuals.vocabulary || visuals.practice) && (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {visuals.vocabulary && (
              <ChipBand icon="book" title="Vocabulary themes" items={visuals.vocabulary} />
            )}
            {visuals.practice && (
              <ChipBand
                icon="refresh"
                title="Practice between classes"
                items={visuals.practice}
                dark
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function ChipBand({
  icon,
  title,
  items,
  dark,
}: {
  icon: IconName;
  title: string;
  items: string[];
  dark?: boolean;
}) {
  return (
    <div className={`rounded-2xl p-5 ${dark ? "bg-ink text-cream" : "bg-[#F4F4FF] text-ink"}`}>
      <h3
        className={`flex items-center gap-2 font-display font-bold ${dark ? "text-cream" : "text-ink"}`}
      >
        <Icon name={icon} size={18} /> {title}
      </h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className={`label-shape px-3 py-1 text-sm font-semibold ${
              dark ? "bg-white/10 text-white" : "bg-white text-ink border border-indigo-pop/20"
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The adult catalogue as a ladder: where to start, how often each room meets
 * and what it costs, read from the lineup in fees.ts.
 */
export const LADDER: { slug: string; step: string; who: string }[] = [
  {
    slug: "spoken-english",
    step: "Start here",
    who: "First sentences, explained in Hindi or Bengali",
  },
  {
    slug: "communication-fundamentals",
    step: "Brush up",
    who: "Knows some English, needs the basics brushed up",
  },
  {
    slug: "intermediate-english",
    step: "Level up",
    who: "Basic sentences work: grammar, flow and work emails do not",
  },
  {
    slug: "interactive-speaking",
    step: "Unfreeze",
    who: "Freezes on the mic, in meetings or on client calls",
  },
];

export function CourseLadder({ highlight }: { highlight?: string }) {
  const rows = LADDER.map((r) => ({ ...r, course: COURSES[r.slug] })).filter((r) => r.course);
  return (
    <section className="section bg-brand-soft/30" aria-labelledby="ladder-title">
      <div className="container-x">
        <SectionHeader
          eyebrow="The English Ladder"
          eyebrowTone="indigo"
          title={<span id="ladder-title">Find your step, then the format and fee</span>}
          subtitle="Live rooms for learners 16+ who want to speak English, not just read it, about 6 learners each. Every course can be extended month by month."
        />
        <ol className="space-y-2 md:space-y-3">
          {rows.map((r, i) => {
            const facts = LINEUP[r.slug as keyof typeof LINEUP];
            const on = highlight === r.slug;
            return (
              <li key={r.slug}>
                <Link
                  to={`/course-${r.slug}` as "/course-communication-fundamentals"}
                  className={`group flex items-center gap-3 rounded-xl border bg-white px-3 py-2.5 transition hover:-translate-y-0.5 hover:shadow-lg md:gap-4 md:p-4 ${
                    on ? "border-indigo-pop ring-2 ring-indigo-pop/30" : "border-border"
                  }`}
                  aria-current={on ? "page" : undefined}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink font-display font-extrabold text-cream md:h-10 md:w-10">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-base font-bold leading-snug text-ink group-hover:text-brand">
                      {r.course.title}
                    </div>
                    <div className="text-xs leading-snug text-ink/80">
                      <span className="font-bold text-indigo-pop">
                        {on ? "You are here" : r.step}
                      </span>
                      {" · "}
                      {facts
                        ? `${facts.perWeek} classes a week · ${facts.stayShort}`
                        : r.course.duration}
                    </div>
                    <div className="hidden text-xs text-ink/75 md:block">{r.who}</div>
                  </div>
                  <div className="shrink-0 text-right font-display font-extrabold text-ink">
                    {facts ? facts.display : r.course.price}
                    {facts && <span className="block text-xs font-bold text-ink/70">a month</span>}
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
