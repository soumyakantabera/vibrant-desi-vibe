import type { ReactNode } from "react";
import { Icon } from "./Icon";

/**
 * The facts in a page head, the same on every page: short lines for what a
 * learner gets (HeroPoints), then one row of small equal tiles for the numbers
 * (HeroStats), then the buttons. Both are plain list text, so search engines
 * and AI assistants read the same facts as the visitor.
 *
 * Put them in a `hero-copy` column: on phones the lines move under the
 * buttons, so Book a consultation stays on the first screen.
 */
export type HeroStat = {
  /** The figure, e.g. "About 6". Short: it stays on one line. */
  value: string;
  /** What it counts, read straight after the figure. */
  label: string;
};

/** "**Same teacher** in every class" with the part between ** ** in bold. */
function bold(text: string): ReactNode {
  return text.split("**").map((part, i) =>
    i % 2 ? (
      <b key={i} className="font-extrabold">
        {part}
      </b>
    ) : (
      part
    ),
  );
}

const TILE_BG = ["bg-tile-blue", "bg-tile-violet", "bg-tile-red", "bg-tile-saffron"];

export function HeroPoints({
  items,
  tone = "dark",
  className = "mt-4",
}: {
  /** Two to four lines of 60 characters at most, key words between ** **. */
  items: readonly ReactNode[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <ul className={`hero-points grid max-w-2xl gap-2 ${className}`}>
      {items.map((item, i) => (
        <li
          key={i}
          className={`flex items-start gap-2 text-sm font-medium leading-snug ${dark ? "text-white" : "text-ink"}`}
        >
          <Icon
            name="check"
            size={18}
            className={`mt-0.5 shrink-0 ${dark ? "text-sunshine" : "text-bolo-teal"}`}
          />
          <span className="min-w-0">{typeof item === "string" ? bold(item) : item}</span>
        </li>
      ))}
    </ul>
  );
}

export function HeroStats({
  items,
  label,
  className = "mt-5",
}: {
  items: readonly HeroStat[];
  /** Names the list for screen readers, e.g. "Course facts". */
  label: string;
  className?: string;
}) {
  return (
    <ul
      className={`hero-stats grid max-w-2xl grid-cols-2 gap-2 sm:grid-cols-4 ${className}`}
      aria-label={label}
    >
      {items.map((s, i) => (
        <li
          key={s.label}
          className={`min-w-0 rounded-xl px-3 py-2.5 text-white ${TILE_BG[i % TILE_BG.length]}`}
        >
          <strong className="block whitespace-nowrap font-display text-lg font-extrabold leading-tight text-white!">
            {s.value}
          </strong>{" "}
          <span className="mt-0.5 block text-xs font-medium leading-snug text-white!">
            {s.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
