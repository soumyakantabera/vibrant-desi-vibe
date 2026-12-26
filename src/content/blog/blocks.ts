/**
 * The article body format.
 *
 * Why blocks in TypeScript rather than Markdown files
 * ---------------------------------------------------
 * `scripts/prerender.mjs` already writes a `.md` twin of every page by running
 * the rendered HTML through `htmlToMarkdown` — that is the site's existing
 * convention and it is what keeps `/course-communication-fundamentals.md` exactly equal to
 * `/course-communication-fundamentals`. Authoring articles as separate Markdown files would create a
 * second source for the same words: the HTML page and the `.md` twin could then
 * disagree, which is precisely the drift the AI-readable layer exists to
 * prevent. One source, rendered to HTML, converted to Markdown at build time.
 *
 * It also keeps the build dependency-free (no Markdown parser) and lets an
 * article use the site's own components for tables and callouts instead of
 * generic prose styling.
 *
 * Inline formatting inside `text` is deliberately tiny: `**bold**` and
 * `[label](/path)`. Anything more elaborate belongs in a block type.
 */

export type Block =
  /** `lang` marks a block in another language than the page (bn-IN). */
  | { t: "h2"; text: string; lang?: string }
  | { t: "h3"; text: string; lang?: string }
  | { t: "p"; text: string; lang?: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "table"; lang?: string; caption?: string; head: string[]; rows: string[][] }
  | { t: "quote"; text: string }
  /** A worked example — monospaced, quoted verbatim, not prose. */
  | { t: "example"; label?: string; lines: string[] }
  /**
   * The article's course, for the end box (src/lib/article-end.ts writes its
   * two sentences from the fees file). `course` is a site-relative path.
   */
  | { t: "cta"; course: string }
  | BarsBlock
  | StatsBlock
  | TimelineBlock
  | WordOrderBlock
  | ClockBlock
  | PathBlock;

/**
 * A bar chart (December 2026). Rows render as a list of "label: display" lines,
 * so the .md twin keeps the numbers as text. `low` turns a bar into a range
 * (8–10 minutes is drawn from 8 to 10). `ours` marks the Learn With Smile row.
 * Only numbers the site already states and sources: no invented data.
 */
/** The four chart hues (site tiles), validated for colourblind separation. */
export type VizColor = "green" | "blue" | "saffron" | "violet" | "red";

export type BarsBlock = {
  t: "bars";
  title?: string;
  unit?: string;
  rows: {
    label: string;
    value: number;
    low?: number;
    display: string;
    ours?: boolean;
    note?: string;
    color?: VizColor;
  }[];
  /** Scale maximum; defaults to the largest value. */
  max?: number;
  caption?: string;
  /** Where the numbers come from and when they were checked. */
  source?: string;
  /** Mithu's one-line takeaway, shown in a speech bubble. */
  say?: string;
};

/** Two to four headline numbers. */
export type StatsBlock = {
  t: "stats";
  items: { value: string; label: string; note?: string; color?: VizColor }[];
  source?: string;
  say?: string;
};

/** A month-by-month (or week-by-week) path. */
export type TimelineBlock = {
  t: "timeline";
  items: { when: string; title: string; text: string; color?: VizColor }[];
  say?: string;
};

/** What a word is doing in the sentence; each role keeps one colour. */
export type WordRole = "who" | "action" | "rest";

/** One idea in two or three languages, with the action word marked in each. */
export type WordOrderBlock = {
  t: "wordorder";
  title: string;
  /** Legend words for the three roles, in the page's own language. */
  legend: Record<WordRole, string>;
  sets: { name: string; lang: string; words: { text: string; role: WordRole }[] }[][];
  say?: string;
};

/** A spoken answer drawn as seconds: how long each part should take. */
export type ClockBlock = {
  t: "clock";
  title: string;
  parts: { seconds: number; label: string; line: string; color?: VizColor }[];
  say?: string;
};

/** Yes/no questions that end at a course. `no` or `yes` holds the exit. */
export type PathBlock = {
  t: "path";
  title: string;
  steps: { q: string; exitOn: "yes" | "no"; exit: string }[];
  /** Where you land when no question sent you out. */
  end: string;
  say?: string;
};

export type ArticleBody = Block[];

export function headingId(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[''""]/g, "")
      // Letters and combining marks in any script, so Hindi and Bengali headings
      // get real ids too (vowel signs are \p{M}). ASCII-only headings are unchanged.
      .replace(/[^a-z0-9\p{L}\p{M}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 70)
  );
}

export function articleToc(body: ArticleBody): { id: string; text: string }[] {
  return body
    .filter((b): b is { t: "h2"; text: string } => b.t === "h2")
    .map((b) => ({ id: headingId(b.text), text: b.text }));
}

/** Words in the rendered body text, for `wordCount` in the BlogPosting. */
export function countWords(body: ArticleBody): number {
  const strings: string[] = [];
  for (const b of body) {
    switch (b.t) {
      case "h2":
      case "h3":
      case "p":
      case "quote":
        strings.push(b.text);
        break;
      case "ul":
      case "ol":
        strings.push(...b.items);
        break;
      case "table":
        if (b.caption) strings.push(b.caption);
        strings.push(...b.head, ...b.rows.flat());
        break;
      case "example":
        if (b.label) strings.push(b.label);
        strings.push(...b.lines);
        break;
      case "bars":
        if (b.title) strings.push(b.title);
        if (b.caption) strings.push(b.caption);
        if (b.source) strings.push(b.source);
        if (b.say) strings.push(b.say);
        for (const r of b.rows) strings.push(r.label, r.display, r.note ?? "");
        break;
      case "stats":
        if (b.source) strings.push(b.source);
        if (b.say) strings.push(b.say);
        for (const it of b.items) strings.push(it.value, it.label, it.note ?? "");
        break;
      case "timeline":
        if (b.say) strings.push(b.say);
        for (const it of b.items) strings.push(it.when, it.title, it.text);
        break;
      case "wordorder":
        strings.push(b.title, ...Object.values(b.legend));
        for (const row of b.sets.flat()) strings.push(row.name, ...row.words.map((w) => w.text));
        if (b.say) strings.push(b.say);
        break;
      case "clock":
        strings.push(b.title);
        for (const x of b.parts) strings.push(`${x.seconds} sec`, x.label, x.line);
        if (b.say) strings.push(b.say);
        break;
      case "path":
        strings.push(b.title, b.end);
        for (const x of b.steps) strings.push(x.q, x.exitOn, x.exit);
        if (b.say) strings.push(b.say);
        break;
      case "cta":
        break;
    }
  }
  return strings
    .join(" ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\*\*/g, "")
    .split(/\s+/)
    .filter(Boolean).length;
}
