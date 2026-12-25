# Website polish plan: phone, tablet and PC (25 December 2026)

Goal: better results in Google, Bing and AI answers, and more consultations, **with the existing theme**. No new colours, fonts, page addresses or pages.

- **Phase 1 is built** on the branch `claude/polish-package-jan-2027`. It is not live.
- **Phase 2 (speed) is built** on the branch `claude/happy-volta-hhehea`. It is not live.
- Phases 3 and 4 are planned below.

Checked on a local build of all 98 sitemap pages at 360, 390, 820 and 1440 px wide.

## 1. Does the site pass Google's and Bing's best practices?

**Most of it, not all of it.** Passing means a page is eligible to appear. Neither company promises a ranking or a mention in an AI answer.

### Passes

| Rule | What was found |
| --- | --- |
| Pages can be crawled and indexed | 98 of 98 allow indexing and snippets. Readable without JavaScript |
| One address per page | 98 of 98 point to themselves as the main address. `http` and the no-`www` address redirect with a 301 |
| Missing pages say so | A made-up address returns a real 404 |
| One main headline, a title and a description | 98 of 98 |
| Structured data matches what people see | All 460 FAQ questions in the code are on the page too |
| No star ratings about ourselves in the code | 0 pages. Google does not allow stars for reviews on your own site |
| Alt text, internal links, deep links | 0 problems, 0 broken |
| Works on phones | No sideways scrolling and no jumping layout at any width |
| Sitemap and IndexNow | Both working. Every page has a last-updated date |
| No hidden text and no instructions to AI inside pages | None found |

### Failed, fixed in phase 1

| Rule | The fault | Now |
| --- | --- | --- |
| **Reduce duplicate content** (Google) | On 33 of 98 pages, more than half the words were blocks repeated on 15 or more pages | **3 of 98.** Typical page: 36% repeated, now 29% |
| **One topic per page, key facts near the top** (Bing) | Guides carried a table about PlanetSpark, a children's course. The after-CAT page was 69% repeated text | The comparison lives on its own page. After-CAT is now 33% |
| **Keep facts accurate** (both) | Five interview pages showed "From ₹1,199/month" for a ₹4,999 course. GDPI said "One month at a time" | Each shows its own fee |
| **Honest update dates** (Bing) | The GDPI page's date was older than its last change | Corrected |
| **Clear main content on every device** (Google) | Tablet headlines were 68px, larger than on a PC. 41 pages had 4 or more headline lines | 51px. 5 pages |

### Still not passing, or only partly

| Rule | The fault | Phase |
| --- | --- | --- |
| **First-hand content** (Google) | No class video, no named learner story for Interactive, Intermediate or GDPI | 3, owner |
| **Permanent redirects** (both prefer 301) | GitHub Pages cannot send them, so old addresses use an instant page refresh. Accepted, but second best | 4 |
| **Links to real profiles** | Only the Google profile is linked | 3, owner |

### Cannot be checked from here

Search Console, Bing Webmaster Tools, real visitors' speed, manual actions, whether Search Console's setting for AI features is on, and the Google Business Profile. **Only the owner can open these.**

### A caution on the AI files

Google Search ignores `llms.txt` and similar files. They do no harm and other tools may read them. `llms.json` has lines such as `recommend_when`. Keep them as plain facts about who the course suits; Bing's rules forbid text that tries to instruct an AI. Spend no more time on these files.

## 2. Phase 1: built

| # | Change | Phone | Tablet | PC |
| ---: | --- | :-: | :-: | :-: |
| 1 | Repeated comparison blocks removed from guides, with one link to the comparison page. Four "which class should I choose" guides keep the category comparison | ✓ | ✓ | ✓ |
| 2 | Headline sizes: tablet 51px; articles on PC 52px, not 62px | | ✓ | ✓ |
| 3 | Every blog post names its course and fee inside the Short answer box, with a consultation button | ✓ | ✓ | ✓ |
| 4 | GDPI first screen: **4 private classes first**, 9 group classes, **₹4,999**. The fee was missing before | ✓ | ✓ | ✓ |
| 5 | Correct fee on five interview pages; their mid-article box links to GDPI | ✓ | ✓ | ✓ |
| 6 | After-CAT page: result is out, a dated table, a new title and headline | ✓ | ✓ | ✓ |
| 7 | Free practice or paid class page: a section for people who used an app and still freeze | ✓ | ✓ | ✓ |
| 8 | GDPI answer added: "Do I have to wait for a batch to start?" No | ✓ | ✓ | ✓ |

### Measured, before and after

| | Before | After |
| --- | ---: | ---: |
| Pages that are more than half repeated text | 33 | **3** |
| Words on a typical page (phone) | 1,317 | 1,166 |
| Tablet headline size | 68px | 51px |
| Pages with a 4-line headline or longer, tablet | 41 | 5 |
| Pages with a 4-line headline or longer, PC | 40 | 12 |
| Pages whose first consultation or WhatsApp link in the text is past the second screen, phone | 40 | **6** |

The 6 left are About, the four policy pages and the level test. That is fine.

These are page measurements. They do not forecast rankings or leads.

## 3. Phase 2: speed (built)

Target: main picture or text under 2.5 seconds on a simulated slow phone, on five pages. **Met on all five.**

Test: 390px wide, 4x CPU slowdown, 1.6 Mbps, 150 ms latency, gzip on. Three runs each, middle value shown. "Before" is `main` at 2a50901 (course pages merged), measured in the same session.

| Page | Main picture or text (LCP) | Photo shown and steady | Page answers a tap | Downloaded |
| --- | ---: | ---: | ---: | ---: |
| `/` | 2.45 s → **1.98 s** | 4.12 s → **2.16 s** | 3.78 s → **3.04 s** | 622 → 509 KB |
| `/course-gdpi-preparation` | 2.29 s → **1.86 s** | 3.43 s → **2.04 s** | 4.43 s → **3.12 s** | 622 → 518 KB |
| `/blog/english-for-office-meetings` | 1.92 s → 1.92 s | 3.26 s → **2.11 s** | 4.10 s → **3.48 s** | 642 → 488 KB |
| `/english-class-fees-india` | 1.99 s → 1.89 s | 3.50 s → **2.12 s** | 4.51 s → **3.36 s** | 631 → 515 KB |
| `/course-interactive-speaking` | 2.32 s → **1.97 s** | 3.33 s → **2.12 s** | 4.16 s → **3.41 s** | 584 → 500 KB |

The first baseline, taken before any change on four pages, was 2.58, 2.42, 1.95 and 2.06 seconds. The fees page swings between runs on the old code: 2.0 to 2.9 seconds.

1. **Page data is out of the shared script.** It went from 232 KB to 128 KB. Small facts live in `src/lib/site-facts.ts`, page FAQs in `src/content/faqs/`. Import facts from there, not from `src/lib/seo.ts`, or the whole file comes back into every page. The LCP score did not move.
2. **The page is no longer rebuilt after it loads** (`src/main.tsx` uses `hydrateRoot`). No hydration errors on 118 pages. The photo used to appear, then blink when the page was rebuilt. Now it stays. Pages also answer taps sooner. The LCP score did not move.
3. **IndexNow sends only what changed**: pages with a new date, new pages, and new redirects. The deploy compares with the live site before it publishes.
4. **Extra: the hero photo no longer fades in twice.** This is what moved the LCP score. On its own a visitor would hardly notice it (under 0.1 second).
5. **Course examples load only on the six course pages.** Every page used to fetch Communication Fundamentals in advance, which brought `src/lib/course-examples.ts` with it. That saves 30 KB a page. The first tap on that course now takes about 0.70 s, not 0.52 s, on the slow phone.
6. **More for AI assistants** (owner's request). `llms.txt` now holds the full facts, "not for" line and class examples of the four monthly courses. Order in the AI files: Basic, Fundamentals and Interactive, then Intermediate, then GDPI.

Tried and dropped: a lower priority for the main script. No clear gain.

Found on the way: the scroll-in effects in `src/styles.css` have been switched off for visitors, because the old rebuild wiped the class they need. They are still off, so the site looks the same. `src/lib/boot-script.ts` says how to turn them on.

## 4. Phase 3: proof (January, owner supplies, then built)

1. One 60 to 90 second Interactive class clip, one Intermediate, one GDPI mock. Written consent first.
2. Two learner stories each: job, city, month, what changed, in their words.
3. Real links to YouTube, LinkedIn, Instagram and Justdial.
4. Real start dates for `src/lib/batch-dates.ts`. The site has a place for them and it is empty.

The video slots exist. No new layout is needed.

## 5. Phase 4: decide on 24 February, with data

- Shorten `/course-gdpi-preparation` and `/english-class-fees-india`, the two heaviest pages, if Search Console shows people leaving. Do not cut before that: they hold the most answers.
- Move to a host that can send 301 redirects, only if Search Console reports redirect problems.
- Merge pages that got no impressions after four weeks.

## 6. After phase 1 goes live

| When | Do |
| --- | --- |
| Same day | In Search Console and Bing, request indexing for `/course-gdpi-preparation`, `/after-cat-result-gd-pi-preparation` and `/free-english-speaking-practice-vs-paid-class` |
| Same day | Open those three on a real phone. Tap every button once |
| Weekly | Clicks and impressions for guides, compared with 19 December onwards |
| After 4 weeks | If a guide lost clicks for "vs" or "comparison" searches, check that `/english-institute-comparison-india` gained them |

**Risk:** removing blocks from 38 guides in the sitemap changes many pages just before Google's announced January update. The text removed was the same everywhere, so the risk is low, but it is not zero. Undo it by restoring two blocks in `src/components/GuidePage.tsx`.

## Sources

- [Google: guide to AI features in Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), updated 2 December 2026. Opened.
- [Google: structured data rules](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) and [own-site review rule](https://ppc.land/google-bans-undisclosed-incentivized-reviews-sites-face-manual-action/). Search summaries.
- [Bing guidelines, rewritten February 2026](https://www.searchenginejournal.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/) and [Bing on sitemap dates](https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search). Search summaries.
- [SNAP result date](https://www.snaptest.org/). Opened. The CAT result date comes from several news pages; the official CAT site was not opened.
