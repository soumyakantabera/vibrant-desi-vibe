import { Icon, type IconName } from "./Icon";
import { FACT_BLOCKS } from "@/lib/positioning";
import { usePageFee } from "@/lib/use-page-fee";
import { VOICE_NOTE_LINE, voiceHref } from "@/lib/whatsapp";

export type FactBlock = {
  icon: IconName;
  tone: "sun" | "brand" | "indigo";
  top: string;
  sub: string;
};

const LIGHT = {
  sun: "bg-amber-soft border-sunshine/45 text-amber-ink",
  brand: "bg-brand-soft border-brand/25 text-brand-deep",
  indigo: "bg-slate-soft border-indigo-pop/25 text-slate-ink",
} as const;
const LIGHT_ICON = {
  sun: "bg-sunshine text-ink",
  brand: "bg-brand text-white",
  indigo: "bg-indigo-pop text-white",
} as const;

/* On dark sections each fact is a flat tile in the theme's tile colours
   (--tile-saffron fee, --tile-red format, --tile-blue batch) at 50% opacity
   (the hero shows through), white text, icon on a white chip. Colours are set in styles.css
   (.fact-tile) because dark bands force their own text colour. */
const DARK = {
  sun: "fact-tile fact-saffron",
  brand: "fact-tile fact-red",
  indigo: "fact-tile fact-blue",
} as const;
const DARK_SUB = {
  sun: "font-semibold",
  brand: "font-semibold",
  indigo: "font-semibold",
} as const;
const DARK_ICON = {
  sun: "bg-white/90 text-tile-saffron",
  brand: "bg-white/90 text-tile-red",
  indigo: "bg-white/90 text-tile-blue",
} as const;

/** The site facts with the page's own course fee and batch size. */
function pageFacts(course: { name: string; fee: string; path: string }): readonly FactBlock[] {
  const gdpi = course.fee.endsWith(" once");
  return [
    gdpi ? { ...FACT_BLOCKS[0], top: "Groups of 6–8" } : FACT_BLOCKS[0],
    gdpi
      ? { ...FACT_BLOCKS[1], top: "4 private classes", sub: "then 9 in a group" }
      : FACT_BLOCKS[1],
    {
      ...FACT_BLOCKS[2],
      top: course.fee,
      sub: gdpi ? "taxes included" : "taxes included, paid monthly",
    },
  ];
}

/**
 * The facts (fee, format, who it is for) as three blocks instead of a
 * sentence. Light tone on white or paper; dark tone on the green hero.
 */
export function FactBlocks({
  tone = "light",
  className = "",
  reply = true,
  items: given,
}: {
  /** Defaults to the site facts: fee, format, who it is for. Empty: only the voice-note line. */
  items?: readonly FactBlock[];
  tone?: "light" | "dark";
  className?: string;
  /** Add the voice-note line (a written review within 24 hours) under the blocks. */
  reply?: boolean;
}) {
  const { course } = usePageFee();
  const items = given ?? (course ? pageFacts(course) : FACT_BLOCKS);
  const dark = tone === "dark";
  return (
    <div className={className}>
      {items.length > 0 && (
        <ul
          className={`grid gap-2 ${items.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}
          aria-label="Batch, teacher and fee"
        >
          {items.map((f) => (
            <li
              key={f.top}
              className={`flex min-w-0 flex-col gap-1 shape-tile border p-2 sm:flex-row sm:items-center sm:gap-2 sm:px-2.5 sm:py-2 ${
                dark ? `border-transparent ${DARK[f.tone]}` : LIGHT[f.tone]
              }`}
            >
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center label-shape ${
                  dark ? DARK_ICON[f.tone] : LIGHT_ICON[f.tone]
                }`}
                aria-hidden="true"
              >
                <Icon name={f.icon} size={15} />
              </span>
              <span className="min-w-0">
                <strong className="block font-display text-[12.5px] font-extrabold leading-tight sm:text-[13px]">
                  {f.top}
                </strong>
                <span
                  className={`block text-[12px] leading-snug sm:text-[12px] ${dark ? DARK_SUB[f.tone] : "opacity-85"}`}
                >
                  {f.sub}
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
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
