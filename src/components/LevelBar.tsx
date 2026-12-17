const BANDS = ["A1", "A2", "B1", "B2", "C1"] as const;
/** Bands above the minimum: rose, blue and violet at 65% opacity, like the
 *  fact tiles, so the bar reads as information and not as buttons. */
const ABOVE = [
  "bg-[#d61a45]/65 text-white",
  "bg-[#2563eb]/65 text-white",
  "bg-[#7a5af0]/65 text-white",
] as const;
type Band = (typeof BANDS)[number];

/**
 * "Minimum level: around A2" as a five-step bar instead of a sentence. Bands
 * below the minimum are struck through; the minimum is marked. On dark heroes.
 */
export function LevelBar({ min, className = "" }: { min: Band; className?: string }) {
  const at = BANDS.indexOf(min);
  return (
    <>
      {/* Phones: one row, so the consultation button stays on the first screen (A/B, Dec 2026).
          The hero's "Check level" button sits under it. */}
      <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-sm md:hidden ${className}`}>
        <span className="inline-flex min-h-[32px] items-center rounded-lg bg-[#b35f00]/65 px-3 font-display font-extrabold text-white">
          {`Starts at ${min}`}
        </span>
        <span className="font-semibold text-white/85">Not a beginner course</span>
      </div>
      <LevelBands min={min} at={at} className={`hidden md:block ${className}`} />
    </>
  );
}

function LevelBands({ min, at, className }: { min: Band; at: number; className: string }) {
  return (
    <div className={`max-w-xl ${className}`}>
      <p className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-display font-extrabold text-white">
          {`Minimum level: around ${min}`}
        </span>
        <span className="text-xs font-semibold text-white/75">Not a beginner course</span>
      </p>
      <ol
        className="mt-2 grid grid-cols-5 gap-1"
        aria-label={`Levels A1 to C1; this course starts at ${min}`}
      >
        {BANDS.map((b, i) => {
          const below = i < at;
          const start = i === at;
          return (
            <li
              key={b}
              className={`relative flex h-9 items-center justify-center rounded-lg font-display text-sm font-extrabold ${
                below
                  ? "bg-white/8 text-white/40 line-through decoration-white/40"
                  : start
                    ? "bg-[#b35f00]/65 text-white ring-2 ring-sunshine ring-inset"
                    : (ABOVE[i - at - 1] ?? ABOVE[ABOVE.length - 1])
              }`}
              aria-label={below ? `${b}: below the minimum` : start ? `${b}: minimum` : b}
            >
              {b}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
