import { Icon, type IconName } from "./Icon";
import { FACT_BLOCKS } from "@/lib/positioning";
import { VOICE_NOTE_LINE } from "@/lib/whatsapp";

export type FactBlock = {
  icon: IconName;
  tone: "sun" | "brand" | "indigo";
  top: string;
  sub: string;
};

const LIGHT = {
  sun: "bg-amber-soft border-sunshine/45 text-[#6A4A10]",
  brand: "bg-brand-soft border-brand/25 text-brand-deep",
  indigo: "bg-slate-soft border-indigo-pop/25 text-[#1F3D8F]",
} as const;
const LIGHT_ICON = {
  sun: "bg-sunshine text-ink",
  brand: "bg-brand text-white",
  indigo: "bg-indigo-pop text-white",
} as const;

/* On the green hero the tiles stay calm white glass; each fact's colour
   shows only in its icon circle and a thin top edge. */
const DARK_EDGE = {
  sun: "border-t-[#FFD36B]",
  brand: "border-t-[#FF9C86]",
  indigo: "border-t-[#A9BCFF]",
} as const;
const DARK_ICON = {
  sun: "bg-[#FFD36B] text-ink",
  brand: "bg-[#FF9C86] text-ink",
  indigo: "bg-[#A9BCFF] text-ink",
} as const;

/**
 * The facts (fee, format, who it is for) as three blocks instead of a
 * sentence. Light tone on white or paper; dark tone on the green hero.
 */
export function FactBlocks({
  tone = "light",
  className = "",
  reply = true,
  items = FACT_BLOCKS,
}: {
  /** Defaults to the site facts: fee, format, who it is for. */
  items?: readonly FactBlock[];
  tone?: "light" | "dark";
  className?: string;
  /** Add the voice-note line (a written review within 24 hours) under the blocks. */
  reply?: boolean;
}) {
  const dark = tone === "dark";
  return (
    <div className={className}>
      <ul className="grid grid-cols-3 gap-2" aria-label="Fee, format and who it is for">
        {items.map((f) => (
          <li
            key={f.top}
            className={`flex min-w-0 flex-col gap-1.5 rounded-2xl border p-2.5 sm:flex-row sm:items-center sm:gap-2.5 sm:p-3 ${
              dark
                ? `border-white/20 border-t-[3px] bg-white/10 text-white ${DARK_EDGE[f.tone]}`
                : LIGHT[f.tone]
            }`}
          >
            <span
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${
                dark ? DARK_ICON[f.tone] : LIGHT_ICON[f.tone]
              }`}
              aria-hidden="true"
            >
              <Icon name={f.icon} size={17} />
            </span>
            <span className="min-w-0">
              <strong className="block font-display text-[13px] font-extrabold leading-tight sm:text-sm">
                {f.top}
              </strong>
              <span
                className={`block text-[11.5px] leading-snug sm:text-xs ${dark ? "text-white/85" : "opacity-85"}`}
              >
                {f.sub}
              </span>
            </span>
          </li>
        ))}
      </ul>
      {reply && (
        <p
          className={`mt-2 flex items-center gap-1.5 text-xs font-semibold ${dark ? "text-white/85" : "text-ink/65"}`}
        >
          <Icon name="mic" size={14} /> {VOICE_NOTE_LINE}
        </p>
      )}
    </div>
  );
}
