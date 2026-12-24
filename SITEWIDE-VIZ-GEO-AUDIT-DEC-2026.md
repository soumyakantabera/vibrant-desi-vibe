# Learn With Smile: sitewide visuals, GEO data and contact audit (21 December 2026)

> **Update, 24 December 2026.** The figures and structured data described here are still live. Three things to add.
>
> - **The contact strip (`FeeStrip`) shows "From ₹1,199" on every article,** including posts for managers and professionals. On about 17 of 25 work pages that is the first fee a reader sees. Fixed later on 24 December: those pages now name their own course (`src/lib/work-pages.ts`).
> - **The price-per-hour chart leaves out the nearest rivals.** Read on their own pages on 24 December: Enable Academy about ₹250 an hour (1 to 3 learners), IIFLS about ₹270 (group), Spoken Mentor ₹262–300 and Speaking Fever ₹286–343 (one-to-one). Ours: Interactive ₹133, Intermediate ₹167.
> - **Cambly also sells Small Groups** (a tutor with one or two other learners). Our table leaves it out. Its price could not be confirmed, so say that rather than quote one.
>
> Current plan: [competitor and search note, 24 December 2026](research_notes/seo-geo-competitor-update-24-dec-2026.md).

Builds on [`SEO-AI-AUDIT-OCT-2026.md`](./SEO-AI-AUDIT-OCT-2026.md) and the December programme deck (course lengths 3 / 3 / 4 months, extendable).

## How it was done

- Built the site (`bun run build:pages`) and ran `scripts/seo-audit.py dist`, `scripts/smoke-content.py`, `scripts/check-internal-links.py` and `scripts/wording-check.sh` before and after the changes.
- Parsed every prerendered page for WhatsApp and consultation links and where the first one sits in `<main>` (share of page length).
- Counted article blocks in `src/content` (21 blog posts, 17 guide bodies) and read the structured data emitted for courses and `llms.json`.
- Screenshotted every new figure at 1280 px and 390 px.

No Search Console or analytics data was available, so there are no ranking or traffic numbers here.

## Findings

| # | Finding | Severity |
|---|---|---|
| 1 | **No charts in article bodies.** Posts and guides could only hold text and tables: 95 tables across 38 content files, and no bar, stat or timeline block. Numbers the site already publishes (speaking minutes per class, price per live hour, course lengths, full-course fees) were buried in prose. | High (engagement, citeability) |
| 2 | **Course schema had no course length.** `timeRequired` was parsed from "3 classes a week · 60 min each", which has no months, so the three monthly courses published no length at all. | High (GEO) |
| 3 | **`llms.json` misstated Communication Fundamentals:** `classes_per_week_max: 2` and `class_minutes: 90` for every monthly course. Fundamentals is 3 × 60 minutes. | High (GEO accuracy) |
| 4 | **No full-course fee anywhere** (₹4,497 / ₹4,797 / ₹7,996 / ₹4,999), though the deck prints it and "total cost of a spoken English course" is a common question. | Medium |
| 5 | **Blog posts pushed to contact late.** Guides, city and course pages place a WhatsApp or consultation link in the first 2–10% of the page (about 7 per page). In all 21 blog posts the first one sat at 56–83%, mostly the end box: the mid-article strip linked only to fees and the level test. | High (leads) |
| 6 | Interactive hesitation guide (`src/content/pages/interactive-freeze.ts`) captions its block table "A typical **60-minute** Interactive class", but Interactive Speaking classes are **90 minutes**. | Medium, **not changed**: needs the real minute split from the teacher |
| 7 | Technical SEO is clean: 74 indexable pages, valid JSON-LD everywhere, 0 errors and 0 warnings from `seo-audit.py`. | Info |

## What changed

**New article blocks** (`src/content/blog/blocks.ts`, rendered by `src/components/viz/DataBlocks.tsx`):

- `bars`: a horizontal bar chart. Ranges (8–10 minutes) are solid to the low end and lighter to the high end. Learn With Smile rows take the section colour and everything else is neutral, and every bar is named and valued in text.
- `stats`: two to four headline numbers.
- `timeline`: a month-by-month or week-by-week path.

Every block is list markup with the drawn parts `aria-hidden`. The `.md` mirrors and `llms-full.txt` therefore get the same figures as plain bullet lines ("Learn With Smile batch, about 6 learners: 8–10 min"), each with a **Source** line an assistant can cite. Bars animate in with the existing `VizIn` scroll trigger, and the prerendered HTML always shows the final bars.

**Figures added.** Every number was already stated on the site:

| Page | Figure |
|---|---|
| `/english-class-fees-india` | Full-course fee for each course, built from `LINEUP` (fees × months) |
| `/how-long-to-learn-spoken-english` | Course-length tiles (3 / 3 / 4 months, 4 weeks, with full fees); the 3-month Fundamentals map as a timeline |
| `/blog/speaking-minutes-in-a-60-minute-class` | Your speaking minutes per class by batch size; hours spoken over 4 months |
| `/blog/how-to-choose-spoken-english-class-india` | Price per live class hour: us ₹115–₹155, British Council ₹400–₹690, Cambly about ₹1,300 (public prices, dated) |
| `/english-institute-comparison-india` | Speaking-minutes table replaced by a bar chart (learners kept as notes) |
| `/interactive-english-class-hesitation` | Interactive Speaking 3-month path as a timeline |

**GEO data:**

- `fees.ts` `LINEUP` gains `months`, `classMinutes`, `fullCourseInr()` and `fullCourseText()`.
- Course JSON-LD: `timeRequired` is now `P3M` / `P4M`, and the `CourseInstance` has `courseWorkload` (GDPI keeps `PT17H30M`). No `courseSchedule.repeatCount` was added, because that would mean inventing a total session count.
- `llms.json` course records: correct `classes_per_week` and `class_minutes`, plus `course_length_months`, `course_length`, `extendable` and `full_course_fee_inr`.

**Contact push** (`FeeStrip` in `src/components/ArticleBody.tsx`, after the second section of every post and guide that uses the shared article body). The fee line still comes first, then **Book a consultation** and **Ask on WhatsApp**, with fees and the level test as text links. Reverses part of the 29 Nov 2026 decision (WhatsApp buttons were removed from this strip because readers chatted before seeing a fee). Keeping the fee first is the guard; watch `mid_article_chat` and `free_consultation` from `data-cta-location="mid_article"` for lead quality over the next two weeks.

## Backlog (not done here)

1. Finding 6 now says 90 minutes, but the block timings were scaled up from the old 60-minute split. Replace them with the teacher's real timings.
2. More candidates for `bars` / `stats` from existing tables: `english-fluency-course-which-level` (course lengths), `ielts-coaching-fees-india` (fee bands), `online-vs-offline` (batch sizes), city pages (`cities.ts` speaking-minutes paragraph).
3. Add a `bars` figure for "price per speaking minute" only once a dated per-minute source is written up. Do not derive it on the page.
4. Measured on this build: the first contact link on blog posts now sits at 14–38% of the page (was 56–83%). Re-check on the live site after deploy.

## Final audit (21 Dec 2026)

**Figure design.** Option B colours plus the mascots. Learn With Smile rows are coloured; every competitor row (Cambly, EngVarta, British Council, group classes, city classrooms) is neutral gray, so the reader's eye goes to our row. Charts that show only our courses keep each course's own colour (`COURSE_COLOR` in `src/lib/fees.ts`: Fundamentals green, Interactive saffron, Intermediate violet, GDPI blue). Bolo stands on our bar; Mithu says each figure's takeaway in a speech bubble (the block's `say` field, which also reaches the `.md` mirrors and `llms-full.txt`).

**Fixed in this pass:**

| Issue | Fix |
|---|---|
| Home and fees pages: "Hours you actually speak, over 6 months" showed the same 7–8 hours the blog gives for 4 months, and implied a 6-month course | Now "over 4 months" (M1–M4), matching the blog and the 3–4 month courses |
| `/interactive-english-class-hesitation`: table captioned "A typical 60-minute Interactive class", but Interactive classes are 90 minutes | Heading and caption say 90 minutes, and the block minutes are scaled to fit (estimate: confirm with the teacher) |
| Bolo covered the value text when our bar ran full width (mobile) | Value moves left to make room for Bolo |
| Bolo covered the row label on mobile | Bolo now stands on the right end of our own track |
| Fees chart: Mithu's line repeated the caption | New line: "Compare the whole course, not just the monthly number." |
| `CourseStory.tsx` Prettier error from the deck-content commit | Reformatted; eslint back to the main-branch baseline (0 errors, 37 existing warnings) |

**Checks on the final build:**

- SEO audit: 74 pages, 0 errors, 0 warnings.
- Content smoke tests: 117/117.
- Internal links: 120 pages, 0 broken.
- Wording check: 0.
- `tsc` clean.
- No horizontal overflow at 1280 or 390 px on the six pages with figures.
- `llms.json` course records: Fundamentals 3 months, ₹4,497; Intermediate 4 months, ₹7,996; Interactive 3 months, ₹4,797.
- No 4–6, 8–12 or 3–6 month course lengths left. The remaining "six months" mentions are general prose, such as Toastmasters dues and BPO career plans, not course lengths.
- ₹399 admission fee not added, as agreed.
