# Why the site is not getting more leads (24 December 2026)

The strategy has not changed: learners 16+ in India, fee stated first, then level check, consultation or WhatsApp. We count attended consultations and enrolments, not chats.

## What this audit could and could not see

There is no Search Console, Bing or WhatsApp count in this repository. So nobody can say from here which page lost leads, or by how much. The reasons below are ranked by the evidence we do have. This document makes no lead forecast.

The outside pages could not be opened from the build environment. Notes about competitors and Google come from search result summaries, on a search tool that shows US results. Treat them as pointers and check them by hand.

## Likely reasons, strongest first

| #   | Reason                             | Evidence                                                                                                                                                               | Confidence                                       |
| --- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| 1   | The new offer is not live          | On 24 December the live site still showed the old fees, and `/course-spoken-english` was still a redirect. Nobody can buy Basic from it.                               | Certain                                          |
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

## What only the owner can do, in this order

1. **Merge the pull request.** Nothing above works until it is live.
2. **Google Search Console and Bing Webmaster Tools.** Submit `https://www.learnwithsmile.app/sitemap.xml`. Request indexing for `/course-spoken-english`, the three guides and `/english-class-fees-india`.
3. **Correct the old fees everywhere else:** Google Business Profile, Justdial, Sulekha, UrbanPro, Instagram and Facebook. Use one line: Basic ₹1,199, Fundamentals ₹1,399, Interactive ₹1,599, Intermediate ₹1,999 a month; GDPI ₹4,999.
4. **Check the Google Business Profile rules.** Our October notes say online-only businesses do not qualify. The Kolkata office must really receive visitors in the hours shown.
5. **Ask every learner for a review at the same point,** such as the end of month one. Offer nothing in return and do not choose only happy learners.
6. **Record one real class clip in Hindi and one in Bengali,** 60 to 90 seconds, with permission. The video slots on the site are still empty.
7. **Reply on WhatsApp faster, and write down the time.**

## Count these every Sunday

Chats · fit the course · consultation booked · consultation attended · enrolled · median reply time · which page they came from · which course.

- Chats rise and attended consultations do not: fix replies and booking.
- Attended consultations rise and enrolments do not: listen to the consultations.
- After four weeks, look in Search Console at which new pages get impressions. Improve those. Do not add more pages before that.

## Sources

Search summaries, 24 December 2026; the pages themselves were not opened.

- Courses and fees seen in results: [EEC](https://eecglobal.com/spoken-english/for-housewives), [EngVarta](https://engvarta.com/english-speaking-course/), [Spoken Mentor](https://spokenmentor.com/), [Skillninja](https://skillninja.in/english-for-housewives/)
- Hindi and Bengali word order and articles: [LASSN, Hindi](https://lassn.org.uk/wp-content/uploads/2026/01/L1-Hindi.pdf), [Wokingham, Bengali and Sylheti](https://wsh.wokingham.gov.uk/sites/schoolshub/files/2023-10/Bengali%20and%20Sylheti.pdf)
- What AI answers cite, vendor studies that disagree with each other: [Fractl](https://www.frac.tl/ai-overview-optimization/), [Suff Digital](https://www.suffdigital.com/resources/data-studies/user-generated-content-ai-sources), [Profound](https://www.tryprofound.com/blog/youtube-is-the-most-cited-domain-in-google-ai-overviews-and-ai-mode)
- Recorded interviews and scoring, mostly prep blogs: [The Interview Guys](https://blog.theinterviewguys.com/cognizant-assessment-versant-mettle-interview-questions-2026/)

None of these figures is used on the site.
