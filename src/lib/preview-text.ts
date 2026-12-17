/**
 * Link-preview text (og:title, og:description, twitter:*) without prices.
 *
 * A preview is built from the static HTML, with no script and usually not
 * from the reader's country: WhatsApp and iMessage fetch it on the sender's
 * phone, while Facebook, LinkedIn, X, Slack and Telegram fetch it from their
 * own servers. The page can't know where the link was pasted, so the preview
 * names no fee at all; the page then shows the right price list once opened.
 * The <title> and meta description keep their rupee figures for search.
 */

const PRICE =
  /(?:\b(?:live from|from|starts? at|at|for)\s+)?₹\s?[\d,]+(?:\s?[–-]\s?₹?[\d,]+)?(?:\s?\/\s?(?:month|mo|माह|মাস))?(?:\s+(?:से|থেকে))?/giu;

const TAX =
  /,?\s*(?:\b(?:incl\.|inclusive of|including)\s+tax(?:es)?(?:\s+in India)?|\btax(?:es)? included|\btax-inclusive)/giu;

function tidy(s: string): string {
  return s
    .replace(/\s{2,}/g, " ")
    .replace(/\s+([,.;:?!।)])/g, "$1")
    .replace(/\(\s+/g, "(")
    .replace(/([,:;])\s*(?=[,.;:?!।])/g, "")
    .replace(/,\s*,/g, ",")
    .replace(/^[\s,;:]+/, "")
    .trim();
}

function words(s: string): number {
  return s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

function capitalise(s: string): string {
  return s.replace(/^[a-z]/, (c) => c.toUpperCase());
}

/** Description: drop the price (and "incl. taxes" with it) sentence by sentence. */
export function previewDescription(text: string, fallback: string): string {
  if (!text.includes("₹")) return text;
  const out: string[] = [];
  // "incl. taxes" is not a sentence end.
  for (const sentence of text.split(/(?<!\bincl\.)(?<=[.?!।])\s+/u)) {
    if (!sentence.includes("₹")) {
      out.push(sentence);
      continue;
    }
    // A price range is a market figure ("₹8,000–₹35,000 typical"): the
    // sentence means nothing without it.
    if (/₹\s?[\d,]+\s?[–-]\s?₹/u.test(sentence)) continue;
    const t = capitalise(
      tidy(sentence.replace(PRICE, "").replace(TAX, "")).replace(/^vs\b/i, "Compared with"),
    );
    // One word left ("Workplace.") is a fragment; two still read ("Demo Class.").
    if (words(t) >= 2) out.push(t);
  }
  const result = tidy(out.join(" "));
  return result || fallback;
}

/**
 * WhatsApp shows about two lines under a link (December 2026 strategy: under
 * about 80 characters). Keep the whole line when it fits; else the first
 * sentence; else the first sentence cut at its last clause break that fits.
 * Only a sentence with no usable break is cut at a word, with an ellipsis.
 */
export const PREVIEW_MAX = 80;
export function previewShort(text: string, max = PREVIEW_MAX): string {
  const t = text.trim();
  if (t.length <= max) return t;
  const first = t.split(/(?<!\bincl\.)(?<=[.?!।])\s+/u)[0];
  if (first.length <= max) return first;
  const breaks = [...first.matchAll(/(?:,|:|;| —| –)\s/gu)]
    .map((m) => m.index ?? 0)
    .filter((i) => i >= 35 && i <= max - 1);
  if (breaks.length) return `${first.slice(0, breaks[breaks.length - 1]).trim()}.`;
  const cut = first.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,:;\s]+$/, "")}…`;
}

/** The brand is in og:site_name; the preview title is the page's own name. */
const BRAND_PART = /^Learn With Smile$/i;

/** Title: drop the brand part, the price from each " | " part, and parts left empty. */
export function previewTitle(title: string): string {
  const parts = title.split(" | ");
  if (parts.length > 1 && parts.some((p) => BRAND_PART.test(p.trim()))) {
    title = parts.filter((p) => !BRAND_PART.test(p.trim())).join(" | ");
  }
  if (!title.includes("₹")) return title;
  return title
    .split(" | ")
    .map((part) =>
      part.includes("₹")
        ? tidy(part.replace(PRICE, "").replace(TAX, "")).replace(/[,\s]+$/, "")
        : part,
    )
    .filter((part) => words(part) > 0)
    .join(" | ");
}
