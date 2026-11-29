import { Fragment, type ReactNode } from "react";
import { FeeText } from "@/components/FeeText";
import { Link } from "@tanstack/react-router";

import type { ArticleBody as ArticleBodyBlocks, Block } from "@/content/blog/blocks";
import { headingId } from "@/content/blog/blocks";
import { WaButton } from "@/components/ui-bits";
import { CHAT_CTA, CHAT_MSG, DEMO_CTA, DEMO_MSG, TEACHER_PROMISE } from "@/lib/whatsapp";
import { CONSULTATION } from "@/lib/consultation";

/**
 * Renders an article body (see src/content/blog/blocks.ts).
 *
 * Everything here produces plain semantic elements — h2/h3, p, ul, ol, table,
 * blockquote — because `htmlToMarkdown` in src/lib/llms.ts converts the
 * rendered markup into the article's `.md` twin, and it matches on those tags.
 * Decorative wrappers are fine; replacing a heading with a styled <div> would
 * silently drop it from the AI-readable copy of the page.
 *
 * The look is a plain article: ink headings, ordinary bullets and numbers,
 * one neutral table style and quiet bordered boxes in the site's own colours.
 * No icon badges, rainbow section tones or mascot cards.
 */

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
const BOLD = /\*\*([^*]+)\*\*/g;

/** `**bold**` and `[label](/path)` — nothing else. */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;

  LINK.lastIndex = 0;
  for (let m = LINK.exec(text); m; m = LINK.exec(text)) {
    if (m.index > last) out.push(...bold(text.slice(last, m.index), () => key++));
    const [, label, href] = m;
    out.push(
      href.startsWith("/") ? (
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

/** A quiet bordered box for call-outs inside an article. */
const BOX = "rounded-lg border border-border bg-paper p-5";

export function WaStrip({ message }: { message: string }) {
  return (
    <aside className={`mt-8 ${BOX}`} data-cta-location="mid_article">
      <p className="font-display font-bold leading-snug text-ink">{CONSULTATION.headline}</p>
      <p className="mt-1 text-sm leading-relaxed text-ink/85">{CONSULTATION.punch}</p>
      <p className="mt-1 text-sm text-ink/75">
        <FeeText text={CONSULTATION.hook} />
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <WaButton message={message} variant="primary" size="sm">
          {DEMO_CTA}
        </WaButton>
        <WaButton message={message} variant="wa" size="sm">
          {CHAT_CTA}
        </WaButton>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-ink/70">{TEACHER_PROMISE}</p>
    </aside>
  );
}

/** "A: …" / "B: …" on every line → render the example as a dialogue. */
const SPEAKER = /^([A-Z]):\s(.*)$/;

const TH = "px-4 py-2.5 font-display font-semibold text-ink whitespace-nowrap";
const STACK_LABEL =
  "max-sm:before:block max-sm:before:text-xs max-sm:before:font-semibold max-sm:before:text-ink/60 max-sm:before:content-[attr(data-label)]";

function BlockView({ block }: { block: Block }) {
  switch (block.t) {
    case "h2":
      return (
        <h2
          id={headingId(block.text)}
          className="mt-12 mb-3 scroll-mt-24 font-display text-2xl font-bold leading-snug text-ink md:text-[1.75rem]"
        >
          {block.text}
        </h2>
      );

    case "h3":
      return (
        <h3
          id={headingId(block.text)}
          className="mt-8 mb-2 scroll-mt-24 font-display text-lg font-bold text-ink md:text-xl"
        >
          {block.text}
        </h3>
      );

    case "p":
      return <p className="mt-4 text-ink/90 leading-relaxed">{inline(block.text)}</p>;

    case "ul":
      return (
        <ul className="mt-4 list-disc space-y-2 pl-6 text-ink/90 leading-relaxed marker:text-brand">
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              {inline(item)}
            </li>
          ))}
        </ul>
      );

    case "ol":
      return (
        <ol className="mt-4 list-decimal space-y-2 pl-6 text-ink/90 leading-relaxed marker:font-semibold marker:text-ink/70">
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              {inline(item)}
            </li>
          ))}
        </ol>
      );

    case "table":
      // Below 640px each row stacks: the first cell is its title and every
      // other cell is labelled with its column via CSS, so wordy columns never
      // scroll sideways on a phone. The explicit roles keep the table
      // semantics that `display: block` would otherwise drop.
      return (
        <figure className="mt-6">
          <div data-swipe="" className="overflow-x-auto rounded-lg border border-border bg-white">
            <table role="table" className="w-full text-sm text-left border-collapse">
              <thead className="bg-paper max-sm:sr-only">
                <tr role="row" className="border-b border-border">
                  {block.head.map((h) => (
                    <th key={h} role="columnheader" scope="col" className={TH}>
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
                    className="border-t border-border align-top first:border-t-0 max-sm:block max-sm:py-3"
                  >
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        role="cell"
                        data-label={block.head[i] || undefined}
                        className={`px-4 py-2.5 text-ink/90 max-sm:block max-sm:py-1 ${
                          i === 0 ? "font-semibold text-ink" : STACK_LABEL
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
            <figcaption className="mt-2 text-xs text-ink/70">{inline(block.caption)}</figcaption>
          )}
        </figure>
      );

    case "quote":
      return (
        <blockquote className="mt-6 border-l-4 border-brand pl-4 text-lg leading-relaxed text-ink">
          {inline(block.text)}
        </blockquote>
      );

    case "example": {
      const chat = block.lines.length > 1 && block.lines.every((line) => SPEAKER.test(line));
      return (
        <div className={`mt-5 ${BOX} py-4`}>
          {block.label && (
            <p className="mb-2 text-sm font-display font-semibold text-ink/70">{block.label}</p>
          )}
          {block.lines.map((line) => {
            const [, who, said] = (chat && SPEAKER.exec(line)) || [];
            return (
              <p key={line} className="mt-1.5 text-[15px] leading-relaxed text-ink first:mt-0">
                {who ? (
                  <>
                    <strong className="font-semibold text-brand-deep">{who}:</strong> {inline(said)}
                  </>
                ) : (
                  inline(line)
                )}
              </p>
            );
          })}
        </div>
      );
    }

    case "cta":
      return (
        <aside className={`mt-10 ${BOX}`} data-cta-location="blog">
          <p className="leading-relaxed text-ink">{inline(block.text)}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {block.course === "/free-consultation" ? (
              <WaButton message={DEMO_MSG} variant="primary" size="sm" goal="free_consultation">
                {block.label}
              </WaButton>
            ) : (
              <Link to={block.course} className="btn btn-primary btn-sm">
                {block.label}
              </Link>
            )}
            <WaButton message={CHAT_MSG} variant="wa" size="sm">
              {CHAT_CTA}
            </WaButton>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink/70">{TEACHER_PROMISE}</p>
        </aside>
      );
  }
}

export function ArticleBody({ body, waMessage }: { body: ArticleBodyBlocks; waMessage?: string }) {
  const secondH2 = body.findIndex(
    (b, i) => i > 0 && b.t === "h2" && body.slice(0, i).some((x) => x.t === "h2"),
  );
  const insertAt = secondH2 > 0 ? secondH2 : -1;

  return (
    <div className="max-w-none">
      {body.map((block, i) => (
        <Fragment key={i}>
          {waMessage && insertAt === i ? <WaStrip message={waMessage} /> : null}
          <BlockView block={block} />
        </Fragment>
      ))}
    </div>
  );
}

export function ArticleToc({ items }: { items: { id: string; text: string }[] }) {
  if (items.length < 3) return null;
  return (
    <nav aria-label="On this page" className="mb-10 border-l-2 border-border pl-5">
      <p className="text-sm font-display font-bold text-ink">On this page</p>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm marker:text-ink/50">
        {items.map((item) => (
          <li key={item.id} className="pl-1">
            <a href={`#${item.id}`} className="text-brand-deep hover:underline">
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The snippet box under the hero on posts and guides. */
export function ShortAnswer({ text, id }: { text: string; id?: string }) {
  return (
    <div id={id} className="mb-8 border-l-4 border-brand bg-brand-soft/50 px-5 py-4">
      <p className="text-sm font-display font-bold text-brand-deep">Short answer</p>
      <p className="mt-1 text-ink leading-relaxed">{text}</p>
    </div>
  );
}
