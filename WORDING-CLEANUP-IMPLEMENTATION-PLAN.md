# Wording cleanup and level test: implementation plan

16 December 2026. Branch `claude/hopeful-albattani-eqm687`, from main at `54a802f`.

Sources: *Learn With Smile: step-by-step wording cleanup and level-test plan* (the
cleanup doc) and *Learn With Smile: course, pricing and launch plan* (the strategy
doc). Where they differ, the cleanup doc wins because it is newer. For example, the
button says **Book a consultation**, not "Reserve a seat".

## Decisions taken (16 Dec 2026)

| Question | Decision |
| --- | --- |
| What **Book a consultation** does | Opens the new `/course-consultation` page. It explains the session and runs the 1-minute self-check, then opens WhatsApp with the score, goal, deadline and fixed-class answer already written. Booking stays in WhatsApp. |
| Consultation time on the site | None. Pages say "most days · 30 minutes · live with our founder, an English teacher"; the time is sent on WhatsApp. |
| Real media and stories (teacher video, class clip, teacher photos, learner stories, office photos and hours) | Every block is built but stays hidden until its data is filled in one file (`src/lib/proof-media.ts`). No made-up stories, no stock photos. |
| Working rhythm | One step at a time: commit, push, report counts and a 360 px phone screenshot, wait for approval. One pull request at the end so everything publishes together (main deploys to GitHub Pages). |
| Basic Spoken English (retired, added 16 Dec) | Redirect, not a closed page. `/course-spoken-english` → Fundamentals; `/course-spoken-english-hindi` and `-bengali` → Fundamentals' "Hindi and Bengali support" section (`#hindi-bengali-support`); `/course-spoken-english-marathi` → Fundamentals directly. Current Basic learners finish their batches. Every internal link points at the new address; the old ones are out of the sitemap, llms files and the ChatGPT action. Done in step 1. |
| The four beginner and medium articles | `/spoken-english-for-beginners-india`, `/spoken-english-in-hindi`, `/spoken-english-in-bengali` and `/english-hindi-bengali-medium` are **not** redirected. Each is rewritten or removed from Google (noindex) in steps 6 and 8. |
| Lead quality from the old addresses | The redirects add `?via=basic\|hindi\|bengali\|marathi`; the WhatsApp message then ends "(Arrived through the old … page.)". For one month, admissions checks those leads. If they are still mostly beginners, the old addresses become noindexed "This course has closed" pages instead of redirects. Fundamentals shows its minimum level (around A2) in the first screen, and the self-check comes before anyone pays. |
| Foreign prices (step 9) | Pulled into step 1, because the fee file could not drop Basic while the foreign list still keyed on it. Old `/<country>` links redirect to the plain page. |
| Communication Fundamentals level (added 16 Dec, after step 2) | The course takes learners from A1, with a complete brush-up of the basics, and its page names no minimum level (no level bar, no "around A2"). It is not from zero: someone who cannot read simple English yet hears so in the consultation. "Not a beginner course" is dropped site-wide; the homepage FAQ answers "Do you teach beginners?" with "Yes, in Communication Fundamentals, but not from zero". The other three courses keep "around B1". |
| Audience line (added 16 Dec) | "who already understand English" becomes "who want to speak English, not just read it" in the facts line, fact blocks, the one sentence and the AI files. Fundamentals' preview line becomes "From the basics to speaking with confidence." |
| Beginner searches (own call, 16 Dec) | Because Fundamentals now honestly serves beginners who are not starting from zero, `/spoken-english-for-beginners-india` is rewritten in steps 6–10 to point to Fundamentals (not noindexed), and "spoken english for beginners" stays a target keyword for that page only. Leads from it are still checked through the `?via=` note for one month. |
| Course page order (step 3, own call) | Every course page follows the strategy template: headline with the search phrase, the two-sentence answer ("In short", `data-course-answer`), for you / not for you, inside a class, the honest timeline on the roadmap, the teacher, stories (hidden while empty), the fee box, 5–8 FAQs, then "Check your level". The story text lives in `src/lib/course-story.ts`; numbers still come from `LINEUP`. The site-wide comparison block and the skills coverage table were taken off course pages: they repeated the lowest fee on every course and carried the Hindi/Bengali line onto courses that do not have it. |
| Fundamentals title (step 3, own call) | The doc's "Speak English Without Freezing" assumed learners who already understand English. With A1 in, the title is "Communication Fundamentals: Spoken English Basics, Live Online" and the preview line is "You know some English. Now say it." |
| Demo Class (step 3, own call) | Offered after the level check and a teacher's placement (strategy), and it is one class of the placed course: 60 minutes in Fundamentals, 90 in the others. The Terms still say "It lasts 90 minutes": fix that line in step 11. The Demo button left the top of course pages. |
| Price per class (step 3) | Removed from the GDPI page (card line, fee tiles, the per-class chart and its FAQ), per "never a price per class". |
| Course teachers | Communication Fundamentals: Aryakanya H. Intermediate English Communication: Sunanda Dey. Interactive Speaking: Janvi B. GDPI & Interview Preparation: Sunanda, Aryakanya and Sneha C. together; the GDPI page shows all three, and its Course JSON-LD lists them as instructors. Set in `src/lib/educators.ts` (`educatorsForCourse`). |
| "Founder" | Not used on the site. The consultation is "with an English teacher"; Sunanda is "lead educator". `/founder` stays a redirect only. |
| Demo Class length (Terms) | As long as one class of the course you are placed in: 60 min in Communication Fundamentals, 90 min elsewhere. Demo Classes paid before 16 Dec 2026 keep the 90 minutes they were sold with. |
| Course hero on phones (A/B, step 3) | Tested in headless Chromium at 360x640 and 390x844. A = five-band level bar; B = one row "Starts at B1 · Not a beginner course · Check your level"; C = B without the voice line. At 360px, A put "Book a consultation" below the fold on Interactive (686px) and Intermediate (719px). B saved 73px; C saved 147px but cut the voice line. Shipped B on phones, with tighter gaps (button now at 600px and 634px, 542px on Fundamentals), and the band bar from 768px up. |
| Hero colour and buttons (step 3) | A lighter veil with colour glows was tried and dropped: the photo showed through the text and the tiles turned muddy. Kept the calm dark veil. Fact tiles on dark sections are flat, solid and borderless in a professional, vibrant set: amber #F59E0B (fee, dark text), rose #D61A45 (format), blue #2563EB (batch), icon on a white circle. Tried and dropped: coloured top edges (template look), 65% shading (muddy over the green), gradients. Desktop bands: B1 yellow, B2 rose, C1 blue. No outlines on the hero's WhatsApp button or review pill. Under Book a consultation, the course and home heroes now have two buttons: Check level (saffron) and WhatsApp (green). The repeated "Check your level" text links are gone. |
| Bolo (step 4) | Bolo is a practice library: "practise whenever you want, with a weekly teacher review"; self-paced material, not a class. The app keeps its own streak counter, but no page sells it: the phone mock shows "sets this week" and "Review: Fri" instead of a streak and a daily calendar. The old Basic level is now Fundamentals in Bolo. State, city and guide pages that still say "daily practice" are rewritten in steps 6–7 with the rest of their old offer. |
| Consultation and level check (step 5) | /course-consultation replaces /free-consultation (redirect). Every Book a consultation button opens it at the self-check. 7-tap English-only check; A1 goes to Fundamentals with the brush-up (not to starter guides), per the earlier "we cover A1 too" decision. Hindi and Bengali test pages redirect to the English check. |
| Guides and blogs (step 6) | Four pages are noindexed (daily Hindi sentences, daily practice routine, Band 7 template, IELTS fees): out of the sitemap, llms and blog list; links to them render as plain text. Every post and guide ends with one end box (course sentence from the fee table, Book a consultation, or ask on WhatsApp); in-body CTA text is gone. /spoken-english-for-beginners-india now points to Communication Fundamentals (not from zero, Hindi and Bengali support inside the course). Guide heroes use the shared Book a consultation button. |
| City pages (step 7) | Seven wave-1 cities kept (Kolkata, Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Chennai); titles read 'Spoken English for Interviews and Work in {City} \| Live Online', no price in any city title. /spoken-english-classes-delhi redirects to Delhi NCR. The 11 state pages plus Patna, Lucknow, Jaipur and Ahmedabad are noindexed and left out of the guide hub and footer. Kolkata page rebuilt in 11 blocks; the office video, office visit and Kolkata stories stay hidden until filled in proof-media.ts. Every other city says 'Our office is in Kolkata; all classes are live online.' 18+, no certificate line, no homemaker timing. The 30 minutes is gone from every consultation line. |
| Closed pages (step 8) | The Hindi and Bengali guides, the Hindi & Bengali medium page and the homemakers page now show one shared 'This page has closed' page: noindex, follow; out of the sitemap, llms files, guide hub and deep links; links to the level check, Fundamentals' Hindi and Bengali help and the fees. Their old content files are deleted. The Hindi and Bengali level tests were already redirected in step 1. The beginners page stays (rewritten in step 6). Child protection is now a short 18+ policy (joiners under the old 15+ rule finish as promised); 15+ is 18+ everywhere else, llms and legal included. The /english-career FAQs carry the four current courses. Legal dates now render in IST. |
| AI files (step 10) | llms.txt is now short: the fact block, the four courses with fees, format, stay and links, the ₹199 Demo Class, who it is not for, one start link (/course-consultation#level-test), then the page and article list. No instructions to AI models in llms.txt; the contact rule lives in llms.json and the ChatGPT action. llms.json, openapi.json, ai-plugin.json and chatgpt-actions.md carry the same facts: no ₹999, no Basic, no 'free consultation' (the course consultation needs no payment), no outside-India price list, 2 or 3 classes a week. Operation ids stay the same (build nothing new). robots.txt already allowed Googlebot, Bingbot, OAI-SearchBot and PerplexityBot and blocks no noindexed page; JSON-LD already had the Kolkata PostalAddress, one Course per course in rupees and no self-hosted star rating. CI checks now test the short llms.txt. |
| Legal pages (step 11) | Terms, Refunds and Privacy say 'live course consultation (no charge)' and 'Book a consultation'. The consultation is described as it now works: the level check, then a teacher hears your level and recommends one course; no payment, no obligation, not a class, fee in writing. Enrolment is for adults 18+ in India. Learners who joined earlier (aged 15–17, or outside India) keep what they were promised. Terms list the real class pattern (3 × 60 min or 2 × 90 min a week, GDPI 13 classes in 4 weeks, not daily). Privacy says the office can be visited, the level check runs in the browser and sends nothing unless you send it, and voice notes are heard by a teacher to place you. Every refund, billing, rights and grievance promise is unchanged. Terms, Refunds and Privacy dated 17 December 2026. |
| Check and publish (step 12) | Fixed the last stale copy: ₹999 'from' prices (now ₹1,499), 'Get Free Consultation' buttons and prefills (now 'Book a consultation' / 'course consultation'), Basic Spoken English and Intermediate Spoken English course names, Hindi/Bengali-medium FAQs, 'worldwide', 'twice a week' and the ₹2,499 Workplace fee. Free-* meta keywords dropped. The wording check ignores CSS (999px is a radius), allow-lists each reviewed phrase (honest limits, rivals' offers, AI-assistant rules, legal reply times, closed page addresses) and is now a CI gate in quality.yml: 0 lines. 'Free' remains only in the consultation subtitle, the consultation and level-check FAQs, and the free-vs-paid practice guide. Read at 360px: homepage, four course pages, fees, consultation, Bolo, two blog posts, all level-check results. |
| Measuring it (no new tracking) | The hero button and the "Ask on WhatsApp" link already open WhatsApp with different first lines, and each first line names the page. For four weeks after launch, count new chats by first line: consultation vs plain question, per course page. Also note how many need a level placed by hand. No analytics or tracking code, so the CI ban on tracking stays. |

## Facts every step uses

These come from the course and fee files once step 1 is done. No page types them by hand.

| Course | Address | Format | Fee | Honest timeline |
| --- | --- | --- | --- | --- |
| Communication Fundamentals (new) | `/course-communication-fundamentals` | 3 × 60 min a week | ₹1,499/month | most learners need 4–6 months |
| Intermediate English Communication | `/course-intermediate-english` (kept) | 2 × 90 min a week (30 min grammar + 60 min use) | ₹1,999/month | 8–12 months, B1 to upper intermediate |
| Interactive Speaking | `/course-interactive-speaking` (kept) | 2 × 90 min a week | ₹1,599/month | 3–6 months |
| GDPI & Interview Preparation | `/course-gdpi-preparation` (kept) | 13 classes in 4 weeks: 4 × 60 min one-to-one, then 9 × 90 min in a group | ₹4,999 once | 1 month |

- Demo Class: ₹199, adjusted in the fee if the learner joins within 48 hours. Never "free demo".
- Everyone: adults 18+, in India, who want to speak English, not just read it. Fundamentals starts with a complete brush-up of the basics (from A1, not from zero). About 6 per batch, same teacher, spiral curriculum.
- Facts line: "From ₹1,499/month · 2 or 3 live classes a week, not daily · for adults in India who want to speak English, not just read it."
- Bolo: "Practice materials and the Bolo app: practise whenever you want, with a weekly teacher review."
- Office: 75/2/4 Raja Ram Mohan Roy Road, Kolkata 700008. Classes are online only.

## Before counts (step 0)

Lines in `src` (excluding `routeTree.gen.ts`), 16 Dec 2026:

| Check | Lines |
| --- | ---: |
| `daily practice\|practi[cs]e every day` | 93 |
| `free (consultation\|demo\|class\|trial\|session\|counselling\|consulting\|group\|english)` | 441 |
| `cheap\|cheapest\|affordable\|low cost` | 32 |
| standalone `999` (not ₹1,999 or ₹4,999) | 458 |
| `hindi medium\|bengali medium` | 99 |
| `worldwide\|prices in your currency` | 19 |
| `fluent in N\|in N days` | 28 |
| `beginner(s)` | 119 |
| `streak` | 59 |

The doc's own `grep -rn "999"` also matches ₹1,999 and ₹4,999 (611 lines), which stay. `scripts/wording-check.sh` (step 0) uses the standalone pattern and ignores binary files.

## Steps

Each step ends with: `bunx tsc --noEmit`, `bun run lint`, `bun run build:pages`, the existing `seo-audit.py`, `smoke-content.py` and `check-answer-anchors.py` on `dist`, the wording checks, then a phone screenshot of the pages the step touched.

### 0. Prepare
- Add `scripts/wording-check.sh` with the seven checks plus beginner and streak, printing counts per file. Save the before counts above.
- Add `scripts/wording-allow.txt` for lines that are allowed to stay (honest limits, code comments, lesson examples, the consultation subtitle and FAQ answers).
- **Done when:** the script runs and prints the table above.

### 1. Facts at the source
Files: `src/lib/positioning.ts`, `seo.ts` (facts and keywords only; titles come in later steps), `fees.ts`, `courses.ts`, `package.ts`, `consultation.ts`, `whatsapp.ts`, `fair-fees.ts`, `level-test.ts` (course rooms only), `rating.ts` (unchanged).
- `COURSE_FEE`: add `communication-fundamentals` (₹1,499, 3 × 60); rename Intermediate; remove Basic. Add one `COURSES_FACTS` export (name, address, format, fee, timeline, who for, not for) that every later step reads.
- `ALL_IN_ONE`, `ALL_IN_ONE_SHORT`, `DAILY_PRACTICE_PITCH` → the strategy doc's one sentence, word for word: "Learn With Smile runs live online English courses in India for college students, job seekers and working adults who already understand English: batches of about 6, the same teacher, two or three live classes a week, and a spoken level check before you join. It is not a daily class and not a beginner course. Fees start at ₹1,499 a month."
- Remove `LAUNCH_OFFER` (expired 30 Nov) and everything that reads it.
- `whatsapp.ts`: `DEMO_CTA` → "Book a consultation"; add `CONSULT_SUBTITLE` ("Free · 30 minutes · live with an English teacher"); `CHAT_CTA` → "Ask on WhatsApp"; `TEACHER_PROMISE` → the facts line; `DEMO_MSG` → the prefill with goal, deadline and fixed classes.
- `consultation.ts`: rename to the live course consultation, led by the founder, group, 30 minutes, most days; drop "100% free" claims; keep one "There is no charge" line for the FAQ.
- Keywords: drop "affordable", "under 1000", beginner terms.
- **Done when:** no "daily practice", "free consultation" or ₹999 in these files.

### 2. Shared page parts
Files: `src/routes/index.tsx`, `components/CoursePage.tsx`, `WhyDifferent.tsx`, `package/PackageSections.tsx`, `package/MarketSections.tsx`, `ui-bits.tsx`, `WhatsAppFab.tsx`, `ConsultOffer.tsx`, `DemoButton.tsx`, `Nav.tsx`, `Footer.tsx`.
- One shared `<ConsultCta>`: **Book a consultation** (52 px tall on phones) with the subtitle under it, then "or ask on WhatsApp" as a link on phones and an outlined button on computers, and the facts line.
- Phone sticky bar: wide consultation button with "Free · 30 min" inside, plus a square green WhatsApp icon (screen-reader label "WhatsApp"). No bar on computers. No floating bubble, no pop-ups.
- Homepage in the 11-snapshot order. The video, class clip, stories and teacher blocks read `src/lib/proof-media.ts` and stay hidden while empty.
- Comparison table: drop the "daily" and "language" columns.
- Footer: "Office in Kolkata" link to the Kolkata page; same address everywhere.
- **Done when:** the homepage and one course page read correctly at 360 px and on a computer.

### 3. Course pages
Files: course routes, `courses.ts`, `course-seo.ts`, `course-fit.ts`, `CourseFitCheck.tsx`, `CourseEducator.tsx`, new `src/routes/course-communication-fundamentals.tsx`.
- Each page follows the course-page template: headline with search phrase and person, subtitle, two-sentence answer, video slot, for you / not for you, inside a class, honest timeline, teacher, stories, fee box, FAQ (5–8), call to action.
- Fundamentals carries the single Hindi/Bengali support line, only on its page and FAQ.
- Titles, meta descriptions and og:description from the cleanup doc's table.
- `course-business-english` stays a landing page leading to Interactive and Intermediate. `course-demo-session` is rewritten as the ₹199 Demo Class.
- **Done when:** each course page passes the five wording tests.

### 4. Bolo
Files: `src/lib/bolo.ts`, `bolo-levels.ts`, `components/bolo/*`, `src/routes/bolo.tsx`.
- "Practise whenever you want, with a weekly teacher review." Self-paced material, not a class. Remove streaks and "daily".
- Map the old Basic level to Fundamentals.
- **Done when:** no "daily" as a selling point in Bolo files.

### 5. Consultation page and level test
Files: new `src/routes/course-consultation.tsx`, `free-consultation.tsx` (becomes a redirect in `redirects.ts`), `src/lib/level-test.ts`, `level-test-i18n.ts`, `components/LevelTest.tsx`, `routes/english-speaking-level-test.tsx`, `content/pages/level-test.ts`, `styles.css`.
- `/free-consultation` → `/course-consultation` (instant meta refresh plus canonical, as the other redirects already do).
- `/course-consultation`: what you get, who it is for, the self-check embedded, then WhatsApp with the answers filled in. "Is it free? Yes, there is no charge" in the FAQ only.
- Level test, 7 taps: 4 can-do questions, goal (4 options), deadline (4), fixed classes (yes / not right now). Seven stars.
- Screens 0–9 as the cleanup doc describes. Bolo is the host (wave → talk/listen → think → read → mic → think/cheer); Mithu enters once on the result (review, explain, nod or clap by band). Bolo's oops pose appears if fixed classes is "Not right now".
- Results by band: A1 and A2 → Fundamentals (A1: "you start with the brush-up"; someone who cannot read the questions is not a result, the consultation handles it); B1 → Intermediate; B1+–B2 → Interactive, or GDPI if the goal is interviews and the deadline is within a month. Buttons: Book a consultation · Send a voice note · Ask on WhatsApp.
- Motion: CSS transform and opacity only, about 200 ms card slide, one pulse on the tapped answer, 600 ms meter fill, one star burst on A2+ results. Nothing loops. With reduced motion on, everything appears instantly. No emoji, no sound, no typed-out text. Focus moves to each new question.
- English only: `level-test-i18n.ts` loses Hindi and Bengali; the two test pages close in step 8.
- The prerendered short answer stays above the test.
- Small print on every result: "Your band is a rough level, not a certificate. There is no charge for the consultation or the voice-note review."
- **Done when:** all four result screens and the "Not right now" path work by touch and keyboard at 360 px, and the WhatsApp text matches the doc.

### 6. Guides and blogs
Files: `src/lib/blog.ts`, `src/content/blog/*`, `content/pages/*`, `guide-pages.ts`, `guides.ts`, `answer-route.ts`, `join-faq.ts`, `needs*.ts`, `compare.ts`, `preview-text.ts`.
- Use the strategy doc's five actions: noindex, rewrite first, keep and update, re-angle, redirect.
- Every article ends with one box: two sentences on the matching course, **Book a consultation** with its subtitle, "or ask on WhatsApp".
- Remove the "How do I join? WhatsApp" answer repeated on every page.
- Never shrink a page: a rewrite is at least as long as before.
- **Done when:** the rewrite-first pages carry the new facts.

### 7. City and state pages
Files: `src/lib/cities.ts`, `states.ts`, `regional-*.ts`, `CityGuide.tsx`, `RegionalPages.tsx`, `content/pages/kolkata.ts`.
- Keep the 7 wave-1 cities (Kolkata, Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Chennai), rewritten for work, with no price in titles.
- `/spoken-english-classes-delhi` → Delhi NCR redirect.
- Noindex the state pages plus Patna, Lucknow, Jaipur and Ahmedabad.
- Kolkata page rebuilt to its 11 blocks; office hours and photos stay hidden until filled in `proof-media.ts`. 18+, no certificate line, no homemaker timing.
- Other city pages: "Our office is in Kolkata; all classes are live online."
- **Done when:** no price in any city title.

### 8. Closed and medium pages
Files: Hindi and Bengali guides, the Hindi and Bengali tests, beginners, homemakers. (The Basic, Hindi and Bengali course routes and `medium-courses.ts` were already replaced by redirects in step 1.)
- One shared "This course has closed" page: noindex, still crawlable, links to the level check. "Existing learners finish as promised." Also used for the old Basic addresses if the one-month lead check says so.
- Out of the sitemap, the llms files and every internal link. Kept live for at least 3 months.
- `child-protection.tsx` shortened to an 18+ policy; "15+" becomes 18+ everywhere.
- **Done when:** none appear in the sitemap.

### 9. Abroad (done in step 1)
Files: `src/lib/intl-fees.ts`, `country.ts`, `CountryAuto.tsx`, `FeeText.tsx`, the `/eu` link.
- Remove the foreign price list and local-currency swaps. India only, rupees only. `FeeText` becomes plain text.
- **Done when:** no foreign currency on any page.

### 10. AI files and structured data
Files: `src/lib/llms.ts`, ChatGPT action files in `public/`, JSON-LD in `seo.ts`, `site-head.ts`, `public/robots.txt`.
- The fact block word for word, the four courses with fees and links, who it is not for, one "how to start" link. No "low cost", "daily" or foreign prices.
- JSON-LD: EducationalOrganization with the Kolkata PostalAddress; one Course per course with a rupee offer and schedule; ItemList; FAQ markup only where the FAQ is visible. No self-hosted star ratings.
- robots.txt allows Googlebot, Bingbot, OAI-SearchBot and PerplexityBot, and never blocks a noindexed page.
- **Done when:** llms.txt reads as the fact block plus course facts.

### 11. Legal pages
File: `src/content/legal.ts`.
- "Free consultation" becomes "live course consultation (no charge)". Every legal promise stays intact.
- **Done when:** terms and privacy use the new names.

### 12. Check and publish
- All checks reach zero or only allow-listed lines.
- Read on a phone: homepage, each course page, the fees page, the consultation page, all four level-test results, Bolo, the two most-visited posts.
- Open one pull request to main. After you merge: request re-indexing in Search Console and Bing, update the Google Business Profile and listings (manual; a checklist is in the PR).

## What you need to supply (blocks stay hidden until then)

Fill in `src/lib/proof-media.ts` or send the files:

1. 45-second teacher video (homepage hero) and the 60–90 second founder video for Kolkata.
2. 60-second class clip.
3. Teacher photos, names and one line each.
4. 3–4 learner stories with role, problem and result (with permission); 2–3 from Kolkata.
5. Office photo with the sign, office hours, nearest landmark.
6. A 1200 × 630 og:image of a teacher.

## Risks to watch while building

- `seo.ts` (3,061 lines) and `llms.ts` (1,995) hold most hits. Each hit is read in context; nothing is blind-replaced.
- Shrinking pages loses rankings: compare word counts before and after for every kept page.
- `routeTree.gen.ts` is generated. New routes are added as files and the generator rebuilds it.
- FAQ markup must match visible text word for word, or the SEO audit fails.

## Update, 23 December 2026: Basic Spoken English is back

- Basic Spoken English returns at ₹1,199/month: 2 live classes a week, 90 minutes each, explained in Hindi or Bengali. One page, `/course-spoken-english`, with a section per language (`#hindi`, `#bengali`). The old Hindi and Bengali addresses redirect there.
- Communication Fundamentals is ₹1,399/month: 3 live classes a week, 60 minutes each, 12 a month.
- This replaces "not for complete beginners" and the level test's "not yet" result: a score of 0–2 now points to Basic. The wording check no longer bans the course name.
- The example month and its forecast live in `src/lib/month-plan.ts`; the speaking-time estimate is the one already published (8–10 minutes an hour).
