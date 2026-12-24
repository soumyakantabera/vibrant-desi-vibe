import type { CSSProperties } from "react";

import { inline } from "@/components/ArticleBody";
import { C, Narrator, ORDER, PAPER, Title } from "@/components/viz/DataBlocks";
import { VizIn } from "@/components/viz/Viz";
import type {
  ClockBlock,
  PathBlock,
  VizColor,
  WordOrderBlock,
  WordRole,
} from "@/content/blog/blocks";

/**
 * Three drawings about speaking (24 December 2026): where the action word goes,
 * how long each part of an answer takes, and which course a few yes/no
 * questions lead to. Same paper, hues and birds as DataBlocks, and the same
 * contract: list markup, so the .md twin reads every row as text.
 */

const CARD = `relative mt-8 overflow-hidden rounded-[1.75rem] border-2 border-ink/10 bg-paper p-5 md:p-7 ${PAPER}`;

const ROLE: Record<WordRole, { chip: string; dot: string }> = {
  who: { chip: `${C.blue.soft} ${C.blue.ring}`, dot: C.blue.solid },
  // The action word is also underlined and heavier, so colour is not the only cue.
  action: {
    chip: `${C.saffron.soft} border-tile-saffron font-extrabold underline decoration-2 underline-offset-4`,
    dot: C.saffron.solid,
  },
  rest: { chip: "bg-white border-ink/15", dot: "bg-[#8a93a3]" },
};

export function WordOrderFigure({ block }: { block: WordOrderBlock }) {
  return (
    <figure data-viz="wordorder" className={CARD}>
      <Title text={block.title} color="saffron" />
      <p className="relative mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-ink/80">
        {(Object.keys(ROLE) as WordRole[]).map((r) => (
          <span key={r} className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className={`h-3 w-3 rounded-full ${ROLE[r].dot}`} />
            {block.legend[r]}{" "}
          </span>
        ))}
      </p>
      <div className="relative mt-4 space-y-4">
        {block.sets.map((set) => (
          <VizIn
            as="ul"
            role="list"
            key={set[0].words.map((w) => w.text).join(" ")}
            className="space-y-3 rounded-2xl border border-ink/10 bg-white/80 p-4"
          >
            {set.map((row, i) => (
              <li
                key={row.name}
                className="viz-pop sm:flex sm:items-center sm:gap-3"
                style={{ "--d": `${i * 160}ms` } as CSSProperties}
              >
                <span className="block w-20 shrink-0 text-sm font-bold text-ink/75">
                  {row.name}
                  <span className="sr-only">: </span>
                </span>
                <span lang={row.lang} className="mt-1 flex flex-wrap gap-1.5 sm:mt-0">
                  {row.words.map((w) => (
                    <span
                      key={w.text}
                      className={`rounded-xl border-2 px-2.5 py-1 text-[15px] text-ink ${ROLE[w.role].chip}`}
                    >
                      {w.text}{" "}
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </VizIn>
        ))}
      </div>
      <Narrator say={block.say} pose="explain" />
    </figure>
  );
}

const paint = (color: VizColor | undefined, i: number) => C[color ?? ORDER[i % ORDER.length]];

export function ClockFigure({ block }: { block: ClockBlock }) {
  const total = block.parts.reduce((n, p) => n + p.seconds, 0);
  return (
    <figure data-viz="clock" className={CARD}>
      <Title text={block.title} unit={`${total} seconds`} color="green" />
      <VizIn className="relative mt-5">
        <span aria-hidden="true" className="flex h-9 gap-1">
          {block.parts.map((p, i) => (
            <span
              key={p.label}
              className={`viz-bar grid place-items-center rounded-lg font-display text-sm font-extrabold text-white [text-shadow:0_1px_1px_rgba(0,0,0,.25)] ${paint(p.color, i).solid}`}
              style={{ flexGrow: p.seconds, flexBasis: 0, "--d": `${i * 160}ms` } as CSSProperties}
            >
              {p.seconds}s
            </span>
          ))}
        </span>
      </VizIn>
      <ol role="list" className="relative mt-5 space-y-3">
        {block.parts.map((p, i) => (
          <li key={p.label} className="flex gap-3">
            <span
              aria-hidden="true"
              className={`mt-1.5 h-3 w-3 shrink-0 rounded-full ${paint(p.color, i).solid}`}
            />
            <span className="text-[15px] leading-relaxed text-ink/85">
              <strong className="font-display text-ink">{p.label}</strong>{" "}
              <span className="text-sm text-ink/70">({p.seconds} sec)</span>
              <span className="sr-only">: </span>
              <span className="block">{inline(p.line)}</span>
            </span>
          </li>
        ))}
      </ol>
      <Narrator say={block.say} pose="nod" />
    </figure>
  );
}

export function PathFigure({ block }: { block: PathBlock }) {
  return (
    <figure data-viz="path" className={CARD}>
      <Title text={block.title} color="blue" />
      <VizIn as="ol" role="list" className="relative mt-5">
        {block.steps.map((s, i) => {
          const c = paint(undefined, i);
          const stay = s.exitOn === "no" ? "Yes" : "No";
          const leave = s.exitOn === "no" ? "No" : "Yes";
          return (
            <li key={s.q} className="viz-pop" style={{ "--d": `${i * 140}ms` } as CSSProperties}>
              <div className="grid items-center gap-2 md:grid-cols-[1fr_auto_1fr] md:gap-3">
                <p
                  className={`rounded-2xl border-2 p-4 font-display font-bold text-ink ${c.soft} ${c.ring}`}
                >
                  {s.q}
                </p>
                <span className="ml-5 inline-flex w-fit items-center gap-1 rounded-full bg-ink px-3 py-1 text-xs font-extrabold text-white md:ml-0">
                  {leave}
                  <span className="sr-only">: </span>
                  <span aria-hidden="true">→</span>
                </span>
                <p className="ml-5 rounded-2xl border-2 border-ink/15 bg-white p-3 text-[15px] text-ink/90 md:ml-0">
                  {inline(s.exit)}
                </p>
              </div>
              <span className="my-2 ml-5 flex items-center gap-2 text-xs font-extrabold text-ink/75">
                <span aria-hidden="true" className={`h-7 w-1 rounded-full ${c.solid}`} />
                {stay}: go on
              </span>
            </li>
          );
        })}
        <li
          className={`rounded-2xl border-2 p-4 text-[15px] text-ink ${C.green.soft} ${C.green.ring}`}
        >
          {inline(block.end)}
        </li>
      </VizIn>
      <Narrator say={block.say} pose="clap" />
    </figure>
  );
}
