import type { CSSProperties } from "react";

import type { BarsBlock, StatsBlock, TimelineBlock } from "@/content/blog/blocks";
import { inline } from "@/components/ArticleBody";
import { VizIn } from "@/components/viz/Viz";
import type { Tone } from "@/lib/tones";

/**
 * Data blocks for articles and guides (December 2026 audit).
 *
 * Every block is plain list markup with the drawn parts marked aria-hidden, so
 * `htmlToMarkdown` (src/lib/llms.ts) turns each one into a bullet list of
 * "label: value" lines in the page's .md twin and in llms-full.txt. The chart
 * is for people; the numbers stay text for crawlers, assistants and screen
 * readers. The source line under each figure is the citation an assistant
 * can quote.
 *
 * Colour: one hue per figure (the section's tone). "ours" rows take the solid
 * tone, every other row a neutral ink tint, and the label always names the
 * row, so identity is never colour alone.
 */

function Source({ text }: { text?: string }) {
  if (!text) return null;
  return <p className="mt-3 text-xs leading-relaxed text-ink/70">Source: {inline(text)}</p>;
}

export function BarsFigure({ block, t }: { block: BarsBlock; t: Tone }) {
  const max = block.max ?? Math.max(...block.rows.map((r) => r.value));
  return (
    <figure className={`mt-6 rounded-2xl border bg-white p-5 shadow-sm md:p-6 ${t.border}`}>
      {block.title && (
        <figcaption className="font-display text-base font-bold text-ink md:text-lg">
          {block.title}
          {block.unit && <span className="font-normal text-ink/70"> ({block.unit})</span>}
        </figcaption>
      )}
      <VizIn as="ul" className="mt-4 space-y-4" role="list">
        {block.rows.map((r, i) => {
          // Bars start at zero so lengths compare honestly. A range (8–10) is
          // solid to its low end and lighter from there to its high end.
          const solid = (((r.low ?? r.value) / max) * 100).toFixed(2);
          const tail = (((r.value - (r.low ?? r.value)) / max) * 100).toFixed(2);
          return (
            <li
              key={r.label}
              className="group"
              title={`${r.label}: ${r.display}`}
              style={{ "--d": `${i * 120}ms` } as CSSProperties}
            >
              <span className="flex items-baseline justify-between gap-3 text-sm">
                <span className={r.ours ? "font-display font-bold text-ink" : "text-ink/85"}>
                  {r.label}
                  <span className="sr-only">:</span>
                </span>{" "}
                <strong className="shrink-0 whitespace-nowrap font-display text-ink">
                  {r.display}
                </strong>
              </span>
              <span
                aria-hidden="true"
                className="mt-1.5 block h-3 w-full overflow-hidden rounded-full bg-ink/[0.06]"
              >
                <span
                  className="viz-bar flex h-full transition-opacity group-hover:opacity-80"
                  style={{ width: `${Number(solid) + Number(tail)}%` }}
                >
                  <span
                    className={`block h-full ${Number(tail) > 0 ? "rounded-l-full" : "rounded-full"} ${
                      r.ours ? t.solid : "bg-ink/35"
                    }`}
                    style={{ width: `${(Number(solid) / (Number(solid) + Number(tail))) * 100}%` }}
                  />
                  {Number(tail) > 0 && (
                    <span
                      className={`block h-full flex-1 rounded-r-full opacity-45 ${
                        r.ours ? t.solid : "bg-ink/35"
                      }`}
                    />
                  )}
                </span>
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
      {block.caption && <p className="mt-4 text-sm text-ink/85">{inline(block.caption)}</p>}
      <Source text={block.source} />
    </figure>
  );
}

export function StatTiles({ block, t }: { block: StatsBlock; t: Tone }) {
  return (
    <div className="mt-6">
      <VizIn
        as="ul"
        role="list"
        className={`grid gap-3 ${block.items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
      >
        {block.items.map((s, i) => (
          <li
            key={s.label}
            className={`viz-pop rounded-2xl border p-4 ${t.soft} ${t.border}`}
            style={{ "--d": `${i * 90}ms` } as CSSProperties}
          >
            <strong className="block font-display text-3xl font-extrabold leading-none text-ink">
              {s.value}
            </strong>
            <span className="sr-only">: </span>
            <span className={`mt-2 block font-display text-sm font-bold ${t.text}`}>{s.label}</span>
            {s.note && (
              <span className="mt-1 block text-xs leading-snug text-ink/75">{inline(s.note)}</span>
            )}
          </li>
        ))}
      </VizIn>
      <Source text={block.source} />
    </div>
  );
}

export function TimelineFigure({ block, t }: { block: TimelineBlock; t: Tone }) {
  return (
    <VizIn as="ol" role="list" className="relative mt-6 space-y-4 pl-8">
      <span
        aria-hidden="true"
        className="absolute left-[11px] top-2 bottom-2 w-0.5 rounded-full bg-ink/10"
      />
      {block.items.map((s, i) => (
        <li
          key={s.title}
          className="viz-pop relative"
          style={{ "--d": `${i * 110}ms` } as CSSProperties}
        >
          <span
            aria-hidden="true"
            className={`absolute -left-8 top-1 grid h-6 w-6 place-items-center rounded-full text-[11px] font-bold ${t.solid}`}
          >
            {i + 1}
          </span>
          <div className={`rounded-2xl border bg-white p-4 shadow-sm ${t.border}`}>
            <span className={`text-xs font-display font-bold uppercase tracking-wider ${t.text}`}>
              {s.when}
            </span>
            <span className="sr-only">: </span>
            <strong className="mt-0.5 block font-display text-base text-ink">{s.title}</strong>
            <span className="sr-only">. </span>
            <span className="mt-1 block text-sm leading-relaxed text-ink/85">{inline(s.text)}</span>
          </div>
        </li>
      ))}
    </VizIn>
  );
}
