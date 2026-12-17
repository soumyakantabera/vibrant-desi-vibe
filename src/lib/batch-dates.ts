/**
 * Real dates for the hero: the next consultation and each course's next batch.
 *
 * Empty until you fill it, and an entry hides itself after its `until` day, so
 * the page never shows a date that has passed. Only put dates that are real.
 *
 *   consultation: { text: "today 8pm", until: "2026-12-30" }
 *   batches: { "communication-fundamentals": { text: "evening batch starts 5 Jan", until: "2027-01-05" } }
 *
 * `until` is the last day (YYYY-MM-DD, IST) the text is still true.
 */
export type DatedLine = { text: string; until: string };

export const NEXT_DATES: {
  consultation: DatedLine | null;
  /** Keyed by course slug. */
  batches: Partial<Record<string, DatedLine>>;
} = {
  consultation: null,
  batches: {},
};

function live(d: DatedLine | null | undefined, now: Date): d is DatedLine {
  if (!d) return false;
  const end = new Date(`${d.until}T23:59:59+05:30`);
  return now.getTime() <= end.getTime();
}

/** "Next consultation: today 8pm · Fundamentals evening batch starts 5 Jan", or null. */
export function nextDatesLine(slug?: string, now: Date = new Date()): string | null {
  const parts: string[] = [];
  if (live(NEXT_DATES.consultation, now))
    parts.push(`Next consultation: ${NEXT_DATES.consultation.text}`);
  const batch = slug ? NEXT_DATES.batches[slug] : undefined;
  if (live(batch, now)) parts.push(batch.text);
  return parts.length ? parts.join(" · ") : null;
}
