# India SEO, SEM and AI-search update (29 November 2026)

> **Update, 24 December 2026.** **Do not use the ₹999 Basic fee in this note.** The owner set Basic back to ₹1,199 in December. Other corrections:
>
> - All fees: Basic ₹1,199, Communication Fundamentals ₹1,399, Interactive ₹1,599, Intermediate ₹1,999 a month; GDPI ₹4,999 once; demo ₹199. The site sells to India only; there is no outside-India price list.
> - Checklist item 1 (custom GPT) is closed: the date has passed.
> - The "ChatGPT 79%" figure is out of date. Statcounter for November shows Gemini 70.9% and ChatGPT 5.8%, but only because ChatGPT stopped sending its name with many visits. **Use neither figure.**
> - The core-update advice changes: November ran 10 to 24 November and December ended on 18 December, with a spam update on 8 to 9 December. The "compare 1–14 December" test is spoiled. Start a new baseline from 19 December.
> - City pages in the sitemap are now Kolkata, Mumbai, Pune and Delhi NCR only.
>
> Current plan: [competitor and search note, 24 December 2026](seo-geo-competitor-update-24-dec-2026.md).

Follows `seo-sem-geo-plan-26-nov-2026.md`. That plan still holds: ad groups,
negative keywords, the serious-learner filter and the weekly measures. This
note adds what changed in the market in the last few weeks, what was fixed in
the code today, and what the owner should do before the January intake.

No keyword tool was available in this session (OpenRush credits ran out on 26
November). Search volumes below are the OpenRush India figures from November
2026, already in the earlier notes. Anything new is from web research, with
the source next to it. Figures from SEO vendors are marked _(vendor)_.

---

## 1. What changed in the market

| Date        | Change                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | What it means here                                                                                                                                                                                                                                                                       |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 11 Dec 2026 | **Custom GPTs stop running.** Their instructions and knowledge files migrate to a ChatGPT plugin "skill"; **custom Actions do not migrate**. They must be rebuilt as a connector or an MCP server. ([OpenAI help](https://help.openai.com/en/articles/20001519), [migration guide](https://learn.chatgpt.com/docs/migrate-custom-gpts), [ADTmag](https://adtmag.com/articles/2026/09/28/openai-custom-gpt-retirement-puts-integrations-on-the-migration-checklist.aspx))                                                                                                                                  | The site told assistants and owners to "import /openapi.json into a Custom GPT". Reworded today (section 2). If a Learn With Smile GPT is published, migrate its instructions before 11 Dec; the Action stops working.                                                                   |
| 10 Nov 2026 | **Businesses in ChatGPT / Business Hub (beta).** Companies claim a ChatGPT profile, verify with Persona, and see 28-day mentions and website clicks. Reports say local-store claims are US-only for now; online businesses elsewhere can claim. ([Digit](https://www.digit.in/news/general/openai-introduces-business-hub-in-chatgpt-lets-companies-connect-with-customers-through-ai-agents.html), [IT Brief](https://itbrief.co.uk/story/openai-launches-chatgpt-business-hub-for-companies), [BuildMVPFast](https://www.buildmvpfast.com/blog/chatgpt-business-hub-claim-profile-business-agent-2026)) | **The highest-value new owner action.** ChatGPT sends about 79% of AI-chatbot visits in India. Claim the profile at chatgpt.com/business-hub as an online business and use exactly the facts in `/llms.txt`. Eligibility in India comes from secondary reports; check it in the product. |
| 27 Aug 2026 | **ChatGPT Ads launched in India** for logged-in adults on Free and Go. Reported self-serve Ads Manager, daily budgets from about ₹725. ([TechCrunch](https://techcrunch.com/2026/08/27/openai-to-start-showing-ads-on-chatgpts-free-and-go-tiers-in-india/), [Business Today](https://www.businesstoday.in/technology/artificial-intelligence/story/chatgpt-ads-arrive-in-india-as-openai-targets-free-go-users-in-major-revenue-push-ahead-of-ipo-551655-2026-08-27), [PPC Land](https://ppc.land/openai-gains-32-chatgpt-ad-markets-in-5-days-as-india-goes-live/))                                     | A new paid channel that reaches the buyer while they ask "which spoken English course should I take". Sources disagree on whether Indian self-serve was live at launch. Paid ads are off by owner decision, so this is a test option only (section 4).                                   |
| 10 Nov 2026 | **Google November 2026 core update** (global, all languages, up to 2 weeks). ([Search Engine Roundtable](https://www.seroundtable.com/google-november-2026-core-update-42504.html), [SEJ](https://www.searchenginejournal.com/google-november-2026-core-update/596614))                                                                                                                                                                                                                                                                                                                                   | Don't read Search Console movement for 10–30 Nov as a result of the 26 Nov content work. Compare 1–14 Dec with 1–14 Nov instead.                                                                                                                                                         |
| Jun 2026    | **Search Console Generative AI performance report** (AI Overviews + AI Mode impressions, by page, country and device; no clicks, no queries). ([Google](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports), [help](https://support.google.com/webmasters/answer/16984139))                                                                                                                                                                                                                                                                                                     | Add it to the weekly 10-minute check: AI impressions for the five decision guides and `/english-class-fees-india`.                                                                                                                                                                       |
| Jun 2026    | **Bing AI Performance** now groups grounding queries by intent (Informational, Commercial, Local, Learn and Solve…) and adds Topics, Citation Share and Compare. ([Bing blog](https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare))                                                                                                                                                                                                                                                                                          | Filter to **Commercial** and **Local** intent. Those are the buyer questions. Informational citations seldom turn into a chat.                                                                                                                                                           |
| 2026        | **Google: llms.txt, "chunking" and AI-only markup are not needed** for AI Overviews or AI Mode; normal SEO is what counts. ([Google guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [SEJ](https://www.searchenginejournal.com/googles-new-ai-search-guide-calls-aeo-and-geo-still-seo/)). Studies find llms.txt is rarely fetched and doesn't predict citations. ([Ahrefs](https://ahrefs.com/blog/llmstxt-study/), [SEJ on 300k domains](https://www.searchenginejournal.com/llms-txt-shows-no-clear-effect-on-ai-citations-based-on-300k-domains/561542/))        | Keep the llms files, which cost nothing to generate, but **stop adding to them**. Effort goes into HTML answers, Bing indexing and off-site mentions.                                                                                                                                    |
| Jun 2025    | **Google retired the Course Info rich result** (and its Search Console report). Rankings are unaffected; the markup still feeds other systems. ([Google](https://developers.google.com/search/blog/2025/06/simplifying-search-results))                                                                                                                                                                                                                                                                                                                                                                   | Keep the `Course` JSON-LD (Bing and assistants read it), but don't expect course rich snippets in Google. FAQ rich results have been limited to government and health sites since 2023, so the FAQ markup is also for assistants now, not for SERP space.                                |

### AI assistants in India: where the visits come from

| Assistant  | Share of AI-chatbot use, India, Aug 2026 (Statcounter) | Monthly users, India (Sensor Tower, via Digit) |
| ---------- | -----------------------------------------------------: | ---------------------------------------------: |
| ChatGPT    |                                                  78.7% |                                          ~330M |
| Gemini     |                                                  12.7% |                                          ~229M |
| Perplexity |                                                   3.6% |                                           ~29M |
| Claude     |                                                   3.1% |                                           ~72M |
| Copilot    |                                                   1.9% |                                              — |

Sources: [Statcounter India](https://gs.statcounter.com/ai-chatbot-market-share/all/india), [upGrowth](https://upgrowth.in/ai-traffic-share-report-2026), [Digit](https://www.digit.in/features/general/chatgpt-vs-claude-vs-gemini-who-is-winning-the-ai-war-in-india-in-2026.html).
Statcounter measures chatbot use, not referrals, so take it as directional.

**Order of effort:** ChatGPT first (Business Hub, Bing ranking, since ChatGPT
search leans on Bing, and third-party mentions). Gemini and AI Mode come with
Google SEO. Copilot comes with Bing. Perplexity is small in India.

### How assistants pick a business (outside research, mostly US)

- A BrightLocal study (Aug 2026) found Yelp in 80% of ChatGPT local answers,
  and only 23% overlap in the businesses named when the same question was asked
  twice. ([BrightLocal](https://www.brightlocal.com/research/local-ai-visibility-study/))
  India has no Yelp. Justdial, UrbanPro and Sulekha play that role, and the 15
  Nov OpenRush check found Justdial (155) and UrbanPro (88) cited in Google AI
  Overviews for "online spoken english classes".
- Facts need to match everywhere. One study found only 55% of businesses had
  accurate details across ChatGPT and Perplexity. ([Search Engine Land](https://searchengineland.com/ai-local-visibility-report-2026-468085))
- About 30% of domains cited in AI Overviews are not on page one for the same
  query, so a page can be cited without ranking. ([WashU, Sep 2026](https://source.washu.edu/2026/09/washu-research-finds-gaps-in-google-ai-overview-citations-claims/))

---

## 2. Fixed in the code today

| Finding                                                                                                                                                                                                                               | Fix                                                                                                                                                                                                                                                                                                         | File                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| **Every page shipped two `<meta name="keywords">` tags.** The SPA shell's tag wasn't stripped at prerender, so pages carried the shell's generic five terms as well as their own list.                                                | The shell tag is stripped. The prerender now fails the build if a page has more than one description or keywords tag.                                                                                                                                                                                       | `scripts/prerender.mjs`                |
| **Homepage title had no "spoken English".** It read "Online English Classes India: Live + Daily Practice". Indian learners search "spoken english classes online" (14,800/mo cluster) and "online spoken english classes" (5,400/mo). | Title: **"Online Spoken English Classes India \| Live from ₹999/mo"** (55 chars after the fee change below). Description leads with "Live online spoken English classes for adults" (146 chars). The course page keeps the "course" wording, so the two don't compete.                                      | `src/lib/seo.ts`, `index.html`         |
| Homepage keyword list still had "career counselling online india" (not offered) and a core keyword "english classes under 1000 rupees" (the cheapest course was ₹1,199 at the time).                                                  | Career counselling removed. The "under 1000 rupees" keyword is correct again since Basic went back to ₹999 (below).                                                                                                                                                                                         | `src/lib/seo.ts`                       |
| `llms.txt`, `llms.json`, `openapi.json`, `chatgpt-actions.md` and `robots.txt` told readers to "import into a Custom GPT" and "paste into the Configure tab". These go stale on 11 Dec.                                               | Reworded for agents, plugins and connectors. Each file now notes that Custom GPTs stop on 11 Dec 2026 and that Actions don't migrate. `chatgpt-actions.md` is now titled "assistant instructions" (plugin skill or system prompt). URLs and operation IDs are unchanged, so nothing that reads them breaks. | `src/lib/llms.ts`, `public/robots.txt` |

**Later the same day: Basic Spoken English fee set to ₹999/month** (owner
decision), including the Hindi- and Bengali-medium Basic courses. All
on-page fees, JSON-LD offer prices, llms files, OpenAPI facts, keywords, the
course totals (6 months = ₹5,994) and the per-hour figure (about ₹83) changed
with it. The CI checks now treat ₹1,199 as the stale figure. Outside-India
fees are unchanged.

Checked: production build, `verify-dist.sh`, `seo-audit.py` (0 errors, 0
warnings), `smoke-content.py` (100/100). Each page now has exactly one keywords tag.

**Not changed, on purpose:** the JSON-LD on 100 pages is valid and complete.
Google's position is that more AI-specific markup doesn't help. The `Course`,
`FAQPage` and `Organization` graph stays as it is.

---

## 3. SEO: keyword-to-page map (India, monthly, OpenRush Nov 2026)

One page per intent, so pages don't compete.

| Intent             | Queries (volume)                                                                                                             | Page                                                                             |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Head, classes      | spoken english classes online (14,800 cluster) · online spoken english classes (5,400)                                       | `/` (title fixed today)                                                          |
| Head, course       | spoken english course online · english speaking course online                                                                | `/course-spoken-english`                                                         |
| Decision           | best english speaking course online (4,400) · best spoken english course online (1,600) · english fluency course (880)       | `/blog/english-fluency-course-which-level`                                       |
| Tutor vs group     | english tutor online (1,300) · online english classes for adults (590)                                                       | `/blog/online-english-tutor-vs-group-class`                                      |
| Self-paced vs live | coursera / british council / udemy english speaking course (2,900 / 1,300 / 590)                                             | `/blog/self-paced-english-course-vs-live-class` (organic only)                   |
| Fluency how-to     | how to speak english fluently (14,800) · … and confidently (2,400)                                                           | `/how-to-speak-english-fluently`                                                 |
| Practice           | english speaking practice (~27,100) · english conversation speaking practice (8,100) · daily use english sentences (~27,100) | the three practice posts in `/blog`                                              |
| Communication      | how to improve communication skills (9,900)                                                                                  | `/blog/how-to-improve-communication-skills-in-english`                           |
| Price              | spoken english classes fees (480) · spoken english course fees (480)                                                         | `/english-class-fees-india`                                                      |
| Medium             | spoken english in hindi · english bolna kaise sikhe · spoken english in bengali                                              | `/spoken-english-in-hindi`, `/spoken-english-in-bengali`, the two medium courses |
| **Work, freezing** _(added 24 Dec, autocomplete, no volume)_ | english speaking course for working professionals · how to speak in meetings with confidence | `/english-for-working-professionals-india`, `/blog/english-for-office-meetings` |
| **Work, grammar slips** _(added 24 Dec, autocomplete, no volume)_ | how to avoid grammar mistakes while speaking english · advanced spoken english course | `/blog/english-mistakes-at-work`, `/intermediate-spoken-english-course-india` |
| Cities             | Pune (~4,800) · Chennai (~2,500) · Jaipur (~1,500) · Patna (~1,400) · Ahmedabad (~1,000)                                     | the city pages                                                                   |

**Hinglish and voice.** Vendor estimates say about a third of Indian voice
queries mix Hindi and English _(vendor:
[Vedam Vision](https://www.vedamvision.com/blog/voice-search-aeo-indian-queries-optimization))_.
The Hindi pages already answer "English bolna kaise sikhe" in both scripts. The
next gap is Hinglish phrasing in FAQs ("English speaking course kitne ka hai",
"spoken English class fees kitni hai"). Add these only after Keyword Planner
shows volume.

**Gaps that only the owner can close:**

1. Keyword Planner (India) for the Hindi and Bengali medium terms and the Hinglish fee questions. They are still unmeasured.
2. Search Console: request indexing for `/` (new title) and `/english-class-fees-india`. Then read the Generative AI report.
3. Entity signals: `SAME_AS` in `src/lib/seo.ts` lists only the Google Business Profile. Each real profile (YouTube, Instagram, LinkedIn, Justdial, UrbanPro) is one line to add. Send the URLs once they exist.

---

## 4. SEM (paid). Paid ads are currently off by owner decision.

When the owner decides to test, the 26 Nov ad groups and negatives apply. In
order of expected cost per serious lead:

1. **Google Search, phrase and exact match only**, the 26 Nov ad groups. Ads now also show in AI Mode in India ([Google](https://blog.google/products/ads-commerce/ads-in-ai-mode-global/)). Leave **AI Max off** at first: it widens matching, which is the opposite of the serious-learner filter. Google's "+27% conversions" figure is Google's own data, measured on non-retail advertisers.
2. **Microsoft Ads**: import the Google campaign. It covers Bing and Copilot. Claims that clicks are 20–40% cheaper are untraced, and there is no Indian benchmark ([Searchlab](https://searchlab.nl/en/statistics/microsoft-ads-statistics-2026)), so test with ₹300/day for two weeks.
3. **ChatGPT Ads**: only if Ads Manager is open to Indian advertisers, with a ₹725/day minimum test. Point the ad at `/blog/is-a-spoken-english-course-worth-it` and put the commitment in the copy ("2 live classes a week, ₹1,599/month"), so people who can't keep it don't tap.

ASCI rules as before: no "best", "No. 1", "guaranteed"; rupee figures exactly
as on the page, "inclusive of taxes".

---

## 5. Owner checklist, in priority order

| #   | Action                                                                                                                                                                                                                                          | Time        | Why now                                                                       |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- | ----------------------------------------------------------------------------- |
| 1   | ~~Migrate the custom GPT before 11 Dec~~ **Closed 24 Dec: the date has passed**                                                                                                                     | 20 min      | The Action stops working on 11 Dec                                            |
| 2   | **Claim the ChatGPT Business Hub profile** as an online business. Same name, phone, fees and "about 6 per batch" as `/llms.txt`. **24 Dec:** OpenAI has published no country list; search your own name there first                                                                                                                 | 30 min      | New, and ChatGPT is ~79% of AI-chat use in India                              |
| 3   | Search Console: request indexing for `/` and `/english-class-fees-india`; resubmit `sitemap.xml`                                                                                                                                                | 10 min      | **24 Dec:** search results still show ₹999 and ₹1,499. The right Basic fee is ₹1,199 |
| 4   | Bing Webmaster: submit the same URLs; in AI Performance, filter to Commercial and Local intent                                                                                                                                                  | 10 min      | Copilot and ChatGPT search ground on Bing                                     |
| 5   | Justdial, UrbanPro and Sulekha: claim or refresh listings with the five current fees (Basic is ₹1,199/month), "live online, about 6 per batch" and the site URL                                                                                                                    | 1 afternoon | India's version of the Yelp effect; both cited in AI Overviews                |
| 6   | Ask every learner enrolled since September for an honest Google review                                                                                                                                                                          | ongoing     | Reviews are the most consistent AI ranking input                              |
| 7   | One 3–5 minute YouTube video per decision guide, with the guide's URL in the description                                                                                                                                                        | 1/week      | YouTube is the most-cited source in this category's AI Overviews              |
| 8   | Send the profile URLs from 5 and 7 so they can go into `SAME_AS`                                                                                                                                                                                | 2 min       | Ties the brand entity together                                                |
| 9   | Monthly AI test (ChatGPT, Gemini, Copilot, AI Mode): "best online spoken English class India small batch", "spoken English course fees per month", "English bolna kaise sikhe online class". Note whether we appear and **which fee is quoted** | 20 min      | **24 Dec:** catches stale ₹999 and ₹1,499 answers. Ask each question three times                                                  |

## 6. Measure (adds to the 26 Nov table)

| Metric                                                          | Where                                                        | Direction    |
| --------------------------------------------------------------- | ------------------------------------------------------------ | ------------ |
| AI impressions for `/`, the fees page and the 5 decision guides | Search Console → Generative AI report                        | Up from zero |
| Copilot citations, Commercial + Local intent only               | Bing → AI Performance                                        | Any, then up |
| ChatGPT mentions and website clicks, last 28 days               | Business Hub insights                                        | Any, then up |
| Homepage clicks for "spoken english" queries                    | Search Console → Performance, start from 19 Dec (core updates spoiled earlier weeks) | Up           |
| First WhatsApp messages naming ChatGPT / Gemini / Copilot       | WhatsApp labels                                              | Up           |
