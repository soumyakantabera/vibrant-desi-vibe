import type { CSSProperties } from "react";

import type { BarsBlock, StatsBlock, TimelineBlock, VizColor } from "@/content/blog/blocks";
import { inline } from "@/components/ArticleBody";
import { VizIn } from "@/components/viz/Viz";
import { BoloParrot } from "@/components/mascots/BoloParrot";
import { MithuMacaw, type MithuPose } from "@/components/mascots/MithuMacaw";
import { SpeechBubble } from "@/components/mascots/SpeechBubble";
import { useInView } from "@/components/mascots/useInView";
import type { Tone } from "@/lib/tones";

/**
 * Data blocks for articles and guides (December 2026).
 *
 * Look: picture-book, not dashboard. Chunky bars with the value printed on
 * them, each row in its own colour on a tinted track (option B of the colour
 * exploration), Bolo perched on the Learn With Smile bar, and Mithu telling
 * the reader the one thing to take away in a speech bubble.
 *
 * Contract kept from the first version: every block is list markup and the
 * drawn parts are aria-hidden, so the .md twin and llms-full.txt get each row
 * as a "label: value" bullet, the bubble as a sentence and the source line as
 * a citation. Birds are decorative SVG and drop out of the Markdown.
 *
 * Colour: four validated hues (site tiles: green, blue, saffron, violet;
 * colourblind check passes on adjacent pairs, and every bar is named and
 * valued in text). Learn With Smile rows are coloured; competitor rows are
 * neutral gray so our row is the one the eye lands on.
 */

type Paint = VizColor | "gray";

const C: Record<Paint, { solid: string; soft: string; tail: string; ring: string; mark: string }> =
  {
    gray: {
      solid: "bg-[#8a93a3]",
      soft: "bg-[#eef0f3]",
      tail: "bg-[#8a93a3]/45",
      ring: "border-[#8a93a3]/35",
      mark: "bg-[linear-gradient(#dfe2e8,#dfe2e8)]",
    },
    green: {
      solid: "bg-tile-green",
      soft: "bg-brand-soft",
      tail: "bg-tile-green/45",
      ring: "border-tile-green/35",
      mark: "bg-[linear-gradient(#bfe8d6,#bfe8d6)]",
    },
    blue: {
      solid: "bg-tile-blue",
      soft: "bg-slate-soft",
      tail: "bg-tile-blue/45",
      ring: "border-tile-blue/35",
      mark: "bg-[linear-gradient(#cfdcfd,#cfdcfd)]",
    },
    saffron: {
      solid: "bg-tile-saffron",
      soft: "bg-amber-soft",
      tail: "bg-tile-saffron/45",
      ring: "border-tile-saffron/35",
      mark: "bg-[linear-gradient(#fbdcc4,#fbdcc4)]",
    },
    red: {
      solid: "bg-tile-red",
      soft: "bg-terra-soft",
      tail: "bg-tile-red/45",
      ring: "border-tile-red/35",
      mark: "bg-[linear-gradient(#f8d3da,#f8d3da)]",
    },
    violet: {
      solid: "bg-tile-violet",
      soft: "bg-plum-soft",
      tail: "bg-tile-violet/45",
      ring: "border-tile-violet/35",
      mark: "bg-[linear-gradient(#ddd4fc,#ddd4fc)]",
    },
  };
const ORDER: VizColor[] = ["green", "blue", "saffron", "violet"];

/** Dot-grid exercise-book paper. */
const PAPER =
  "bg-[radial-gradient(rgba(20,33,61,0.07)_1px,transparent_1px)] [background-size:18px_18px]";

function Source({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <p className="relative mt-4 text-xs leading-relaxed text-ink/70">Source: {inline(text)}</p>
  );
}

/** Mithu at the foot of the figure, saying the takeaway. */
function Narrator({ say, pose }: { say?: string; pose: MithuPose }) {
  const [ref, on] = useInView<HTMLDivElement>();
  if (!say) return null;
  return (
    <div ref={ref} data-motion={on ? "on" : "off"} className="relative mt-5 flex items-end gap-1">
      <MithuMacaw pose={pose} size={78} perch={false} decorative animated className="shrink-0" />
      <SpeechBubble tail="left" tone="mithu" className="mb-8 max-w-[26rem]">
        {inline(say)}
      </SpeechBubble>
    </div>
  );
}

function Title({ text, unit, color }: { text?: string; unit?: string; color: Paint }) {
  if (!text) return null;
  return (
    <figcaption className="relative font-display text-lg font-extrabold leading-snug text-ink md:text-xl">
      <span className={`bg-[length:100%_42%] bg-bottom bg-no-repeat ${C[color].mark}`}>{text}</span>
      {unit && <span className="ml-1 text-sm font-semibold text-ink/65">({unit})</span>}
    </figcaption>
  );
}

export function BarsFigure({ block }: { block: BarsBlock; t?: Tone }) {
  const max = block.max ?? Math.max(...block.rows.map((r) => r.value));
  // Learn With Smile rows get colour; competitors stay gray.
  const colors: Paint[] = block.rows.map((r) => r.color ?? (r.ours ? "green" : "gray"));
  const ours = block.rows.findIndex((r) => r.ours);
  return (
    <figure
      data-viz="bars"
      className={`relative mt-8 overflow-hidden rounded-[1.75rem] border-2 border-ink/10 bg-paper p-5 md:p-7 ${PAPER}`}
    >
      <Title text={block.title} unit={block.unit} color={colors[ours >= 0 ? ours : 0]} />
      <VizIn as="ul" className="relative mt-5 space-y-5" role="list">
        {block.rows.map((r, i) => {
          const c = C[colors[i]];
          const highPct = (r.value / max) * 100;
          const lowShare = ((r.low ?? r.value) / Math.max(r.value, 0.0001)) * 100;
          const inside = highPct >= 34;
          return (
            <li
              key={r.label}
              title={`${r.label}: ${r.display}`}
              style={{ "--d": `${i * 140}ms` } as CSSProperties}
            >
              <span
                className={`block text-[15px] leading-snug ${
                  r.ours ? "font-display font-extrabold text-ink" : "font-semibold text-ink/85"
                }`}
              >
                {r.label}
                <span className="sr-only">:</span>
              </span>{" "}
              <span className={`relative mt-1.5 flex h-9 items-center rounded-full ${c.soft}`}>
                <span
                  className={`viz-bar relative flex h-full items-center rounded-full ${
                    r.ours ? "shadow-[0_6px_14px_-8px_rgba(4,129,91,.8)]" : ""
                  }`}
                  style={{ width: `${Math.max(highPct, 7)}%` }}
                >
                  {r.low !== undefined && r.low < r.value && (
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 rounded-full ${c.tail}`}
                    />
                  )}
                  {/* solid to the low end, lighter to the high end of a range */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-0 left-0 min-w-5 rounded-full ${c.solid}`}
                    style={{ width: `${lowShare}%` }}
                  />
                  {inside && (
                    <strong
                      className={`relative ml-auto whitespace-nowrap ${r.ours && highPct > 80 ? "mr-14" : "mr-3"} font-display text-sm font-extrabold text-white [text-shadow:0_1px_1px_rgba(0,0,0,.25)]`}
                    >
                      {r.display}
                    </strong>
                  )}
                </span>
                {!inside && (
                  <strong className="ml-3 whitespace-nowrap font-display text-sm font-extrabold text-ink">
                    {r.display}
                  </strong>
                )}
                {r.ours && (
                  <span aria-hidden="true" className="absolute -top-3 right-2">
                    <BoloParrot pose="cheer" size={44} perch={false} decorative />
                  </span>
                )}
              </span>
              {r.note && (
                <span className="mt-1 block text-xs text-ink/70">
                  <span className="sr-only"> · </span>
                  {inline(r.note)}
                </span>
              )}
            </li>
          );
        })}
      </VizIn>
      {block.caption && (
        <p className="relative mt-5 text-sm font-medium text-ink/85">{inline(block.caption)}</p>
      )}
      <Narrator say={block.say} pose="explain" />
      <Source text={block.source} />
    </figure>
  );
}

export function StatTiles({ block }: { block: StatsBlock; t?: Tone }) {
  return (
    <div data-viz="stats" className="mt-8">
      <VizIn
        as="ul"
        role="list"
        className={`grid gap-4 pt-2 ${block.items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
      >
        {block.items.map((s, i) => {
          const c = C[s.color ?? ORDER[i % 4]];
          return (
            <li
              key={s.label}
              className={`viz-pop relative rounded-3xl border-2 p-5 shadow-[0_10px_22px_-18px_rgba(20,33,61,.7)] ${c.soft} ${c.ring} ${
                i % 2 ? "sm:rotate-[1.2deg]" : "sm:-rotate-[1.2deg]"
              }`}
              style={{ "--d": `${i * 100}ms` } as CSSProperties}
            >
              {/* sticker tape */}
              <span
                aria-hidden="true"
                className="absolute -top-2.5 left-1/2 h-5 w-14 -translate-x-1/2 rotate-[-3deg] rounded-sm bg-white/85 shadow-sm"
              />
              <span
                aria-hidden="true"
                className={`mb-3 block h-2.5 w-10 rounded-full ${c.solid}`}
              />
              <strong className="block font-display text-4xl font-extrabold leading-none text-ink">
                {s.value}
              </strong>
              <span className="sr-only">: </span>
              <span className="mt-2 block font-display text-[15px] font-extrabold text-ink">
                {s.label}
              </span>
              {s.note && (
                <span className="mt-1 block text-sm leading-snug text-ink/75">
                  {inline(s.note)}
                </span>
              )}
            </li>
          );
        })}
      </VizIn>
      <Narrator say={block.say} pose="clap" />
      <Source text={block.source} />
    </div>
  );
}

export function TimelineFigure({ block }: { block: TimelineBlock; t?: Tone }) {
  return (
    <div data-viz="timeline" className="mt-8">
      <VizIn as="ol" role="list" className="relative space-y-5 pl-12">
        {/* the flight path */}
        <svg
          aria-hidden="true"
          className="absolute left-0 top-0 h-full w-10"
          preserveAspectRatio="none"
          viewBox="0 0 40 100"
        >
          <path
            d="M20 2 C34 18 6 30 20 50 C34 70 6 82 20 98"
            fill="none"
            stroke="rgba(20,33,61,.22)"
            strokeWidth="2.5"
            strokeDasharray="5 6"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {block.items.map((s, i) => {
          const c = C[s.color ?? ORDER[i % 4]];
          return (
            <li
              key={s.title}
              className="viz-pop relative"
              style={{ "--d": `${i * 120}ms` } as CSSProperties}
            >
              <span
                aria-hidden="true"
                className={`absolute -left-12 top-3 grid h-10 w-10 place-items-center rounded-full border-4 border-white font-display text-sm font-extrabold text-white shadow-md ${c.solid}`}
              >
                {i + 1}
              </span>
              <div className={`rounded-3xl border-2 p-5 ${c.soft} ${c.ring}`}>
                <span className="text-xs font-display font-extrabold uppercase tracking-wider text-ink/70">
                  {s.when}
                </span>
                <span className="sr-only">: </span>
                <strong className="mt-0.5 block font-display text-lg text-ink">{s.title}</strong>
                <span className="sr-only">. </span>
                <span className="mt-1 block text-[15px] leading-relaxed text-ink/85">
                  {inline(s.text)}
                </span>
              </div>
            </li>
          );
        })}
      </VizIn>
      <Narrator say={block.say} pose="nod" />
    </div>
  );
}
