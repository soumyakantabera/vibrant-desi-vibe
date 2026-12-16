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
              dark ? "border-white/20 bg-white/10 text-white" : LIGHT[f.tone]
            }`}
          >
            <span
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${
                dark ? "bg-white/15 text-sunshine" : LIGHT_ICON[f.tone]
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
