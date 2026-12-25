# Website polish plan: phone, tablet and PC (25 December 2026)

Goal: better results in Google, Bing and AI answers, and more consultations, **with the existing theme**. No new colours, fonts, page addresses or pages.

- **Phase 1 is built** on the branch `claude/polish-package-jan-2027`. It is not live.
- Phases 2 to 4 are planned below.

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
| **Fast pages** (Google) | On a simulated slow phone the main picture appears in 2.3 to 4.2 seconds. Google's target is 2.5. Every page downloads a 232 KB script, and the browser then rebuilds the page | 2 |
| **First-hand content** (Google) | No class video, no named learner story for Interactive, Intermediate or GDPI | 3, owner |
| **Permanent redirects** (both prefer 301) | GitHub Pages cannot send them, so old addresses use an instant page refresh. Accepted, but second best | 4 |
| **IndexNow: send what changed** (Bing) | Every deploy sends every address | 2 |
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

## 3. Phase 2: speed (January, about a week, before any redesign)

1. **Take page data out of the shared script.** Titles, FAQs, cities, states and post text for the whole site are in the file every page downloads. Splitting the file was tried and saved nothing, because the shared parts still load all of it. The fix is to move the few shared facts (phone, rating, address) into a small file of their own.
2. **Stop rebuilding the page after it loads.** React replaces the finished page with a fresh copy. Reusing it should help blog posts most (4.2 seconds).
3. **IndexNow:** send only pages whose date changed.

Target: main picture under 2.5 seconds on the same slow-phone test, on all four pages tested.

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
