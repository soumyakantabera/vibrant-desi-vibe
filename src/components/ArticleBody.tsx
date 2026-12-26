import { usePageFee } from "@/lib/use-page-fee";
import { BUSINESS_ENGLISH_PATH } from "@/lib/work-pages";
import { isNoindex } from "@/lib/noindex";
import { endTextFor } from "@/lib/article-end";
import { Fragment, type ReactNode } from "react";
import { BrochureCard } from "@/components/Brochure";
import { Link, useRouterState } from "@tanstack/react-router";

import type { ArticleBody as ArticleBodyBlocks, Block } from "@/content/blog/blocks";
import { headingId } from "@/content/blog/blocks";
import { WaButton } from "@/components/ui-bits";
import { Icon } from "@/components/Icon";
import {
  CHAT_CTA,
  CHAT_MSG,
  DEMO_CTA,
  DEMO_MSG,
  TEACHER_PROMISE,
  VOICE_NOTE_LINE,
} from "@/lib/whatsapp";
import { CONSULTATION, CONSULTATION_PATH } from "@/lib/consultation";
import { GDPI } from "@/lib/gdpi";
import { tone } from "@/lib/tones";
import { BarsFigure, StatTiles, TimelineFigure } from "@/components/viz/DataBlocks";
import { ClockFigure, PathFigure, WordOrderFigure } from "@/components/viz/SpeechBlocks";

/**
 * Renders an article body (see src/content/blog/blocks.ts).
 *
 * Everything here produces plain semantic elements — h2/h3, p, ul, ol, table,
 * blockquote — because `htmlToMarkdown` in src/lib/llms.ts converts the
 * rendered markup into the article's `.md` twin, and it matches on those tags.
 * Decorative wrappers are fine; replacing a heading with a styled <div> would
 * silently drop it from the AI-readable copy of the page.
 *
 * Colour comes from the theme tones (src/lib/tones.ts): each section takes one
 * tone for its heading bar, bullets, numbers, tables and boxes. No icon badges
 * on headings and no mascot cards: it should read as a normal article.
 */

/** Warm call-out box for the WhatsApp / consultation prompts. */
const CALLOUT = "rounded-2xl border-2 border-sunshine/50 bg-amber-soft p-5 md:p-6";

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
const BOLD = /\*\*([^*]+)\*\*/g;

/** `**bold**` and `[label](/path)` — nothing else. */
export function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;

  LINK.lastIndex = 0;
  for (let m = LINK.exec(text); m; m = LINK.exec(text)) {
    if (m.index > last) out.push(...bold(text.slice(last, m.index), () => key++));
    const [, label, href] = m;
    out.push(
      isNoindex(href) ? (
        <span key={`l${key++}`}>{label}</span>
      ) : href.startsWith("/") ? (
        <Link key={`l${key++}`} to={href} className="article-link">
          {label}
        </Link>
      ) : (
        <a
          key={`l${key++}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="article-link"
        >
          {label}
        </a>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(...bold(text.slice(last), () => key++));
  return out;
}

function bold(text: string, nextKey: () => number): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;

  BOLD.lastIndex = 0;
  for (let m = BOLD.exec(text); m; m = BOLD.exec(text)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(<strong key={`b${nextKey()}`}>{m[1]}</strong>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/**
 * The mid-article strip (after the second section). History: until 29 Nov 2026
 * it held two WhatsApp buttons before any fee, and mass-search readers chatted
 * without knowing the price. December 2026 (contact push on every guide and
 * post): the fee line still comes first, then the two ways to reach a teacher:
 * book the consultation (live level check, no payment) or ask on WhatsApp.
 * Fees and the level test stay one tap away as text links.
 */
export function FeeStrip({ waMessage }: { waMessage?: string }) {
  const fee = usePageFee();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const linkBusiness = fee.work && !pathname.startsWith(BUSINESS_ENGLISH_PATH);
  return (
    <aside className={`mt-8 ${CALLOUT}`} data-cta-location="mid_article">
      <p className="font-display font-extrabold leading-snug text-ink">
        Want a teacher to practise this with you?
      </p>
      <p className="mt-1 text-sm leading-relaxed text-ink/85">
        {fee.work
          ? `Live online classes, ${fee.batch}, the same teacher. ${fee.sentence} ${VOICE_NOTE_LINE}`
          : `Live online classes 2 or 3 times a week, about 6 per batch, the same teacher. ${fee.sentence} ${VOICE_NOTE_LINE}`}
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <WaButton
          message={waMessage ?? DEMO_MSG}
          variant="sun"
          className="w-full"
          goal="free_consultation"
        >
          {DEMO_CTA}
        </WaButton>
        <WaButton
          message={waMessage && !/consultation/i.test(waMessage) ? waMessage : CHAT_MSG}
          variant="outline"
          className="w-full"
          goal="mid_article_chat"
        >
          {CHAT_CTA}
        </WaButton>
      </div>
      <p className="mt-3 text-sm text-ink/80">
        {linkBusiness && (
          <>
            {fee.course?.path === GDPI.path ? (
              <Link to={GDPI.path} className="article-link">
                GDPI & Interview Preparation: all 13 classes
              </Link>
            ) : (
              <Link to={BUSINESS_ENGLISH_PATH} className="article-link">
                Business English: which course fits your work
              </Link>
            )}
            {" · "}
          </>
        )}
        <Link to="/english-class-fees-india" className="article-link">
          See courses and fees
        </Link>
        {" · "}
        <Link to="/english-speaking-level-test" className="article-link">
          Check your level in 1 minute
        </Link>
      </p>
    </aside>
  );
}

/** "**Label:** text" on every item → render the list as coloured tiles. */
const LABELLED = /^\*\*[^*]+[:.]\*\*/;
/** "A: …" / "B: …" on every line → render the example as a chat. */
const SPEAKER = /^([A-Z]):\s(.*)$/;

function BlockView({ block, section }: { block: Block; section: number }) {
  const t = tone(section);
  switch (block.t) {
    case "h2":
      return (
        <h2
          id={headingId(block.text)}
          lang={block.lang}
          className="mt-12 mb-4 scroll-mt-24 font-display text-2xl font-extrabold leading-snug text-ink md:text-[1.75rem]"
        >
          {block.text}
        </h2>
      );

    case "h3":
      return (
        <h3
          id={headingId(block.text)}
          lang={block.lang}
          className={`mt-8 mb-3 text-lg md:text-xl font-display font-bold scroll-mt-24 ${t.text}`}
        >
          {block.text}
        </h3>
      );

    case "p":
      return (
        <p lang={block.lang} className="mt-4 text-ink/90 leading-relaxed">
          {inline(block.text)}
        </p>
      );

    case "ul":
      if (block.items.length > 1 && block.items.every((item) => LABELLED.test(item))) {
        return (
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {block.items.map((item, i) => {
              const it = tone(section + i);
              return (
                <li
                  key={item}
                  className={`rounded-2xl border p-4 leading-relaxed text-ink/90 ${it.soft} ${it.border}`}
                >
                  {inline(item)}
                </li>
              );
            })}
          </ul>
        );
      }
      return (
        <ul className="mt-4 space-y-2">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-ink/90 leading-relaxed">
              <span
                aria-hidden="true"
                className={`mt-2.5 h-2 w-2 shrink-0 rounded-full ${t.solid}`}
              />
              <span>{inline(item)}</span>
            </li>
          ))}
        </ul>
      );

    case "ol":
      // Numbers come from a CSS counter, so no digits are added to the DOM (the
      // .md twin already numbers an <ol>).
      return (
        <ol className="mt-5 space-y-3 [counter-reset:step]">
          {block.items.map((item) => (
            <li
              key={item}
              className={`relative pl-11 text-ink/90 leading-relaxed [counter-increment:step] before:absolute before:left-0 before:top-0 before:grid before:h-8 before:w-8 before:place-items-center before:rounded-full before:font-display before:text-sm before:font-bold before:text-white before:content-[counter(step)] ${t.dot}`}
            >
              {inline(item)}
            </li>
          ))}
        </ol>
      );

    case "table":
      // Below 640px each row stacks into a card: the first cell is its title and
      // every other cell is labelled with its column via CSS, so three wordy
      // columns never scroll sideways on a phone. The explicit roles keep the
      // table semantics that `display: block` would otherwise drop.
      return (
        <figure
          lang={block.lang}
          className="mt-6"
          aria-label={block.caption ? undefined : `Table: ${block.head.filter(Boolean).join(", ")}`}
        >
          <div
            data-swipe=""
            tabIndex={0}
            role="region"
            aria-label="Table (scrolls sideways)"
            className={`overflow-x-auto rounded-2xl border bg-white shadow-md ${t.border}`}
          >
            <table role="table" className="w-full text-sm text-left border-collapse">
              <thead className="max-sm:sr-only">
                <tr role="row" className={t.solid}>
                  {block.head.map((h) => (
                    <th
                      key={h}
                      role="columnheader"
                      scope="col"
                      className="px-4 py-3 font-display font-bold whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="max-sm:block">
                {block.rows.map((row) => (
                  <tr
                    key={row.join("|")}
                    role="row"
                    className={`border-t border-border align-top even:bg-paper max-sm:block max-sm:py-3 max-sm:first:border-t-0`}
                  >
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        role="cell"
                        data-label={block.head[i] || undefined}
                        className={`px-4 py-3 text-ink/90 max-sm:block max-sm:py-1 ${
                          i === 0
                            ? `font-semibold text-ink max-sm:font-display max-sm:font-bold ${t.text}`
                            : "max-sm:before:block max-sm:before:text-[12px] max-sm:before:font-display max-sm:before:font-bold max-sm:before:uppercase max-sm:before:tracking-wider max-sm:before:text-ink/60 max-sm:before:content-[attr(data-label)]"
                        }`}
                      >
                        {inline(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && (
            <figcaption className="mt-2 text-xs text-ink/75">{inline(block.caption)}</figcaption>
          )}
        </figure>
      );

    case "quote":
      return (
        <blockquote
          className={`mt-6 rounded-2xl border px-5 py-4 text-ink font-display font-semibold leading-relaxed ${t.border} ${t.soft}`}
        >
          {inline(block.text)}
        </blockquote>
      );

    case "example": {
      const chat = block.lines.length > 1 && block.lines.every((line) => SPEAKER.test(line));
      if (chat) {
        const first = SPEAKER.exec(block.lines[0])?.[1];
        return (
          <div className="mt-5 space-y-2 rounded-2xl border border-border bg-paper p-4 md:p-5">
            {block.label && (
              <div className="mb-1 text-xs uppercase tracking-wider font-display font-bold text-ink/70">
                {block.label}
              </div>
            )}
            {block.lines.map((line) => {
              const [, who, said] = SPEAKER.exec(line) ?? [];
              const left = who === first;
              return (
                <p key={line} className={`flex gap-2 ${left ? "" : "flex-row-reverse"}`}>
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-display text-xs font-bold ${
                      left ? "bg-tile-blue text-white" : "bg-tile-green text-white"
                    }`}
                  >
                    {who}
                    <span className="sr-only">:</span>
                  </span>{" "}
                  <span
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[15px] leading-relaxed text-ink shadow-md ${
                      left ? "rounded-tl-sm bg-white" : "rounded-tr-sm bg-brand-soft"
                    }`}
                  >
                    {inline(said)}
                  </span>
                </p>
              );
            })}
          </div>
        );
      }
      return (
        <div className={`mt-5 rounded-2xl border px-5 py-4 ${t.border} ${t.soft}`}>
          {block.label && (
            <div
              className={`mb-2 text-xs uppercase tracking-wider font-display font-bold ${t.text}`}
            >
              {block.label}
            </div>
          )}
          {block.lines.map((line) => (
            <p key={line} className="text-ink leading-relaxed text-[15px] mt-1 first:mt-0">
              {inline(line)}
            </p>
          ))}
        </div>
      );
    }

    case "bars":
      return <BarsFigure block={block} t={t} />;

    case "stats":
      return <StatTiles block={block} t={t} />;

    case "timeline":
      return <TimelineFigure block={block} t={t} />;

    case "wordorder":
      return <WordOrderFigure block={block} />;

    case "clock":
      return <ClockFigure block={block} />;

    case "path":
      return <PathFigure block={block} />;

    case "cta":
      // Rendered once at the end of the page by <ArticleEndBox> (December
      // 2026: every article ends with one box).
      return null;
  }
}

/** The article's own call to action, shown in the end box after the course-fit check. */
export function articleEnd(body: ArticleBodyBlocks): { text: string } {
  const cta = [...body].reverse().find((b) => b.t === "cta");
  return { text: endTextFor(cta && cta.t === "cta" ? cta.course : undefined) };
}

export function ArticleBody({
  body,
  waMessage,
  brochure = false,
}: {
  body: ArticleBodyBlocks;
  waMessage?: string;
  /** Put the brochure card in the middle of the article. */
  brochure?: boolean;
}) {
  const secondH2 = body.findIndex(
    (b, i) => i > 0 && b.t === "h2" && body.slice(0, i).some((x) => x.t === "h2"),
  );
  const insertAt = secondH2 > 0 ? secondH2 : -1;

  // The brochure goes before the middle heading, and never right after the
  // fee strip. An article with too few headings gets it at the end.
  const heads = body.flatMap((b, i) => (b.t === "h2" ? [i] : []));
  const brochureAt = heads[Math.max(2, Math.ceil(heads.length / 2))] ?? -1;

  // Each block takes the tone of the section (h2) it sits in, so a heading's
  // badge, its tables and its lists share one colour.
  let section = -1;
  const sections = body.map((b) => (b.t === "h2" ? ++section : Math.max(section, 0)));

  return (
    <div className="max-w-none">
      {body.map((block, i) => (
        <Fragment key={i}>
          {waMessage && insertAt === i ? <FeeStrip waMessage={waMessage} /> : null}
          {brochure && brochureAt === i ? <BrochureCard /> : null}
          <BlockView block={block} section={sections[i]} />
        </Fragment>
      ))}
      {brochure && brochureAt < 0 ? <BrochureCard /> : null}
    </div>
  );
}

export function ArticleToc({ items }: { items: { id: string; text: string }[] }) {
  if (items.length < 3) return null;
  return (
    <nav aria-label="On this page" className="mb-10 rounded-2xl border border-border bg-paper p-5">
      <p className="text-xs uppercase tracking-[0.14em] font-display font-bold text-ink/60">
        On this page
      </p>
      <ol className="mt-3 space-y-1">
        {items.map((item, i) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="group inline-flex items-center gap-2.5 py-1.5 text-sm text-ink font-display font-semibold hover:text-brand-deep"
            >
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-sm text-xs ${tone(i).solid}`}
              >
                {i + 1}
              </span>
              <span className="group-hover:underline">{item.text}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The snippet box under the hero on posts and guides. */
export function ShortAnswer({
  text,
  id,
  course,
}: {
  text: string;
  id?: string;
  /** Posts: the course that solves this, linked beside the answer. */
  course?: { name: string; path: string; fee: string };
}) {
  return (
    <div id={id} className="mb-8 rounded-2xl border border-brand/25 bg-brand-soft p-5">
      <p className="text-xs uppercase tracking-[0.14em] font-display font-bold text-brand-deep">
        Short answer
      </p>
      <p className="mt-1.5 text-ink leading-relaxed font-medium">{text}</p>
      {course && (
        <div
          className="mt-4 flex flex-col gap-3 border-t border-brand/25 pt-4 sm:flex-row sm:items-center sm:justify-between"
          data-cta-location="short_answer"
        >
          <p className="text-sm text-ink/85">
            Practise this with a teacher:{" "}
            <Link to={course.path} className="article-link">
              {course.name}, {course.fee}
            </Link>
          </p>
          <Link
            to={CONSULTATION_PATH}
            hash="level-test"
            className="btn btn-sun shrink-0"
            data-cta-goal="consultation"
          >
            {DEMO_CTA}
          </Link>
        </div>
      )}
    </div>
  );
}
