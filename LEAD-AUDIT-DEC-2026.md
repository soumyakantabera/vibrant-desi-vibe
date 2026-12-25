# Why the site is not getting more leads (24 December 2026)

> **Update, 25 December 2026.** Wider market research adds three reasons.
>
> - **We wait to be found.** Every lead source so far depends on someone searching. Nobody asks coaching centres, colleges, companies or past learners directly. Medium confidence.
> - **The low end is crowded.** PW Talk and SpeakX sell practice at about ₹299 a month, and Adda247 shows a Bengali live batch at ₹0. This hits Basic, not the higher courses. Medium confidence.
> - **We are missing from Kolkata lists**, although we are a Kolkata business with 125 Google reviews. Certain for the one list opened.
>
> The dated plan is in [LEADS-30-A-DAY-PLAN.md](LEADS-30-A-DAY-PLAN.md). Research: [market, competitors and channels](research_notes/market-competitors-lead-channels-25-dec-2026.md).

> **Update, 24 December 2026.** Later the same day the live site and competitor pages could be opened. Two reasons in the table below have changed.
>
> - **Reason 1 is solved.** The new offer is live: all 98 sitemap pages return 200 and carry the current fees.
> - **Reason 3 is partly solved.** A brand search now finds the site, but with old prices (₹999 and ₹1,499) beside the new one. In about 15 work-related searches the site came up once.
> - **New reason, high:** work and professional pages show the ₹1,199 beginner fee first, so the ₹1,599 and ₹1,999 courses look like a beginner class. Fixed in code later the same day; live after merge.
> - **New reason, medium:** there is no clip or learner story for Interactive or Intermediate, and rivals offer a cheap or refundable trial.
> - **Not a reason:** price. We cost about ₹133 to ₹167 per live hour; the rivals read cost ₹250 to ₹490.
>
> Current plan: [competitor and search note, 24 December 2026](research_notes/seo-geo-competitor-update-24-dec-2026.md).

The strategy has not changed: learners 16+ in India, fee stated first, then level check, consultation or WhatsApp. We count attended consultations and enrolments, not chats.

## What this audit could and could not see

There is no Search Console, Bing or WhatsApp count in this repository. So nobody can say from here which page lost leads, or by how much. The reasons below are ranked by the evidence we do have. This document makes no lead forecast.

The outside pages could not be opened from the build environment. Notes about competitors and Google come from search result summaries, on a search tool that shows US results. Treat them as pointers and check them by hand.

## Likely reasons, strongest first

| #   | Reason                             | Evidence                                                                                                                                                               | Confidence                                       |
| --- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| 1   | The new offer is not live (**solved, 24 December**) | Earlier on 24 December the live site still showed the old fees, and `/course-spoken-english` was still a redirect. Nobody can buy Basic from it.                               | Certain                                          |
| 2   | A whole buyer group had no page    | The beginner, Hindi and Bengali pages were closed or hidden from search in December, when Basic was retired.                                                           | Certain about the pages; effect on leads unknown |
| 3   | The site is hard to find by name   | A search for the brand and domain, and four course searches, did not return learnwithsmile.app. Results were EngVarta, EEC, Clapingo, UrbanPro, Superprof and similar. | Medium: US results                               |
| 4   | Few outside sites talk about us    | The names above appear in lists, directories and reviews. New pages alone do not fix that.                                                                             | Medium                                           |
| 5   | Buyer questions had no answer page | Nothing for "I understand but cannot speak", HR round answers, group discussion speaking, job change, PTM, shops or recorded interviews.                               | Certain about the gap; demand not measured       |
| 6   | Too many changes at once           | Fees, courses and pages all changed within weeks. Search engines and assistants may still hold old facts.                                                              | Medium                                           |
| 7   | Slow replies on WhatsApp           | Earlier audits called reply speed the biggest lever. It has not been measured.                                                                                         | Unknown                                          |

## What changed in this update

| Page                                                              | Question it answers                      | Course it points to |
| ----------------------------------------------------------------- | ---------------------------------------- | ------------------- |
| `/spoken-english-in-hindi` (reopened, in Hindi)                   | How do I start speaking, from Hindi?     | Basic               |
| `/spoken-english-in-bengali` (reopened, in Bengali)               | How do I start speaking, from Bengali?   | Basic               |
| `/spoken-english-for-beginners-india` (rewritten, back in search) | Where do I start from first sentences?   | Basic               |
| `/blog/i-understand-english-but-cannot-speak`                     | Why can I follow English but not say it? | Fundamentals        |
| `/blog/how-to-stop-translating-in-your-head`                      | How do I stop translating?               | Basic               |
| `/blog/basic-spoken-english-or-communication-fundamentals`        | Which of the two do I start with?        | Consultation        |
| `/blog/job-change-interview-english`                              | What do I say when changing jobs?        | GDPI                |
| `/blog/hr-round-questions-and-answers-in-english`                 | What do I say in the HR round?           | GDPI                |
| `/blog/how-to-speak-in-a-group-discussion`                        | How do I get into a GD?                  | GDPI                |
| `/blog/recorded-video-interview-in-english`                       | How do I speak to a camera?              | GDPI                |
| `/blog/english-for-parent-teacher-meetings`                       | What do I say at a PTM?                  | Basic               |
| `/blog/english-for-shop-owners-and-small-business`                | How do I talk to customers?              | Basic               |

Three new drawings, in the existing theme:

- **Word order:** one sentence in Hindi, Bengali and English, with the action word marked.
- **Answer clock:** a spoken answer split into seconds.
- **Course path:** yes/no questions that end at a course.

Each is also plain text in the HTML and the `.md` copy, so search engines and assistants can read it.

Still hidden on purpose: state pages, near-duplicate city pages, daily-sentence posts, IELTS fees, and the medium and daytime pages.

## Second pass: serious buyers for the higher courses (24 December 2026)

Every lead path was tested in a browser, then the market for Intermediate, Interactive and GDPI was searched. What each buyer thinks, and whether we can answer, is in `BUYER-MINDS-DEC-2026.md`.

**Leaks found and fixed**

| Problem | Fix |
| --- | --- |
| Level check: a strong speaker with an interview in 1–3 months was sent to Interactive, though the GDPI page says to join about 4 weeks before | Now GDPI for interviews within 3 months at score 7–8 |
| Every blog message was the same line, with no course, goal or date | Names the post's course and asks for goal, deadline and class days |
| The WhatsApp icon in the phone bar sent a general question even on course pages | Uses the page's own message |
| The CAT page said "about 6 learners" for GDPI | 9 group classes of 6–8, and 4 one-to-one |

`bun scripts/check-lead-paths.ts dist` now tests all of this on every build.

**What the search showed**

- **MBA interviews are the nearest season.** CAT 2026 results came out on 23 December (corrected 25 December), with interviews mostly February to April. Prep sites give different dates; only the institutes' own notices count. Listed GD-PI prices run from about ₹2,500 to ₹30,000, so ₹4,999 needs no discount.
- **Appraisals.** Career sites advise raising it 60 to 90 days before the review: January and February for an April cycle.
- **Working professionals** see mostly general institutes. Few pages found speak to managers or experienced staff.
- **Reply speed** is the most repeated advice for education enquiries. The numbers come from companies selling WhatsApp tools, so treat them as opinion.

**New pages:** MBA interview questions, speaking to senior management, new managers, appraisal discussion, English mistakes at work, daily or 2–3 classes, and is a live class right for you.

**Do this in January:** post the MBA and appraisal pages on LinkedIn and the Google Business Profile; ask past GDPI and Interactive learners for one introduction each; write to 10 college placement cells and MBA clubs with the GDPI page. Label these chats separately and count attended consultations.

## Third pass: ChatGPT, JSON-LD, titles and keywords (24 December 2026)

| Found | Done |
| --- | --- |
| `getSiteFacts` returned 226,669 characters. OpenAI documents a limit of 100,000 | New `/facts.json`, about 80,000 characters, with all five courses. The build fails if any response passes the limit |
| No ChatGPT operation for GDPI, the level check or "is this right for me" | Added. The instructions now list GDPI and answer the daily-class question |
| GDPI JSON-LD had another name and no age range or image | Same name as the site, 16+, share image |
| Seven titles or descriptions were too long or vague | Shortened; the courses page now says what it is |
| About 25 keyword phrases were shared by two or three pages | Each main phrase now has one page |

**What this can and cannot do.** Custom GPTs and their Actions stopped on 11 December 2026 ([OpenAI help](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq)), so the Actions file only helps tools that read OpenAPI. A ChatGPT plugin would need a separate server; this site has none. Google ignores the keywords tag, and stopped showing FAQ rich results in May 2026 ([Search Engine Land](https://searchengineland.com/google-to-no-longer-support-faq-rich-results-476957)). Clear pages, correct facts and reviews matter more than any of these tags.

## What only the owner can do, in this order

1. ~~Merge the pull request.~~ Done: the new offer is live.
2. **Google Search Console and Bing Webmaster Tools.** Submit `https://www.learnwithsmile.app/sitemap.xml`. Request indexing for `/`, `/english-class-fees-india`, `/course-interactive-speaking`, `/course-intermediate-english`, `/english-for-working-professionals-india`, `/course-business-english`, `/course-spoken-english` and the three guides. Do it before the January 2027 Google core update.
3. **Correct the old fees everywhere else:** Google Business Profile, Justdial, Sulekha, UrbanPro, Instagram and Facebook. Use one line: Basic ₹1,199, Fundamentals ₹1,399, Interactive ₹1,599, Intermediate ₹1,999 a month; GDPI ₹4,999.
4. **Check the Google Business Profile rules.** Our October notes say online-only businesses do not qualify. The Kolkata office must really receive visitors in the hours shown.
5. **Ask every learner for a review at the same point,** such as the end of month one. Offer nothing in return and do not choose only happy learners.
6. **Record four real class clips,** 60 to 90 seconds, with permission: Hindi, Bengali, one Interactive (a learner is interrupted and carries on) and one Intermediate (a mistake, the correction, the learner using it again). The video slots on the site are still empty.
7. **Reply on WhatsApp faster, and write down the time.**

## Count these every Sunday

Chats · fit the course · consultation booked · consultation attended · enrolled · median reply time · which page they came from · which course.

- Chats rise and attended consultations do not: fix replies and booking.
- Attended consultations rise and enrolments do not: listen to the consultations.
- Count Interactive and Intermediate separately. Total chats can fall while those enrolments rise; that is a good month.
- Ignore Search Console movement between 10 November and 18 December. Google ran two core updates and a spam update in that time. Start from 19 December.
- After four weeks, look in Search Console at which new pages get impressions. Improve those. Do not add more pages before that.

## Sources

Search summaries, 24 December 2026; the pages themselves were not opened.

- Courses and fees seen in results: [EEC](https://eecglobal.com/spoken-english/for-housewives), [EngVarta](https://engvarta.com/english-speaking-course/), [Spoken Mentor](https://spokenmentor.com/), [Skillninja](https://skillninja.in/english-for-housewives/)
- Hindi and Bengali word order and articles: [LASSN, Hindi](https://lassn.org.uk/wp-content/uploads/2026/01/L1-Hindi.pdf), [Wokingham, Bengali and Sylheti](https://wsh.wokingham.gov.uk/sites/schoolshub/files/2023-10/Bengali%20and%20Sylheti.pdf)
- What AI answers cite, vendor studies that disagree with each other: [Fractl](https://www.frac.tl/ai-overview-optimization/), [Suff Digital](https://www.suffdigital.com/resources/data-studies/user-generated-content-ai-sources), [Profound](https://www.tryprofound.com/blog/youtube-is-the-most-cited-domain-in-google-ai-overviews-and-ai-mode)
- MBA 2027 dates: [MBA Compass](https://mbacompass.in/article/iim-interview-dates-2027-timeline-shortlist-final-offer), [TalkDrill](https://www.talkdrill.com/blog/exams/mba-interview/)
- GD-PI prices: [IMS](https://www.imsindia.com/pi-wat-gd-pro-online-coaching-2027/), [PrepLab](https://gdpi.preplab.co.in/), [MBAUniverse](https://www.mbauniverse.com/gd-pi-wat-coaching-courses)
- Appraisal timing: [Taggd](https://taggd.in/blogs/how-to-ask-for-appraisal/)
- Reply speed, vendor blogs: [Vivelead](https://vivelead.com/blog/edtech-lead-to-enrollment-india/), [Kipps](https://www.kipps.ai/blog/whatsapp-for-education-coaching-institutes)
- Recorded interviews and scoring, mostly prep blogs: [The Interview Guys](https://blog.theinterviewguys.com/cognizant-assessment-versant-mettle-interview-questions-2026/)

None of these figures is used on the site.
