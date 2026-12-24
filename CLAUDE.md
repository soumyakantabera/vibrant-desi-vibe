# Rules for this site

## Alt text (mandatory)

Search engines and AI assistants read pictures as text, so every picture needs words.

- **Photos:** `alt` says who or what is shown and where, in one plain phrase of
  at most 160 characters. Never empty, never "image" or a file name, no keyword lists.
- **Drawings, charts and snapshots:** put `role="img"` and an `aria-label` on the
  `<svg>`, or an `aria-label` or `<figcaption>` on the `<figure>`. The label states what
  the visual shows, with its numbers.
- **Numbers and facts** in a visual are also real text in the HTML, never only drawn.
- **Icons** beside their own text are `aria-hidden="true"`. `Icon` does this already.
- Describe only what is there. No invented facts, names or claims in alt text.

`python3 -I scripts/check-alt-text.py dist` checks this after `bun run build:pages`,
and the pull request check fails without it. The Markdown copies of the pages for AI
assistants carry the same labels as `Picture:` lines (`htmlToMarkdown` in `src/lib/llms.ts`).

## Monthly exam

Every course page shows `MonthlyExam`: the teacher takes an exam at the end of each
month. Its format, length and marks are not decided, so do not state them.
