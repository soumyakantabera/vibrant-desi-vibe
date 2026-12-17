# Implementation plan: 17 December 2026 audit

Source: the audit and lead plan of 17 Dec 2026. Each step is one commit. After every step run `scripts/wording-check.sh`, the internal-link check and the build.

## Decisions needed first
- **A1 or A2 minimum for Fundamentals?** Commit "Fundamentals takes A1 with a basics brush-up" lowered it. Plan assumes A2 stays the real floor and 0–2 gets a "not yet" (step 2). Say if you want A1 kept.
- **City pages:** rewrite all 5, or keep 2–3 and redirect the rest? Plan assumes keep Pune, Mumbai, Delhi NCR and noindex the other two until rewritten.
- **Analytics:** which cookieless counter (Cloudflare Web Analytics fits the Cloudflare setup)?
- **Things only you can supply:** Kolkata photo, map embed and real hours; videos; real batch dates; which teacher (Sneha C. or Aryakanya H.) is correct.

## Phase 1: stop the wrong leads (this week)

1. **One beginner answer everywhere.** Files: `src/routes/index.tsx` (FAQ), `src/lib/seo.ts` (~line 1958 Fundamentals title), `src/routes/course-communication-fundamentals*`, `src/routes/spoken-english-for-beginners-india.tsx`, `llms` text in `src/lib/llms.ts`.
   - Answer: "Not complete beginners. Fundamentals is for adults who understand English but can't speak it yet."
   - New title: "Communication Fundamentals: Speak the English You Already Know".
   - Beginners page: noindex (`src/lib/noindex.ts`), drop from sitemap, keep a short page or 301 to Fundamentals (`src/lib/redirects.ts`).
2. **Level check filters.** `src/lib/level-test.ts` `roomFor` returns `null` or a `not-yet` room for score 0–2. `src/components/LevelTest.tsx` `Result`:
   - Score 0–2: "not yet" message, starter guide link, voice-note option, no booking button.
   - `fixed === false`: hide booking button, show "come back when you can attend fixed classes".
   - Update `LEVEL_KEY_ROWS`, the consultation page copy, and any test of `roomFor`.
3. **Fallback page.** Root `index.html` title and description: copy the new homepage ones. Add `index.html` to `files=(...)` in `scripts/wording-check.sh`.
4. **Pune page.** `src/routes/spoken-english-classes-pune.tsx` and `src/lib/cities.ts`: delete the "Start from zero" section and its "On this page" entry.

## Phase 2: buttons, wording, trust (next week)

5. **"Not daily".** About 36 occurrences in 21 files under `src/`. Keep once per page (the FAQ). Elsewhere use "2 or 3 live classes a week". Add a `scripts/wording-check.sh` limit so it can't creep back.
6. **Hero buttons.** `src/components/CoursePage.tsx` and `src/routes/index.tsx`: one main button (Book, which goes through the level check) plus the small WhatsApp link. Remove "Check your level" button and "Send Me the Syllabus".
7. **Price out of the hook.** Remove the hero fee card ("Course fee starts at…") on home and course heroes; keep the facts row. Take "From ₹1,499" out of the "Best…" page title. Fees page unchanged.
9. **Kolkata.** Photo, map, visit section; real hours in the structured data (or none); remove "Study-abroad exams".
10. **Measurement.** Cookieless counter, fire events from the existing `data-cta-goal` attributes (`src/lib/analytics.ts`), update the privacy page. Connect Search Console and Bing Webmaster Tools (you do this in their dashboards).
13. **Small fixes.** Refresh sitemap `lastmod` for the 30 stale pages, reword "Many times you speak in every class", rename "Golden course", fix the Sneha C. / Aryakanya H. mismatch.

## Phase 3 (weeks 3–4)
11. **Videos:** 4 slots (home, Fundamentals, GDPI, Kolkata) built into the pages with a placeholder so a video drops in without code changes. The recording is yours.
- **Question 1 of the check in the hero** of home and course pages.
- **Real batch dates** line, driven by one config value.
- **GDPI refresh** and the "After your CAT result" guide, published before results land (late Dec / early Jan). Move this to Phase 1 if you want it first.
- Update `LEADS-30-A-DAY-PLAN.md`: count consultations attended and enrolments, not chats.

## Phase 4 (January onward)
8. **City pages:** rewrite with local material or cut, and remove neighbourhood lists.
12. **Merge** IT professionals and software engineers, with a 301.
- **Guides:** max 2 a month, college guides first, each with an overlap check under 40%, one course link, no price in the title. Real teacher material required before each.

## Verification
Wording check passes, build and prerender succeed, link check clean, a spot check of the level check at scores 0, 2, 3, 8 and with "can't attend fixed classes", and a page-overlap script for any new or rewritten page.
