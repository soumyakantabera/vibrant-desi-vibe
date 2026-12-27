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

## Class schedule

Every monthly course has 3 live classes a week of 70 minutes. State the **fee by the month**
and the **total sessions of the course**: Basic, Fundamentals and Interactive are 36 sessions in
3 months (42 live hours), Intermediate is 48 in 4 months (56 hours). Never "12 a month". Basic and
Intermediate classes are 20 minutes of grammar, then 50 of speaking. GDPI keeps its own plan: 13
classes in 4 weeks. The numbers live in `src/lib/fees.ts` (`sessions`, `stayShort`, `liveHours`).
Under the page head, `src/components/TotalSessions.tsx` shows the total in very large type:
`CourseSessions` on a course page, `AllSessions` on pages about several courses.
Every hero snapshot has the same two coloured tiles, `SnapTotals`: a very large number for total
sessions and one for minutes per class, no icons. `TiltStage` adds both to the alt text.

## Monthly exam

Every course page shows `MonthlyExam`: the teacher takes an exam at the end of each
month. It is 1 hour, in four parts: written, interactive, speaking and listening. The
words live in `src/lib/monthly-exam.ts`. Marks, a pass mark and the minutes per part are
not decided, so do not state them. GDPI is one month long and has its week 4 full mock
round instead.

## City pages

`src/content/cities/` holds one record per city, drawn by `CityGuide`. Classes are live online, so
never imply a centre in the city. Each page is about one local speaking problem, with sentences
from that city's own work; a line that would fit another city does not belong there. In South
India only Interactive Speaking and Intermediate are offered (`courses: "english"` and
`ENGLISH_ONLY_CITY_PATHS`). `python3 -I scripts/check-city-pages.py dist` fails when two pages
share over 25% of their own wording.

## Shared style rules

One look on every page. The values live in `src/styles.css` under "Shared style rules";
use the names below, and do not add a new value beside them.

| What | Use |
| --- | --- |
| Corners | Plain, slightly rounded. `rounded-xl` for tiles, labels, tables, inputs, tabs and buttons (8px); `rounded-2xl` for cards and panels (12px); `rounded-sm` only for icon squares and dots under 28px; `rounded-full` only for round things: photos of people, dots, progress bars, step numbers and icon-only buttons. No pills |
| Shadows | `shadow-md` for a card on the page, `shadow-xl` for something floating over it |
| Section backgrounds | `bg-white`, `bg-paper` (pale grey), `bg-brand-soft` (soft green), `bg-brand-deep` (dark green). Two sections in a row never share one |
| Section spacing | `section`, or `section-tight` for a short one |
| Section headings | `section-title`, one per section, left-aligned like the text under it |
| Buttons | `btn` with a colour (`btn-sun` consultation, `btn-wa` WhatsApp, `btn-brochure` brochure, `btn-outline`). 48px high, or 56px with `btn-lg` for the main action. No other shape or shadow |
| FAQs | `FaqSection`, or `FaqItem` for one question |
| Text | `text-xs` 14px, `text-sm` 16px, `text-base` 18px, `text-lg` 20px. Nothing a visitor reads is under 12px |
| Colour | theme names only (`bg-tile-saffron`, `text-ink`), no hex codes in components |

- Flat, solid fills. No gradients on tiles, cards or section backgrounds, and no yellow,
  cream or beige section backgrounds.
- Page heads: one short paragraph, then one card: `HeroPoints` (two to four benefits, each an icon,
  two to four bold words and one line of at most 45 characters) joined to `HeroStats` (four facts).
  Each `HeroStats` tile is a fact people search for, in their words. Lead with what sets us apart:
  about 6 people who answer back, the same teacher, speaking in every class. Then fee, course length,
  interviews, office English. Never "from zero": we do not sell that. At most 14 characters in bold and a line of at
  most 40. Never a count of our own courses, guides or articles. Shared tiles: `src/lib/hero-facts.ts`.
  On phones the four facts are separate tiles, 8px apart, above the buttons. Every block in the
  column (tiles, buttons, level test, WhatsApp and rating) is full width, so the edges line up.
  The gaps are set once in `src/styles.css` under "Page heads"; do not add margins on a page.
  Then the buttons. The column is `hero-copy`. No loose lines or big text tiles.
- Coloured tiles are solid (100%) with plain rounded corners.
- Phones: a hero snapshot is at most 480px tall and a photo inside the page at most 224px
  (`h-52 md:h-[360px]`). Check at 360px and 390px wide.
- Phone page heads: `ConsultCta levelTest` shows Book a consultation, then `LevelStarter`
  (question 1 of the level test, the four steps, WhatsApp and rating). The phone bar opens the
  level test. Do not add loose links or lines beside them.
- Drawings (the tilted snapshots, the phone in the Bolo pages) keep their own shapes.

`python3 -I scripts/check-style.py` checks colours, corners, shadows, text sizes, gradients and
section backgrounds, and the pull request check fails on a new one-off. It needs no build. It does
not check section order, button shapes or phone sizes, so look at those yourself.

Older parts still break some of these. They are listed in `scripts/style-allow.txt`; bring a part
in line when you touch it, then run the script with `--update` to shorten the list. Never use
`--update` to let a new one-off in.
