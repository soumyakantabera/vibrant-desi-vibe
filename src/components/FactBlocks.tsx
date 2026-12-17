import { Icon, type IconName } from "./Icon";
import { FACT_BLOCKS } from "@/lib/positioning";
import { VOICE_NOTE_LINE, voiceHref } from "@/lib/whatsapp";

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

/* On dark sections each fact is a frosted tile: a faint white surface with
   white text, and the colour only in the small icon chip. Tiles are
   information, so they never take a button's solid fill (blue, WhatsApp
   green) and can't be mistaken for something to tap. */
const DARK = {
  sun: "bg-white/10 text-white",
  brand: "bg-white/10 text-white",
  indigo: "bg-white/10 text-white",
} as const;
const DARK_SUB = {
  sun: "text-white/80",
  brand: "text-white/80",
  indigo: "text-white/80",
} as const;
const DARK_ICON = {
  sun: "bg-sunshine text-ink",
  brand: "bg-[#ffb4a6] text-ink",
  indigo: "bg-[#b9caff] text-ink",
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
              dark ? `border-transparent ${DARK[f.tone]}` : LIGHT[f.tone]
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
                className={`block text-[11.5px] leading-snug sm:text-xs ${dark ? DARK_SUB[f.tone] : "opacity-85"}`}
              >
                {f.sub}
              </span>
            </span>
          </li>
        ))}
      </ul>
      {reply && (
        <a
          href={voiceHref()}
          target="_blank"
          rel="noopener noreferrer"
          data-cta-goal="voice_note"
          className={`mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold underline underline-offset-4 ${dark ? "text-white/90" : "text-ink/75"}`}
        >
          <Icon name="mic" size={14} /> {VOICE_NOTE_LINE}
        </a>
      )}
    </div>
  );
}
