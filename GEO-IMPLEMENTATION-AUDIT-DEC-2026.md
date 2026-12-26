# GEO plan: what is built and what is not (25 December 2026)

GEO means being quoted correctly by ChatGPT, Gemini, Copilot and Google's AI answers. This file checks every GEO plan in the repository against the built site (98 sitemap pages) and the live site.

Plans checked: [21 December GEO audit](SITEWIDE-VIZ-GEO-AUDIT-DEC-2026.md), [24 December competitor and search note](research_notes/seo-geo-competitor-update-24-dec-2026.md), [26](research_notes/seo-sem-geo-plan-26-nov-2026.md) and [29 November plans](research_notes/india-seo-sem-geo-update-29-nov-2026.md), [state research](research_notes/india-state-seo-geo-research-nov-2026.md), [off-site plan](research_notes/ai-offsite-plan-nov-2026.md).

## Verdict

**The website part is almost finished. The outside part has not visibly started, and that is what now limits AI mentions.** Nothing here measures rankings or AI mentions: no Search Console, Bing or AI-answer data was available.

## Built and working

| Plan item | Check | Result |
| --- | --- | --- |
| Course length in structured data | All 5 courses | 6, 3, 3 and 4 months; GDPI 1 month |
| Correct class numbers and full fee in `llms.json` | 4 monthly courses | Correct: ₹7,194, ₹4,197, ₹4,797, ₹7,996 |
| No old prices | All 98 pages and AI files | No ₹999 or ₹1,499 course fee |
| Work pages show their own fee first | All pages in `src/lib/work-pages.ts` | None starts with ₹1,199 |
| Links to `/course-business-english` | Main text | 24 pages (was 3) |
| Four pages answer the buyer's question | Title, heading, first paragraph | All four |
| Rivals on the comparison page | Speaking Fever, Spoken Mentor, Enable Academy, IIFLS, Cambly small groups | All named |
| Early contact link in blog posts | 35 posts | At 5 to 8% of the page (was 56 to 83%) |
| Same one-sentence description | Home, About, "Is it genuine", `llms.txt`, `llms.json`, `facts.json` | Same words |
| Near-copy state and city pages out of search | Sitemap and sampled pages | Only Kolkata, Mumbai, Pune, Delhi NCR in the sitemap |
| AI and search crawlers allowed | Live site, 6 crawler names | All get the page |
| Live site matches the plan | 98 pages in the live sitemap, a made-up address gives 404 | Pass |
| Bing told about changes | Last deployment | IndexNow step passed |

The usual checks pass: SEO audit 0 errors, content 138 of 138, links 0 broken, 7,515 deep links 0 broken, alt text 0 problems.

## Fixed with this audit

1. **Page head tiles.** They counted our own things ("5 courses", "35 articles", "3 tabs"). They now lead with what sets us apart (small batch that answers back, same teacher, speaking in every class), then fee, course length, interviews and office English. The Markdown copies carry the same words.
2. **Two different lowest fees on the fees page.** The heading said "From ₹1,399"; the title and AI files said ₹1,199. An FAQ called the ₹1,399 course "Spoken English". Both corrected, and the page's date updated.

## Not built, or only partly

| # | Gap | Why it matters | Who |
| --- | --- | --- | --- |
| 1 | **No outside profile except Google.** `SAME_AS` in `src/lib/site-facts.ts` has one link | Assistants name businesses that other sites mention | Owner sends YouTube, LinkedIn, Justdial or UrbanPro links; one line each |
| 2 | **No class clip, learner video or start date.** The places are empty | First-hand proof is what rivals also lack | Owner |
| 3 | **Two answers to "how much will I speak?"** The fees page says about 50 minutes a month and ₹28 a minute. The blog says 96 to 120 minutes and ₹12 to ₹15, for the same ₹1,399 course | An assistant may quote either one | Owner confirms the real minutes, then one edit |
| 4 | **The price-per-hour chart leaves out the closest rivals.** `/blog/how-to-choose-spoken-english-class-india` shows only British Council and Cambly. Speaking Fever, Spoken Mentor, IIFLS and Enable Academy are ₹250 to ₹343 an hour | It looks selective beside our own comparison page | Claude, after re-checking the prices |
| 5 | **Minutes in the Interactive class table are an estimate** (`src/content/pages/interactive-freeze.ts`) | It reads as fact | Teacher confirms |
| 6 | **32 of 35 posts name no source in their structured data** | Fine for advice, weak for prices and speaking minutes | Claude, only where a real source exists |
| 7 | **Weak internal links.** 12 pages have only one link from another page's main text, among them the Pune page, Bank PO and the Class 12 guides | Harder to find and rank | Claude |
| 8 | **Three titles are 61 or 62 characters** (Home, Mumbai, Fundamentals) | May be cut slightly | Low priority |
| 9 | **Fixed 26 December: the 1,000-search test was out of date**, with old fees and state pages we hid. It now passes 1,000 of 1,000, and it found that `llms-anchors.txt` and `anchors.json` still listed the hidden pages | 790 of the 1,000 searches name a place whose page is hidden, so they land on the all-India page. It now names those cities by region (`src/content/pages/india-regions.ts`) | Owner checks the city lines and the Bengali text |

**The cost of removing state pages:** a search such as "spoken English classes in Bihar" now has no page of ours in search. That was a deliberate choice, because the pages were near copies. Bring one back only with real local material.

## Cannot be checked from here

Re-indexing requests, Search Console, Bing AI Performance, ChatGPT Business Hub, Justdial, UrbanPro, Quora and LinkedIn posts. If these were done, tick them off in the [off-site plan](research_notes/ai-offsite-plan-nov-2026.md).

## Next, in this order

1. **Owner, 30 minutes:** ask Google and Bing to re-index `/`, `/english-class-fees-india`, `/course-interactive-speaking` and `/course-intermediate-english`.
2. **Owner, one afternoon:** Justdial and UrbanPro listings with today's fees. Send the links.
3. **Owner:** confirm speaking minutes per learner (gaps 3 and 5).
4. **Claude:** gaps 4 and 7. The [January strategy](STRATEGY-JAN-MAR-2027.md) says to leave pages alone until 24 January, so these wait unless the owner says otherwise.
5. **Owner, monthly:** ask ChatGPT, Gemini and Copilot "best online spoken English class India small batch", three times each. Write down whether we appear and which fee they give.
