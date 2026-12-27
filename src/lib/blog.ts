/**
 * The blog's source of truth.
 *
 * What was broken
 * ---------------
 * The five posts existed only as an inline array in `src/routes/blog.tsx`, with
 * a title, an excerpt, a tag and an image. There was no `slug`, so no article
 * URL existed; `/blog` rendered the five titles as unlinked `<h3>` elements.
 * Nothing was in the sitemap, and the `Blog` JSON-LD emitted `blogPost` entries
 * with a `headline` but no `url` and no date — which makes them ineligible for
 * anything at all. The blog was five headlines with nowhere to go.
 *
 * Everything a `BlogPosting` needs now lives here, and `ALL_PATHS` in
 * `src/lib/seo.ts` derives the article URLs from it, so the routes, the
 * prerendered HTML, the sitemap, llms.txt and the Markdown mirrors are all
 * generated from this one array and cannot drift apart.
 *
 * Kept free of Vite-only imports (image `src` is an `IMG` key, not an import)
 * so `scripts/prerender.mjs` can read it — the same constraint `seo.ts` is
 * under, for the same reason.
 */

import { withJoinFaq } from "@/lib/join-faq";
import { isNoindex } from "@/lib/noindex";

export type BlogPost = {
  /** URL segment: /blog/<slug>. */
  slug: string;
  /** On-page H1 — may run longer than the <title>. */
  title: string;
  /** <title> for the article page, ≤58 chars. */
  seoTitle: string;
  /** Meta description, 150–158 chars. */
  description: string;
  /** Card text on /blog. */
  excerpt: string;
  tag: string;
  /** Key into `IMG` in src/lib/images.ts. Resolved at render time. */
  img: string;
  imgAlt: string;
  author: string;
  /** ISO date. Required by BlogPosting; without it nothing is eligible. */
  datePublished: string;
  dateModified: string;
  /** Minutes, for `timeRequired`. */
  readingTime: number;
  wordCount: number;
  /** In-body and footer links to the courses the article is actually about. */
  relatedCourses: string[];
  /** Article-specific meta keywords. India-market + CONSULTATION_KEYWORDS are merged in `buildHead`. */
  keywords?: string[];
  /** One-line snippet box under the H1. */
  shortAnswer?: string;
  /** Visible + FAQPage JSON-LD. */
  faqs?: { q: string; a: string }[];
  /** HowTo JSON-LD for phrase / template posts. */
  howTo?: { name: string; description: string; steps: string[]; totalTime?: string };
  /**
   * Primary sources for the numbers in the article. Shown under the article and
   * emitted as BlogPosting `citation`, so a reader (or an AI answer) can check
   * every figure. Full log: research_notes/market-research-serious-learners-nov-2026.md.
   */
  sources?: { name: string; url: string }[];
};

const SRC = {
  cambridgeHours: {
    name: "Cambridge English: Guided learning hours",
    url: "https://support.cambridgeenglish.org/hc/en-gb/articles/202838506-Guided-learning-hours",
  },
  moocPivot: {
    name: "Reich & Ruipérez-Valiente, “The MOOC pivot”, Science (2019)",
    url: "https://tsl.mit.edu/research/the-mooc-pivot/",
  },
  moocIntent: {
    name: "Reich, “MOOC completion and retention in the context of student intent”, EDUCAUSE Review (2014)",
    url: "https://er.educause.edu/articles/2014/12/mooc-completion-and-retention-in-the-context-of-student-intent",
  },
  niti: {
    name: "NITI Aayog: Expanding Quality Higher Education through States and State Public Universities (2025)",
    url: "https://niti.gov.in/sites/default/files/2025-02/Expanding-Quality-Higher-Education-through-SPUs.pdf",
  },
  ets: {
    name: "ETS: English and AI: India’s career formula (TOEIC Global English Skills Report, 2026)",
    url: "https://www.ets.org/insights-and-perspectives/english-and-ai-india-career-formula.html",
  },
  bcIndia: {
    name: "British Council India: Programmes and pricing",
    url: "https://www.britishcouncil.in/english/adults/classes/programmes-pricing",
  },
  aiSpeaking: {
    name: "Frontiers in Psychology (2025): AI and human-facilitated speaking practice",
    url: "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2025.1745942/full",
  },
} as const;

/**
 * Course-decision guides (26 Nov 2026). Each answers "which course should I
 * take?" for one high-intent search, says who should not join, and ends with
 * the five facts to send on WhatsApp. Research and sources:
 * research_notes/market-research-serious-learners-nov-2026.md.
 */
const DECISION_POSTS: BlogPost[] = [
  {
    slug: "is-a-spoken-english-course-worth-it",
    title: "Is a Spoken English Course Worth It? 7 Checks Before You Pay",
    seoTitle: "Is a Spoken English Course Worth It? 7-Point Check",
    description:
      "Seven checks before you pay for a spoken English course: one goal, 3 fixed classes a week, practice between them, the months and the fee. Who should wait.",
    excerpt:
      "Whether a course pays off depends on the hours you can give it. Seven checks to run before paying anyone, with each course's monthly fee.",
    tag: "Guides",
    img: "womanLaptop",
    imgAlt: "Adult learner planning a weekly study schedule on a laptop",
    author: "Sunanda Dey",
    datePublished: "2026-11-26",
    dateModified: "2026-12-27",
    readingTime: 3,
    wordCount: 576,
    relatedCourses: [
      "/course-communication-fundamentals",
      "/course-intermediate-english",
      "/course-interactive-speaking",
      "/course-gdpi-preparation",
    ],
    keywords: [
      "is spoken english course worth it",
      "should i join spoken english class",
      "spoken english course fees india",
      "spoken english course duration",
      "how many hours to learn english speaking",
    ],
    shortAnswer:
      "It is worth it if you have one clear goal, can attend 3 fixed live classes a week for months, practise 15–20 minutes between classes, and can pay month by month (from ₹1,199/month here, inclusive of taxes). If three of the seven checks fail, wait.",
    sources: [SRC.niti, SRC.ets, SRC.cambridgeHours],
    faqs: [
      {
        q: "Is a spoken English course worth the money?",
        a: "Yes, if you have one clear goal, can attend 3 fixed live classes a week for months, and practise in between. Cambridge English estimates about 180–200 guided hours to reach A2 and 350–400 for B1, so the hours you put in matter more than the brand.",
      },
      {
        q: "How much does a full course cost at Learn With Smile?",
        a: "Inclusive of taxes and paid monthly: Basic Spoken English ₹1,199/month (3-month course of 36 live sessions), Communication Fundamentals ₹1,399/month (3-month course of 36 live sessions, extendable), Intermediate English Communication ₹1,999/month (4-month course of 48 live sessions), Interactive Speaking ₹1,599/month (3-month course of 36 live sessions), and GDPI & Interview Preparation ₹4,999 once for 13 classes in 4 weeks. No EMI or auto-debit.",
      },
      {
        q: "Who should not join a spoken English course yet?",
        a: "Anyone who cannot attend 3 fixed live classes a week, anyone expecting fluency in a month, and anyone who has never practised on their own. Record yourself for 2 minutes, three times a week, for 3–4 weeks first; if you keep it up, you are ready.",
      },
    ],
  },
  {
    slug: "english-fluency-course-which-level",
    title: "English Fluency Course: Which Level Do You Need?",
    seoTitle: "English Fluency Course: Which Level Do You Need?",
    description:
      "Fluency courses cover four problems. Find yours in a minute and match it to one course: building sentences, accuracy, freezing or interviews. With fees.",
    excerpt:
      "“Fluency course” covers four different problems. Find yours in a minute and buy one course instead of three.",
    tag: "Guides",
    img: "speaking",
    imgAlt: "Adult learner speaking during a live online English class",
    author: "Sunanda Dey",
    datePublished: "2026-11-26",
    dateModified: "2026-12-27",
    readingTime: 3,
    wordCount: 592,
    relatedCourses: [
      "/course-communication-fundamentals",
      "/course-intermediate-english",
      "/course-interactive-speaking",
    ],
    keywords: [
      "english speaking fluency course",
      "english fluency course",
      "fluent english speaking course",
      "professional english speaking course",
      "which english course should i take",
    ],
    shortAnswer:
      "First sentences, from Hindi or Bengali: Basic Spoken English (₹1,199/month, 36 sessions, 3 × 70 min a week). Understand but can't build sentences yet: Communication Fundamentals (₹1,399/month, 36 sessions, 3 × 70 min a week, starting with a brush-up). Errors and fillers: Intermediate English Communication (₹1,999/month, 48 sessions, 3 × 70 min a week). Know it but freeze: Interactive Speaking (₹1,599/month, 36 sessions, 3 × 70 min a week). Only interviews go wrong: GDPI & Interview Preparation (₹4,999, 13 classes in 4 weeks).",
    sources: [SRC.cambridgeHours],
    faqs: [
      {
        q: "Which English fluency course should I take?",
        a: "Match it to your gap. If you can't introduce yourself for 30 seconds, take Communication Fundamentals, which starts with a brush-up of the basics. If you speak with errors and fillers, take Intermediate English Communication. If you know the English and freeze in meetings or calls, take Interactive Speaking. If only interviews go wrong and the interview is near, take GDPI & Interview Preparation.",
      },
      {
        q: "What is the difference between fluency and accuracy?",
        a: "Fluency is how smoothly you keep talking. Accuracy is how correct the English is. Many professionals write correct emails and go quiet in meetings; that is a speaking-practice gap, and another grammar course will not fix it.",
      },
      {
        q: "Can I become fluent in English in 30 days?",
        a: "No. Cambridge English estimates about 180–200 guided hours to reach A2 and 350–400 for B1. In 30 days you can cut hesitation if you already know some English.",
      },
    ],
  },
  {
    slug: "online-english-tutor-vs-group-class",
    title: "Online English Tutor or Small Group Class: Which Should You Pay For?",
    seoTitle: "Online English Tutor vs Small Group Class (India)",
    description:
      "1:1 online English tutor or a small live group? What each gives you, when a tutor is the better buy, why headcount matters, and which course fits your level.",
    excerpt:
      "A tutor gives you more speaking time. A small group gives you a plan and an audience. Work out which you need before paying for either.",
    tag: "Guides",
    img: "groupClass",
    imgAlt: "Small group of adults in a live online English class",
    author: "Sunanda Dey",
    datePublished: "2026-11-26",
    dateModified: "2026-12-27",
    readingTime: 2,
    wordCount: 382,
    relatedCourses: ["/course-interactive-speaking", "/course-communication-fundamentals"],
    keywords: [
      "english tutor online",
      "online english tutor india",
      "online english classes for learners",
      "1 on 1 english tutor vs group class",
      "small batch english class online",
    ],
    shortAnswer:
      "Choose a 1:1 tutor for accent work, a changing timetable or a conversation partner. Choose a small live group (about 6) if you freeze when people listen or want a plan with an end date.",
    faqs: [
      {
        q: "Is a 1:1 English tutor better than a group class?",
        a: "Not always. A tutor gives you more speaking time but only one listener. If you freeze in meetings, calls or interviews, speaking in front of a small group is closer to the real thing. Ask any provider for the usual headcount as a number.",
      },
      {
        q: "Does Learn With Smile offer 1:1 tutoring?",
        a: "No. Every class is a live batch of about 6 adults with the same teacher. If you need 1:1 lessons, a tutor marketplace suits you better.",
      },
    ],
  },
  {
    slug: "self-paced-english-course-vs-live-class",
    title: "Coursera, Udemy, a Book or a Live Class: Which English Course Fits You?",
    seoTitle: "Coursera, Udemy or a Live English Class? How to Choose",
    description:
      "Books, recorded courses (Coursera, Udemy), big-brand live courses and small batches train different things. Costs, completion data, and which suits you.",
    excerpt:
      "Books and videos teach you what to say. Speaking to someone who corrects you teaches you to say it. What each format trains, and how many people finish.",
    tag: "Guides",
    img: "studentLaptop",
    imgAlt: "Learner comparing an online English course with a live class",
    author: "Sunanda Dey",
    datePublished: "2026-11-26",
    dateModified: "2026-12-27",
    readingTime: 3,
    wordCount: 547,
    relatedCourses: ["/course-communication-fundamentals", "/course-interactive-speaking"],
    keywords: [
      "best english speaking course online",
      "coursera english speaking course",
      "udemy english speaking course",
      "british council english speaking course",
      "rapidex english speaking course",
      "self paced vs live english class",
    ],
    shortAnswer:
      "Use a book or recorded course to learn patterns and words, and a live class to speak and get corrected. In Harvard and MIT's edX data, 52% of people who registered never opened the course, so self-paced works best if you are already disciplined.",
    sources: [SRC.moocPivot, SRC.moocIntent, SRC.bcIndia, SRC.aiSpeaking],
    faqs: [
      {
        q: "Is a Coursera or Udemy course enough to speak English fluently?",
        a: "They are good for learning rules and phrases at your own pace, but they cannot hear or correct you. If you understand English and freeze when speaking, you need live practice with someone listening.",
      },
      {
        q: "Is the Rapidex English Speaking Course book enough?",
        a: "It is a low-priced, useful source of sentence patterns, especially for Hindi speakers. A book cannot make you speak aloud or correct you, so pair it with regular speaking practice or a live class.",
      },
    ],
  },
  {
    slug: "public-speaking-course-or-spoken-english-course",
    title: "Public Speaking Course or Spoken English Course: Which Do You Need?",
    seoTitle: "Public Speaking Course or Spoken English Course?",
    description:
      "Could you give the talk in Hindi or Bengali? Then English is the gap, not the stage. How to tell, and which fits: a public speaking or spoken English course.",
    excerpt: "One question decides it: could you give the same talk in your first language?",
    tag: "Guides",
    img: "presentation",
    imgAlt: "Professional presenting to colleagues in a meeting",
    author: "Sunanda Dey",
    datePublished: "2026-11-26",
    dateModified: "2026-12-27",
    readingTime: 2,
    wordCount: 477,
    relatedCourses: ["/course-interactive-speaking", "/course-intermediate-english"],
    keywords: [
      "public speaking course",
      "public speaking course online",
      "public speaking course online india",
      "public speaking vs spoken english",
      "english for presentations course",
    ],
    shortAnswer:
      "If you could give the talk confidently in your first language, English under pressure is the gap: take a spoken English course (Interactive Speaking covers presentations and Q&A). If you would freeze in any language, try a public speaking course or club.",
    faqs: [
      {
        q: "I freeze only when people ask questions. Which course is that?",
        a: "Usually spoken English, because questions cannot be memorised. Interactive Speaking practises presentations with questions from the batch: 36 sessions, 3 live classes a week, ₹1,599/month, 36 sessions in 3 months.",
      },
      {
        q: "Do I need a public speaking course or a spoken English course?",
        a: "Ask whether you could give the same talk confidently in Hindi, Bengali or your first language. If yes, take a spoken English course. If you would freeze in any language, a public speaking course or club fits better.",
      },
      {
        q: "Does Learn With Smile teach public speaking?",
        a: "Not as a separate course. Presentations with Q&A are part of Interactive Speaking (36 sessions in 3 months, ₹1,599/month, inclusive of taxes), and Intermediate English Communication ends with a 2–3 minute presentation.",
      },
    ],
  },
];

/**
 * Buyer questions with no page of their own (24 December 2026 lead audit,
 * LEAD-AUDIT-DEC-2026.md). One question per post, one course per answer.
 */
const LEAD_POSTS: BlogPost[] = [
  {
    slug: "i-understand-english-but-cannot-speak",
    title: "I Understand English but I Cannot Speak It: What Is Missing and How to Fix It",
    seoTitle: "I Understand English but Cannot Speak: How to Fix It",
    description:
      "You read and follow English but the sentence will not come out. Why it happens, a two-minute test to find your gap, what to practise, and which class fits.",
    excerpt:
      "Reading builds recognition. Speaking needs recall. A two-minute test shows which of three gaps is yours, and what to do about each.",
    tag: "Spoken English",
    img: "womanLaptop",
    imgAlt: "Adult learner speaking during a live online English class",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-27",
    readingTime: 3,
    wordCount: 688,
    relatedCourses: [
      "/course-communication-fundamentals",
      "/course-interactive-speaking",
      "/course-spoken-english",
    ],
    keywords: [
      "i understand english but cannot speak",
      "can understand english but not speak",
      "why can i not speak english fluently",
      "english samajh aati hai par bol nahi pata",
    ],
    shortAnswer:
      "Understanding is recognition; speaking is recall while someone waits. They are separate skills, and school mostly trained the first. To fix it, say short sentences aloud, have someone correct them, and repeat them corrected. If you cannot finish a sentence, start with a course that rebuilds the basics. If you can, but freeze in front of people, you need pressure practice, not more grammar.",
    faqs: [
      {
        q: "Why can I understand English but not speak it?",
        a: "Because understanding only asks you to recognise a word someone else chose. Speaking asks you to find the word, put it in order and say it within a second or two. Most Indian schools test reading and writing, so the second skill was never practised.",
      },
      {
        q: "Will more grammar or vocabulary help me speak?",
        a: "Only if you cannot build the sentence at all. If you can write the sentence but cannot say it, you have the grammar already. What is missing is saying it aloud, being corrected and saying it again.",
      },
      {
        q: "Main English samajh leta hoon par bol nahi pata. Kaunsa course sahi hai?",
        a: "Agar aap simple English samajh lete hain, to Communication Fundamentals: hafte mein 3 live class, 70 minute each, ₹1,399/month, tax included. Agar ek poora sentence bhi mushkil hai aur Hindi ya Bengali mein samajhna hai, to Basic Spoken English: hafte mein 3 class, 70 minute each, ₹1,199/month.",
      },
      {
        q: "How long does it take to start speaking?",
        a: "Communication Fundamentals is a 3-month course of 36 live sessions and Basic Spoken English a 3-month course of 36 live sessions; both can be extended. How fast you change depends on how many minutes you speak and get corrected. Nobody can promise a date.",
      },
    ],
  },
  {
    slug: "how-to-stop-translating-in-your-head",
    title: "How to Stop Translating from Hindi or Bengali in Your Head",
    seoTitle: "How to Stop Translating in Your Head Before Speaking",
    description:
      "Why you translate from Hindi or Bengali before you speak, the word-order trap behind most broken sentences, and four drills that make English come first.",
    excerpt:
      "Hindi and Bengali put the action last. English puts it in the middle. That one difference causes most of the pauses.",
    tag: "Spoken English",
    img: "manStudying",
    imgAlt: "Adult learner practising English sentences aloud",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-27",
    readingTime: 2,
    wordCount: 454,
    relatedCourses: [
      "/course-spoken-english",
      "/course-communication-fundamentals",
      "/course-interactive-speaking",
    ],
    keywords: [
      "how to stop translating in your head",
      "how to think in english",
      "hindi to english translation while speaking",
      "bengali to english sentence order",
    ],
    shortAnswer:
      "You translate because you plan the whole sentence in Hindi or Bengali, where the verb comes last, and then have to rebuild it for English, where the verb comes second. Stop planning whole sentences. Start with who and the action (“I need…”, “She called…”), then add the rest. Learn phrases as one piece, and keep sentences short until the order is automatic.",
    faqs: [
      {
        q: "Is it bad to translate from Hindi or Bengali when speaking English?",
        a: "It is normal at first and becomes a problem when it slows every sentence. The cure is not to ban your language. It is to practise a small set of English patterns until they come without planning.",
      },
      {
        q: "How do I start thinking in English?",
        a: "Start small. Name what you are doing as you do it: “I am making tea. The water is hot.” Use short sentences you already know. Thinking in English grows from saying simple English often, not from trying to think harder.",
      },
      {
        q: "Should my teacher speak only English?",
        a: "It depends on your level. If you cannot build a sentence yet, an explanation in Hindi or Bengali saves time, as long as you then say the sentence in English. Once simple sentences come easily, a class in English is better. Basic Spoken English is explained in Hindi or Bengali; our other courses are taught in English.",
      },
    ],
  },
  {
    slug: "basic-spoken-english-or-communication-fundamentals",
    title: "Basic Spoken English or Communication Fundamentals: Which Should You Start With?",
    seoTitle: "Basic Spoken English or Fundamentals: Which First?",
    description:
      "Two starting courses, one decision. Compare class language, fee and sessions, then answer three questions to see which one fits you, or neither.",
    excerpt:
      "Both are 36 live sessions in 3 months. The difference is the language of the explanation and what you can already do.",
    tag: "Guides",
    img: "groupClass",
    imgAlt: "Small group of adult learners in a spoken English class",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-27",
    readingTime: 2,
    wordCount: 415,
    relatedCourses: ["/course-spoken-english", "/course-communication-fundamentals"],
    keywords: [
      "basic spoken english course",
      "communication fundamentals course",
      "spoken english course for starters",
      "which spoken english course should i join first",
    ],
    shortAnswer:
      "Start with Basic Spoken English (₹1,199/month, 36 sessions, 3 × 70 minutes a week) if you cannot make simple sentences yet and want explanations in Hindi or Bengali. Start with Communication Fundamentals (₹1,399/month, 36 sessions, 3 × 70 minutes a week) if you read and understand simple English but cannot say it. Both take 42 live hours in 3 months, with about 6 learners and the same teacher.",
    faqs: [
      {
        q: "Is Basic Spoken English easier than Communication Fundamentals?",
        a: "It starts earlier. Basic begins with first sentences and is explained in Hindi or Bengali. Communication Fundamentals begins with a brush-up of the basics and is taught in English, with Hindi or Bengali help when you are stuck.",
      },
      {
        q: "Can I move from Basic to Fundamentals?",
        a: "Yes, that is the usual next step after the 3-month Basic course. Fees are paid one month at a time, so there is nothing to transfer or cancel.",
      },
      {
        q: "Which one has more class time?",
        a: "The same. Both are 36 live sessions of 70 minutes in 3 months, which is 42 live hours.",
      },
      {
        q: "What if I choose the wrong one?",
        a: "A teacher hears you speak in the course consultation before you pay, so the choice is not a guess. There is no charge for the consultation, and it is not a class.",
      },
    ],
  },
  {
    slug: "job-change-interview-english",
    title: "English for a Job-Change Interview: Seven Answers to Prepare",
    seoTitle: "Job-Change Interview English: 7 Answers to Prepare",
    description:
      "Changing jobs in India? Prepare seven spoken answers: why you are leaving, notice period, salary, a gap, a conflict, your project and your questions to them.",
    excerpt:
      "You already have experience. The interview tests whether you can say it clearly in English. Seven answers, with lines you can adapt.",
    tag: "Interview English",
    img: "manOffice",
    imgAlt: "Working professional preparing for a job interview in English",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-27",
    readingTime: 3,
    wordCount: 601,
    relatedCourses: [
      "/course-gdpi-preparation",
      "/course-interactive-speaking",
      "/course-intermediate-english",
    ],
    keywords: [
      "job change interview questions and answers in english",
      "reason for job change answer",
      "notice period answer in interview",
      "salary expectation answer in english",
      "interview english for experienced professionals",
    ],
    shortAnswer:
      "For a job-change interview, prepare seven spoken answers: your introduction, why you are leaving, your notice period, your salary expectation, one project with a result, one conflict, and two questions to ask them. Keep each under a minute, use true facts from your own work, and say them aloud until you can change the wording without losing the point.",
    faqs: [
      {
        q: "What is the best answer for “Why are you leaving your current job?”",
        a: "Give one forward-looking reason in two sentences and do not criticise your employer. For example: “I have handled the same process for three years. I want to work directly with clients, and this role does that.” It must be true, because the next question will test it.",
      },
      {
        q: "How do I talk about salary in English without sounding rude?",
        a: "State a range, say what it is based on, and stop talking. “Based on my experience and this role, I am looking at X to Y. I am happy to discuss the full structure.” Silence after that sentence is fine.",
      },
      {
        q: "I speak English at work but freeze in interviews. What should I do?",
        a: "Practise the real questions aloud with someone who interrupts and asks follow-ups. If your interview is within about a month, GDPI & Interview Preparation is 13 live classes in 4 weeks with recorded mock interviews, ₹4,999. With more time, Interactive Speaking is ₹1,599 a month.",
      },
      {
        q: "How long before the interview should I start?",
        a: "Four weeks gives time to prepare, speak, hear yourself and correct it. If full sentences are still hard, start earlier with a monthly course, because an interview course cannot rebuild the basics.",
      },
    ],
  },
  {
    slug: "hr-round-questions-and-answers-in-english",
    title: "HR Round Questions in English: 10 Answers You Can Say, Not Just Read",
    seoTitle: "HR Round Questions and Answers in English: 10 to Practise",
    description:
      "Ten HR round questions for freshers and early-career candidates in India, what each one is really asking, and a short spoken answer to adapt for each.",
    excerpt:
      "What HR is really asking in ten common questions, a short line to adapt for each, and how to stop sounding memorised.",
    tag: "Interview English",
    img: "campus",
    imgAlt: "Final-year students preparing for campus placement interviews",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    readingTime: 3,
    wordCount: 580,
    relatedCourses: [
      "/course-gdpi-preparation",
      "/course-interactive-speaking",
      "/course-communication-fundamentals",
    ],
    keywords: [
      "hr round questions and answers in english",
      "hr interview questions for freshers",
      "hr interview answers in simple english",
      "strengths and weaknesses answer in english",
    ],
    shortAnswer:
      "The HR round checks whether you are clear, honest and likely to stay. Answer in two or three short sentences: the answer first, then one true example. Prepare your introduction, a strength with proof, a weakness you are working on, why this company, relocation or shifts, and one question for them. Practise aloud with follow-up questions, not from a script.",
    faqs: [
      {
        q: "What questions are asked in an HR round?",
        a: "Usually your introduction, strengths and weaknesses, why this company, where you see yourself, relocation, shifts or notice, a difficulty you handled, salary, and whether you have any questions.",
      },
      {
        q: "Can I answer the HR round in simple English?",
        a: "Yes. Short, correct sentences are easier to follow than long ones with difficult words. HR needs to understand you the first time.",
      },
      {
        q: "What if I do not understand the question?",
        a: "Ask once, politely: “Could you repeat that, please?” or “Do you mean my final-year project?” That is normal in any interview. Guessing and answering a different question is worse.",
      },
      {
        q: "Is there a class for HR round practice?",
        a: "Yes. GDPI & Interview Preparation is 13 live classes in 4 weeks: 4 private and 9 in a group, with HR rounds and recorded mock interviews, ₹4,999 inclusive of taxes. It suits people who already speak in full sentences. We do not promise a job.",
      },
    ],
  },
  {
    slug: "how-to-speak-in-a-group-discussion",
    title: "How to Speak in a Group Discussion: Entry Lines, Phrases and Practice",
    seoTitle: "How to Speak in a Group Discussion: Phrases to Use",
    description:
      "Enter a group discussion without shouting: entry lines, phrases to add, disagree and summarise, what to do if you go blank, and how to practise before a GD.",
    excerpt:
      "You do not need to speak first or most. You need to enter, add one point, and bring the group back. Here are the lines.",
    tag: "Interview English",
    img: "team",
    imgAlt: "Group of candidates in a discussion around a table",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    readingTime: 3,
    wordCount: 501,
    relatedCourses: ["/course-gdpi-preparation", "/course-interactive-speaking"],
    keywords: [
      "how to speak in group discussion",
      "group discussion phrases",
      "gd phrases for placement",
      "how to start a group discussion",
      "group discussion tips in english",
    ],
    shortAnswer:
      "In a group discussion, enter with a short link to what someone just said, add one point with one reason, and stop. Three or four clear entries are better than one long speech. Learn a few fixed phrases for entering, adding, disagreeing and summarising, so your attention stays on the idea. Practise with other people: a GD cannot be practised alone.",
    faqs: [
      {
        q: "How do I enter a group discussion when everyone is talking?",
        a: "Wait for the end of a sentence, use the speaker’s name or idea, and start at once: “Riya’s point about cost is right, and there is one more reason.” Linking to the last speaker is accepted more easily than starting a new subject.",
      },
      {
        q: "Should I start the group discussion?",
        a: "Only if you have a clear first line, such as a definition or a way to divide the topic. Starting with nothing to say is worse than entering third with a good point.",
      },
      {
        q: "What if I go blank in a GD?",
        a: "Use a listening line. “Can I check one thing? Are we talking about cities or the whole country?” It is useful to the group and gives you time to think.",
      },
      {
        q: "How can I practise group discussion in English?",
        a: "With a group, a topic and a timer. GDPI & Interview Preparation includes group rounds in batches of 6 to 8, ₹4,999 for 13 classes in 4 weeks. Interactive Speaking practises discussions and debates each month, ₹1,599/month.",
      },
    ],
  },
  {
    slug: "english-for-parent-teacher-meetings",
    title: "English for a Parent-Teacher Meeting: What to Say to the Teacher",
    seoTitle: "Parent-Teacher Meeting English: What to Say",
    description:
      "Sentences for a school PTM in simple English: greet the teacher, ask about marks and behaviour, ask for help, explain a problem at home, and end the meeting.",
    excerpt:
      "Ten minutes, one teacher, a few questions. Simple sentences to ask about marks, behaviour and homework, and what to say when you do not follow.",
    tag: "Spoken English",
    img: "womanLaptop",
    imgAlt: "Adult learner preparing English sentences before a school meeting",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-27",
    readingTime: 2,
    wordCount: 414,
    relatedCourses: ["/course-spoken-english", "/course-communication-fundamentals"],
    keywords: [
      "english for parent teacher meeting",
      "ptm conversation in english",
      "what to say in parent teacher meeting",
      "how to talk to teacher in english as a parent",
    ],
    shortAnswer:
      "Prepare three questions and say them in short sentences: “How is she doing in maths?”, “Is he attentive in class?”, “What should we practise at home?” If you do not follow the answer, ask “Could you please say that again slowly?” Before you leave, repeat what you agreed: “So we will practise tables for two weeks and meet again.”",
    faqs: [
      {
        q: "What should a parent ask in a PTM?",
        a: "Ask about progress, behaviour and the next step. For example: “How is she doing in maths?”, “Does he take part in class?” and “What is one thing we can work on at home?” Three questions are usually enough for a short meeting.",
      },
      {
        q: "Can I speak Hindi or Bengali in a parent-teacher meeting?",
        a: "Yes, if the teacher speaks it too. You are there for your child, and being understood comes first. You can also begin in English and say, “May I explain this part in Hindi?”",
      },
      {
        q: "Which course helps parents who want to speak English at school meetings?",
        a: "If simple sentences are hard, Basic Spoken English: 36 sessions, 3 live classes a week of 70 minutes, explained in Hindi or Bengali, ₹1,199/month. If you understand English and cannot say it, Communication Fundamentals: 36 sessions, 3 classes a week of 70 minutes, ₹1,399/month. Classes are for learners aged 16 and above, so this is for parents and not for young children.",
      },
    ],
  },
  {
    slug: "english-for-shop-owners-and-small-business",
    title: "English for Shop Owners and Small Businesses: Talking to Customers",
    seoTitle: "English for Shop Owners: Talking to Customers",
    description:
      "Simple English for shop owners, sellers and small businesses in India: greet, explain a product, talk about price, handle a complaint and close an order.",
    excerpt:
      "Six moments that happen in every shop, with short English lines for each, and a practice plan using your own products.",
    tag: "Spoken English",
    img: "business",
    imgAlt: "Small business conversation between two people",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-27",
    readingTime: 2,
    wordCount: 391,
    relatedCourses: [
      "/course-spoken-english",
      "/course-communication-fundamentals",
      "/course-interactive-speaking",
    ],
    keywords: [
      "english for shopkeepers",
      "english for small business owners india",
      "how to talk to customers in english",
      "english sentences for customer dealing",
      "salesman customer conversation in english",
    ],
    shortAnswer:
      "Learn six short exchanges: greeting, asking what the customer needs, explaining one product, stating the price, handling a complaint and closing the order. Use the words for your own products first. “This one is cotton. It’s ₹650. Would you like to see another colour?” is enough English to make a sale.",
    faqs: [
      {
        q: "What English does a shopkeeper need?",
        a: "Enough to greet, ask what the customer wants, describe your products, say prices clearly and solve a problem. Start with the 20 items you sell most. Numbers matter a lot, so practise fifteen and fifty until nobody mishears you.",
      },
      {
        q: "How do I say no to a discount in English?",
        a: "Be polite and give another choice: “Sorry, this is a fixed price. I can show you something similar for ₹500.” You do not need a long explanation.",
      },
      {
        q: "Is there a course for people who run a shop or business?",
        a: "We have no separate course for shops. Basic Spoken English (₹1,199/month, 36 sessions, 3 classes a week of 70 minutes) covers shopping, prices, requests and phone calls, explained in Hindi or Bengali. If you already speak and need client calls and meetings, Interactive Speaking is ₹1,599/month.",
      },
    ],
  },
  {
    slug: "recorded-video-interview-in-english",
    title: "Recorded Video Interview in English: How to Speak to a Camera",
    seoTitle: "Recorded Video Interview in English: How to Speak",
    description:
      "No interviewer, a timer and a camera. How to plan a recorded interview answer in 30 seconds, speak clearly, recover from a mistake and practise at home.",
    excerpt:
      "Nobody nods, nobody helps, and the clock is on screen. A way to plan, speak and recover when the interview is recorded.",
    tag: "Interview English",
    img: "manStudying",
    imgAlt: "Candidate practising a recorded interview answer on a laptop",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    readingTime: 2,
    wordCount: 468,
    relatedCourses: ["/course-gdpi-preparation", "/course-interactive-speaking"],
    keywords: [
      "recorded video interview tips in english",
      "one way video interview questions",
      "ai interview english practice",
      "how to speak in video interview for freshers",
    ],
    shortAnswer:
      "In a recorded interview, use the preparation time to write three words, not sentences. Say the answer first, give one example, and finish before the timer ends. Look at the camera, speak a little slower than usual, and if you make a mistake, say “Let me say that again” and carry on. Practise with your phone and a timer until 60 seconds feels normal.",
    faqs: [
      {
        q: "Should I read my answer from the screen?",
        a: "No. Your eyes move and your voice goes flat, and one follow-up question will show it. Keep three words on paper beside the camera and build the sentence as you speak.",
      },
      {
        q: "What if I make a grammar mistake while recording?",
        a: "Correct it once and continue: “He don’t… he doesn’t reply on weekends.” One correction sounds normal. Starting the whole answer again uses up your time.",
      },
      {
        q: "Do I need a foreign accent for an AI or recorded interview?",
        a: "No. Speak clearly at a steady speed in your own accent, in a quiet room with a decent microphone. Companies use different tools and do not always say how answers are judged, so read the instructions you receive.",
      },
      {
        q: "Can I practise this with a teacher?",
        a: "Yes. GDPI & Interview Preparation has recorded mock interviews in its 13 live classes over 4 weeks, ₹4,999. We do not run or score any company’s test, and we do not promise a result.",
      },
    ],
  },
  {
    slug: "mba-personal-interview-questions-in-english",
    title: "MBA Personal Interview Questions in English: Answers You Can Say Aloud",
    seoTitle: "MBA Personal Interview Questions and Answers in English",
    description:
      "Why MBA, why this institute, a gap year, low marks: short answers in plain English, what to say when you do not know, and a four-week practice plan.",
    excerpt:
      "The panel has read your form. How to say your story in English, with openings for the questions people fear.",
    tag: "Interview English",
    img: "interview",
    imgAlt: "Candidate answering a panel in an MBA personal interview",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    readingTime: 3,
    wordCount: 644,
    relatedCourses: ["/course-gdpi-preparation", "/course-interactive-speaking"],
    keywords: [
      "mba personal interview questions and answers",
      "why mba answer in english",
      "gap year answer in mba interview",
      "iim interview english preparation",
    ],
    shortAnswer:
      "Answer the question in your first sentence, then give one true example. Keep “tell me about yourself” to 60 seconds. For “why MBA”, name something you cannot do today and want to learn. For a gap or low marks, say what happened, what you did and what has changed, in three sentences. If you do not know, say so and stop.",
    faqs: [
      {
        q: "How long should my answers be in an MBA interview?",
        a: "About 30 to 60 seconds for most questions. Give the answer first and one example. The panel will ask for more if they want it.",
      },
      {
        q: "Can I speak in Hindi in an MBA interview?",
        a: "Expect English unless your institute says otherwise, and check your call letter. If you lose a word, use a simpler English one. Short, clear sentences are fine.",
      },
      {
        q: "How should I explain a gap year?",
        a: "Say why you took it, what you did in that time, and what you would do differently. Keep it to three true sentences and let the panel ask for details.",
      },
      {
        q: "Does Learn With Smile prepare students for IIM interviews?",
        a: "GDPI & Interview Preparation trains how you speak in the group discussion and the personal interview: 13 live classes in 4 weeks, ₹4,999. We do not teach exam content, current-affairs coaching for a particular institute, or promise a seat.",
      },
    ],
  },
  {
    slug: "how-to-speak-to-senior-management-in-english",
    title: "How to Speak to Senior Management in English: Status, Risk, Ask",
    seoTitle: "How to Speak to Senior Management in English",
    description:
      "A director asks for an update and you start from the beginning. A 45-second order that works, lines for interruptions, and how to disagree politely.",
    excerpt:
      "Same project, different listener. What to say first, how to drop the technical words, and what to do when they cut in.",
    tag: "Workplace English",
    img: "business",
    imgAlt: "Employee giving a short update to senior managers in a meeting",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-27",
    readingTime: 3,
    wordCount: 628,
    relatedCourses: ["/course-interactive-speaking", "/course-intermediate-english"],
    keywords: [
      "how to talk to senior management in english",
      "how to give update to leadership",
      "explain technical work to non technical people",
      "how to speak confidently with senior managers",
    ],
    shortAnswer:
      "Give the answer first. Say the status in one sentence, then the reason, the risk and what you need, in about 45 seconds. Replace technical words with what changed for the customer or the company. If a senior person interrupts, answer their question and ask whether to continue. Keep the details ready for questions.",
    faqs: [
      {
        q: "How do I stop freezing when a senior person asks me something?",
        a: "Have one sentence ready before every meeting: where your work stands today. When the question comes, say that sentence first. It gives you time to think about the rest.",
      },
      {
        q: "What should I say when I do not know the answer?",
        a: "“I don’t have that number here. I’ll send it by 4 today.” Give a time and keep it.",
      },
      {
        q: "How do I disagree with my director politely?",
        a: "Agree with the aim, give one fact, and offer a choice: “I also want this out in March. Testing takes three weeks. Can we release the first part in March?”",
      },
      {
        q: "Which course helps with speaking to senior people?",
        a: "Interactive Speaking: status updates, client calls, interruptions and presentations, 36 sessions, 3 live classes a week of 70 minutes, ₹1,599/month for 3 months. If grammar still slips in long answers, start with Intermediate English Communication, ₹1,999/month.",
      },
    ],
  },
  {
    slug: "english-for-new-managers",
    title: "English for New Managers: Giving Work, Giving Feedback, Saying No",
    seoTitle: "English for New Managers: Feedback, Delegation, Saying No",
    description:
      "You now start the difficult conversations, in English. Clear lines for giving work, a two-minute feedback talk, one-to-ones and saying no to your team.",
    excerpt:
      "The conversations nobody trains you for when you get promoted, with lines you can say on Monday.",
    tag: "Workplace English",
    img: "team",
    imgAlt: "New team lead talking to a team member across a desk",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-27",
    readingTime: 3,
    wordCount: 596,
    relatedCourses: ["/course-interactive-speaking", "/course-intermediate-english"],
    keywords: [
      "english for managers and leaders",
      "english for managers",
      "how to give feedback in english",
      "how to delegate work in english",
      "communication skills for new managers",
    ],
    shortAnswer:
      "Say the task, the date and what finished work looks like. For feedback, state the fact, say what it caused, ask what happened and agree one next step, in about two minutes and in private. When you say no, give the reason and another option. Ask open questions in one-to-ones and wait for the answer.",
    faqs: [
      {
        q: "How do I give negative feedback in English without sounding rude?",
        a: "Talk about the work: “Yesterday’s report had last month’s figures.” Say what it caused, ask what happened, and agree a next step. Avoid “always”, “never” and “careless”.",
      },
      {
        q: "How do I tell a senior team member what to do?",
        a: "Ask for their view first, then be clear about the decision: “How would you do this?” and later “Let’s go with your plan, and I need it by Wednesday.”",
      },
      {
        q: "Should I speak to my team in English or Hindi?",
        a: "Use the language everyone in the room shares. Use English when someone does not follow Hindi, and for what you write down.",
      },
      {
        q: "Is there a course for new managers?",
        a: "We have no separate management course. Interactive Speaking (₹1,599/month, 36 sessions, 3 live classes a week, 3 months) practises meetings, disagreement and role-plays where the other person pushes back. It trains your speaking and does not teach management.",
      },
    ],
  },
  {
    slug: "english-mistakes-at-work",
    title: "How to Avoid Grammar Mistakes While Speaking English at Work",
    seoTitle: "How to Avoid Grammar Mistakes While Speaking English",
    description:
      "The same grammar mistakes keep coming out at work? Find your three, fix “discuss about” and tense slips, and learn what to do when you hear one mid-sentence.",
    excerpt:
      "Nobody at work will tell you. The ones worth fixing first, why they matter, and a two-week way to stop them.",
    tag: "Workplace English",
    img: "womanOffice",
    imgAlt: "Professional reviewing an email at an office desk",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-27",
    readingTime: 4,
    wordCount: 729,
    relatedCourses: ["/course-intermediate-english", "/course-interactive-speaking"],
    keywords: [
      "how to avoid grammar mistakes while speaking english",
      "how to correct grammar mistakes while speaking",
      "common english mistakes at work",
      "common mistakes in professional english",
      "do the needful correct english",
      "how to improve english grammar for office",
    ],
    shortAnswer:
      "Find the three mistakes you repeat, practise the correct sentence for each about your own work, and speak in shorter sentences. Common ones are “discuss about” (discuss), “revert back” (get back to you), “I am working here since 2021” (I have worked here since) and “I have sent it yesterday” (I sent it yesterday). To find yours, record two minutes about your work and mark what comes up twice.",
    faqs: [
      {
        q: "How can I avoid grammar mistakes while speaking English?",
        a: "Record two minutes of yourself, find the three mistakes that repeat, and practise the correct sentence for each about your real work. Speak in shorter sentences, and say the time word first (“Yesterday I sent it”), because it reminds you of the tense.",
      },
      {
        q: "Should I correct myself in the middle of a call?",
        a: "Yes, once, if the mistake changes the fact, such as when something happened. Say the right version and continue. If the meaning is clear, let it go.",
      },
      {
        q: "Is “do the needful” wrong?",
        a: "It is common in Indian offices and not a grammar mistake. It is unclear, because it does not say what to do, and people outside India may not know it. Name the action and the date.",
      },
      {
        q: "What should I say instead of “revert back”?",
        a: "“I will get back to you by Friday” or “I will reply by Friday.” In software, “revert the change” is correct.",
      },
      {
        q: "How do I correct mistakes I have made for years?",
        a: "Choose three, write the correct sentence for each about your real work, and say them aloud before a call whenever you remember. After two weeks, record yourself again and compare.",
      },
      {
        q: "Which course fixes grammar for working professionals?",
        a: "Intermediate English Communication: 20 minutes of grammar and 50 minutes of using it in every class, workplace email and tone, 48 sessions, 3 live classes a week of 70 minutes, ₹1,999/month for 4 months. A teacher hears you before you pay.",
      },
    ],
  },
  {
    slug: "appraisal-discussion-in-english",
    title: "Appraisal Discussion in English: Talk About Your Work and Ask for a Raise",
    seoTitle: "Appraisal Discussion in English: What to Say",
    description:
      "How to describe your results without boasting, ask for a raise in three sentences, reply when the answer is no, and question a rating calmly.",
    excerpt:
      "One meeting decides your year. Prepare three facts, one request and your second reply.",
    tag: "Workplace English",
    img: "womanLaptop",
    imgAlt: "Employee preparing notes for an appraisal discussion",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-27",
    readingTime: 3,
    wordCount: 598,
    relatedCourses: ["/course-interactive-speaking", "/course-intermediate-english"],
    keywords: [
      "appraisal discussion in english",
      "how to ask for salary hike in english",
      "what to say in performance review",
      "self appraisal speaking examples",
    ],
    shortAnswer:
      "Speak to your manager a few weeks before the review. Bring three results you can prove, each in two sentences: what you did and what changed. Ask for the raise once, with a figure, and then wait. If the answer is no, ask what decided it and what they need to see by a date, and send a short note the same day.",
    faqs: [
      {
        q: "How do I ask for a salary hike in English?",
        a: "“My role has grown this year. I’d like my salary to reflect that. I was hoping for around ___. What is possible in this cycle?” Say it once and wait for the answer.",
      },
      {
        q: "When should I talk about my appraisal?",
        a: "A few weeks before ratings close. For a March cycle, ask for 15 minutes in January or February. Check your own company’s dates.",
      },
      {
        q: "What if my manager says my communication is weak?",
        a: "Ask which part and for one example. Speaking up in meetings, writing email and presenting to clients need different practice.",
      },
      {
        q: "Can a course help before my appraisal?",
        a: "It can help you say your results clearly and handle the reply. Interactive Speaking is a 3-month course of 36 live sessions, ₹1,599/month, 36 sessions, 3 live classes a week, so start early. No course can promise a raise.",
      },
    ],
  },
  {
    slug: "stop-translating-from-hindi-when-speaking-english",
    title: "How to Stop Translating from Hindi When You Speak English",
    seoTitle: "Stop Translating from Hindi When You Speak English",
    description:
      "Why you pause to change Hindi into English, and a simple way to start the sentence sooner: say who and the action first, then add the rest.",
    excerpt: "Say who and the action first. Add the rest after. That shortens the pause.",
    tag: "Spoken English",
    img: "speaking",
    imgAlt: "Adult learner speaking English in a live online class",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    readingTime: 2,
    wordCount: 375,
    relatedCourses: ["/course-spoken-english", "/course-communication-fundamentals"],
    keywords: [
      "how to stop translating from hindi when speaking english",
      "how to think in english instead of hindi",
      "hindi sentence to english speaking order",
    ],
    shortAnswer:
      "You pause because Hindi puts the action at the end and English puts it near the start. Say who and the action first (I need, She called), then add the rest. Keep sentences short, and learn common lines whole instead of translating them.",
    faqs: [
      {
        q: "Is it wrong to think in Hindi first?",
        a: "No, most learners do. It only becomes a problem when you wait for the full Hindi sentence before you start speaking. Begin with who and the action.",
      },
      {
        q: "Should I stop using Hindi completely?",
        a: "No. Use Hindi to understand a rule, then say the sentence in English. In Basic Spoken English (₹1,199/month) the teacher explains in Hindi and you speak in English.",
      },
    ],
  },
  {
    slug: "english-mistakes-bengali-speakers-make",
    title: "12 English Mistakes Bengali Speakers Make, and the Fix",
    seoTitle: "12 English Mistakes Bengali Speakers Make",
    description:
      "He or she, eat or drink, the missing “is”, very and berry: 12 slips that come from Bengali, why each one happens and what to say instead.",
    excerpt: "Most of these are good Bengali in English words. Mark your two and start there.",
    tag: "Spoken English",
    img: "studentLaptop2",
    imgAlt: "Adult learner practising English at a laptop",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    readingTime: 2,
    wordCount: 373,
    relatedCourses: ["/course-spoken-english", "/course-communication-fundamentals"],
    keywords: [
      "english mistakes bengali speakers make",
      "bengali pronunciation of english words",
      "he and she mistake in bengali english",
      "bengali accent in english",
    ],
    shortAnswer:
      "The common ones are leaving out am, is or are (My brother engineer), mixing he and she because সে means both, saying eat for drink, dropping the plural s, and sounds such as v, z and sh. Pick your two most frequent slips and work on those first.",
    faqs: [
      {
        q: "Why do Bengali speakers mix up he and she?",
        a: "Bengali uses one word, সে, for both. In English you have to choose each time. Talking about your family for one minute is good practice for this.",
      },
      {
        q: "Do I need to lose my Bengali accent?",
        a: "No. Fix the sounds that change one word into another, such as very and berry. The rest of your accent can stay.",
      },
    ],
  },
  {
    slug: "daily-english-class-or-2-3-a-week",
    title: "Daily English Class or 3 Classes a Week: Which Suits You?",
    seoTitle: "Daily English Class or 3 Classes a Week?",
    description:
      "We do not run daily classes. How our week of 3 live classes works, what Bolo is for in between, and when a daily class elsewhere suits you more.",
    excerpt: "A straight answer on daily classes, including when you should choose someone else.",
    tag: "Guides",
    img: "liveClass",
    imgAlt: "Live online English class with a small group",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-27",
    readingTime: 2,
    wordCount: 413,
    relatedCourses: [
      "/course-communication-fundamentals",
      "/course-interactive-speaking",
      "/course-spoken-english",
    ],
    keywords: [
      "daily english speaking class online",
      "how many english classes per week",
      "english class 3 days a week",
      "spoken english class timing for working people",
    ],
    shortAnswer:
      "Learn With Smile does not have daily classes. You get 3 live classes a week, and Bolo, our practice app, is there in between whenever you want. This suits people with a job or college who can attend every week. If you want a teacher every single day, choose another institute.",
    faqs: [
      {
        q: "Are your classes daily?",
        a: "No. Every monthly course has 3 live classes a week of 70 minutes. GDPI & Interview Preparation has 13 classes in 4 weeks.",
      },
      {
        q: "What do I do on the days without a class?",
        a: "Whatever suits you. Bolo is a practice library you open when you want to, and nothing is compulsory. Your teacher reviews what you send once a week.",
      },
      {
        q: "Can I pay extra for a class every day?",
        a: "No, we do not offer it. If you need a daily class, another institute will suit you better.",
      },
      {
        q: "Will I improve with only 3 classes a week?",
        a: "It depends on how much you speak in class, whether you attend, and what you do between classes. We do not promise fluency by a date. A teacher tells you your level in the consultation, before you pay.",
      },
    ],
  },
  {
    slug: "is-a-live-english-class-right-for-you",
    title: "Is a Live English Class Right for You? Yes, Maybe or No",
    seoTitle: "Is a Live English Class Right for You? Yes, Maybe, No",
    description:
      "Afraid of being laughed at, short of time, senior at work, or quit before? Find your situation and read whether our live classes fit, including when not.",
    excerpt:
      "The worries people bring to us, with a straight answer to each. Some of the answers are no.",
    tag: "Guides",
    img: "groupClass",
    imgAlt: "Small group of adult learners in an English class",
    author: "Sunanda Dey",
    datePublished: "2026-12-24",
    dateModified: "2026-12-27",
    readingTime: 3,
    wordCount: 534,
    relatedCourses: [
      "/course-interactive-speaking",
      "/course-intermediate-english",
      "/course-communication-fundamentals",
    ],
    keywords: [
      "should i join english speaking course",
      "is spoken english class right for me",
      "shy to join english class",
      "english course for senior employees",
    ],
    shortAnswer:
      "A live class suits you if you have a clear reason, can attend 3 fixed classes a week and are ready to speak in a small group. Talk to a teacher first if your shift changes, your interview is next week or you quit a course before. Choose something else if you want a daily class, a certificate or a promise of a job.",
    faqs: [
      {
        q: "I am shy. Will the teacher force me to speak?",
        a: "Everyone gets a turn, and speaking is the point of the class. The batch is about 6 people at a similar level. Try the consultation first, where you speak for about a minute.",
      },
      {
        q: "I left a course before. Should I try again?",
        a: "Only if the reason has changed. If the time did not suit you then, choose a batch you can really attend. You pay one month at a time.",
      },
      {
        q: "Will my office know that I am taking classes?",
        a: "Nobody at your office hears about it from us. You choose what to tell the batch about your work.",
      },
      {
        q: "What if I decide not to join?",
        a: "That is fine. The level check and the consultation have no charge.",
      },
    ],
  },
];

const RAW_POSTS: BlogPost[] = [
  ...LEAD_POSTS,
  ...DECISION_POSTS,
  {
    slug: "how-to-improve-communication-skills-in-english",
    title: "How to Improve Communication Skills in English: 12 Habits That Work",
    seoTitle: "How to Improve Communication Skills in English",
    description:
      "12 habits to improve communication skills in English: lead with the point, cut fillers, listen, ask follow-ups, sound polite. Phrases and a 2-week plan.",
    excerpt:
      "Good English is not the same as good communication. Twelve habits — with phrases you can use today and a 2-week plan — for offices, interviews and daily life.",
    tag: "Workplace English",
    img: "presentation",
    imgAlt: "Professional speaking confidently in a small team meeting",
    author: "Sunanda Dey",
    datePublished: "2026-11-16",
    dateModified: "2026-12-27",
    readingTime: 4,
    wordCount: 846,
    relatedCourses: ["/course-interactive-speaking", "/course-intermediate-english"],
    keywords: [
      "how to improve communication skills",
      "how to improve communication skills in english",
      "how to improve english and communication skills",
      "communication skills tips",
      "how to speak confidently in english at work",
      "polite english phrases for office",
    ],
    shortAnswer:
      "Lead with the point, use short sentences, slow down, pause instead of saying “umm”, listen for one key word, check understanding out loud, ask a follow-up question, soften requests, say no with an alternative, and practise real situations with feedback from a person.",
    faqs: [
      {
        q: "How can I improve my communication skills in English?",
        a: "Work on habits as well as language: say your main point first, keep sentences short, slow down slightly, replace fillers with pauses, check understanding out loud and ask one follow-up question in every conversation. Then rehearse the situations you actually face — status updates, calls, interviews — and get feedback from a person once a week.",
      },
      {
        q: "Are communication skills and English skills the same?",
        a: "No. English skills are grammar, vocabulary and pronunciation; communication skills are clarity, listening, tone and confidence. Someone with simple English can communicate very well, and someone with perfect grammar can still ramble. At work you are judged mostly on communication, so train both.",
      },
      {
        q: "How do I stop saying “umm” and “basically” when I speak?",
        a: "Record yourself speaking for one minute, count the fillers, and record again while deliberately pausing instead. Once you hear them, they are easier to catch. A one-second pause sounds more confident than any filler.",
      },
      {
        q: "Is there a course to improve communication skills in English?",
        a: "Learn With Smile’s Interactive Speaking (36 sessions, 3 live classes a week, ₹1,599/month inclusive of taxes, about 6 learners) practises meetings, calls, presentations and polite disagreement. If grammar and emails are the problem, Intermediate English Communication is ₹1,999/month. If full sentences are still hard, Communication Fundamentals (₹1,399/month) comes first.",
      },
    ],
    howTo: {
      name: "2-week plan to improve communication skills in English",
      description: "One communication habit at a time.",
      totalTime: "P14D",
      steps: [
        "Days 1–3: answer three questions aloud with the answer in the first sentence.",
        "Days 4–6: record a 1-minute talk, count fillers, and record again.",
        "Days 7–9: ask one follow-up question in your conversations.",
        "Days 10–12: rewrite three blunt messages using polite phrases.",
        "Days 13–14: role-play one difficult call or meeting and ask for feedback.",
      ],
    },
  },
  {
    slug: "how-to-improve-english-vocabulary-for-speaking",
    title: "How to Improve English Vocabulary for Speaking (Not Just Exams)",
    seoTitle: "How to Improve English Vocabulary for Speaking",
    description:
      "Improve your English vocabulary for speaking: learn chunks not single words, the 5-5-5 method, word families and better words for “very good”.",
    excerpt:
      "You already know more words than you use. Chunks, the 5-5-5 method, word families and swaps for overused words move them from reading into speaking.",
    tag: "Spoken English",
    img: "girlReading",
    imgAlt: "Learner noting useful English phrases in a notebook",
    author: "Sunanda Dey",
    datePublished: "2026-11-16",
    dateModified: "2026-11-16",
    readingTime: 4,
    wordCount: 704,
    relatedCourses: ["/course-communication-fundamentals", "/course-intermediate-english"],
    keywords: [
      "how to improve english vocabulary",
      "how to improve vocabulary for speaking english",
      "how to improve english words vocabulary",
      "english vocabulary for daily conversation",
      "word families in english",
      "learn english chunks phrases",
    ],
    shortAnswer:
      "Learn chunks instead of single words, choose words from your own life, use the 5-5-5 method (5 words, 5 spoken sentences, use each within 5 days), learn word families together, replace overused words, and say every new word aloud the day you learn it.",
    faqs: [
      {
        q: "How can I improve my English vocabulary for speaking?",
        a: "Turn passive words into active ones: learn ready-made chunks (“sorry for the delay”, “as far as I know”), pick words from your own work and life, say a real sentence aloud with each new word, and use it in a conversation within five days. Five words a day used properly beats twenty words copied into a notebook.",
      },
      {
        q: "How many words do I need to speak English fluently?",
        a: "Everyday conversation runs on roughly 1,000–2,000 common words plus a few hundred chunks. Most adults who studied English at school already recognise these; the work is making them come out when speaking.",
      },
      {
        q: "What is the 5-5-5 vocabulary method?",
        a: "Pick 5 useful words a day, say 5 real sentences aloud using them, and use each one in a real conversation, message or voice note within 5 days. About 100 active words a month is enough to change how you sound in three months.",
      },
    ],
  },
  {
    slug: "daily-use-english-sentences-with-hindi",
    title: "Daily Use English Sentences with Hindi Meaning: 90+ Lines by Situation",
    seoTitle: "Daily Use English Sentences with Hindi Meaning",
    description:
      "90+ daily use English sentences with Hindi meaning, grouped by situation: home, shopping, UPI, phone calls, office, travel, doctor. Plus 6 common mistakes.",
    excerpt:
      "Home, shops, UPI, phone calls, office, cabs and the doctor — with the Hindi meaning beside each line, six mistakes to drop and a 10-minute way to practise.",
    tag: "Spoken English",
    img: "spokenEnglish",
    imgAlt: "Learner practising everyday English sentences aloud with a notebook",
    author: "Sunanda Dey",
    datePublished: "2026-11-15",
    dateModified: "2026-11-15",
    readingTime: 8,
    wordCount: 1582,
    relatedCourses: ["/course-communication-fundamentals", "/course-communication-fundamentals"],
    keywords: [
      "daily use english sentences",
      "daily use english sentences with hindi",
      "english sentences for daily use",
      "500 daily use english sentences with hindi",
      "daily use sentences hindi to english",
      "simple english sentences for daily use",
      "english speaking sentences for beginners",
    ],
    shortAnswer:
      "Learn daily English sentences by situation, not by alphabet: one table a day, each line aloud three times, then say the English from the Hindi with the English covered, and use one sentence for real before you sleep.",
    faqs: [
      {
        q: "What are some daily use English sentences?",
        a: "Common ones are: “How much is this?”, “Can I pay by UPI?”, “Could you repeat that, please?”, “I’ll get back to you by evening.”, “I’m running ten minutes late.”, “Stop here, please.” and “I’ve had a fever since yesterday.” They are most useful grouped by situation — home, shop, phone, office, travel, doctor — so you learn the sentence where you will need it.",
      },
      {
        q: "How can I learn daily use English sentences quickly?",
        a: "Pick one situation a day, read each sentence aloud three times, then cover the English and produce it from the Hindi meaning. Record a 60-second voice note using five of them, and use one sentence in a real conversation the same day. Saying a sentence in context is what makes it stick; reading a list of 500 does not.",
      },
      {
        q: "Is “What is your good name?” correct English?",
        a: "It is understood in India but sounds unnatural elsewhere — it is a word-for-word translation of “आपका शुभ नाम”. Say “What is your name?” or, more politely, “May I know your name?”.",
      },
      {
        q: "Is there a spoken English course taught in Hindi?",
        a: "The class is in English, with support in Hindi. In Learn With Smile’s Communication Fundamentals the teacher can explain in Hindi when a concept stalls, then moves you back to English. 36 sessions, 3 live classes a week, ₹1,399/month inclusive of taxes, in a batch of about 6 learners.",
      },
    ],
    howTo: {
      name: "How to practise daily use English sentences in 10 minutes a day",
      description: "A five-step daily method to turn a sentence list into sentences you can say.",
      totalTime: "PT10M",
      steps: [
        "Pick one situation table for the day, such as phone calls or office.",
        "Read each sentence aloud three times: slowly, at normal speed, then without looking.",
        "Cover the English column and say the English from the Hindi meaning.",
        "Record a 60-second voice note using five of the sentences in a made-up situation.",
        "Use one of the sentences in a real conversation before you sleep.",
      ],
    },
  },
  {
    slug: "daily-english-speaking-practice-routine",
    title: "Daily English Speaking Practice: A 15-Minute Routine and 30-Day Plan",
    seoTitle: "Daily English Speaking Practice: 15-Min Routine",
    description:
      "A 15-minute daily English speaking practice routine you can do alone: shadow, retell, the 3-2-1 talk, record, fix one error. Plus a 30-day topic plan.",
    excerpt:
      "Shadow, retell, the 3-2-1 talk, record, fix one thing. A routine you can keep for 30 days, a topic plan for each week, and two numbers that show progress.",
    tag: "Spoken English",
    img: "speaking",
    imgAlt: "Adult recording a short English speaking practice on a phone",
    author: "Sunanda Dey",
    datePublished: "2026-11-15",
    dateModified: "2026-11-15",
    readingTime: 4,
    wordCount: 834,
    relatedCourses: ["/course-communication-fundamentals", "/course-interactive-speaking"],
    keywords: [
      "daily english speaking practice",
      "english speaking practice",
      "how to practice english speaking",
      "english speaking practice alone",
      "3-2-1 rule of speaking",
      "30 day english speaking practice plan",
      "english speaking practice with ai",
    ],
    shortAnswer:
      "Practise 15 minutes a day out loud: 3 minutes shadowing a clip, 4 minutes retelling it, 4 minutes of the 3-2-1 talk on one topic, 2 minutes recording and listening, 2 minutes fixing one broken sentence. Track fillers and your longest unbroken turn.",
    faqs: [
      {
        q: "How can I practise speaking English every day?",
        a: "Do a short routine out loud rather than watching more videos: shadow 30 seconds of clear English, retell it in your own words, talk on one topic for 3, then 2, then 1 minute, record the last round and fix one sentence that broke. Fifteen minutes a day for 30 days beats occasional long sessions.",
      },
      {
        q: "What is the 3-2-1 rule of speaking?",
        a: "It is a fluency drill adapted from the classroom 4-3-2 technique: you say the same story or opinion three times, in 3 minutes, then 2, then 1. Because you already know what to say by the second round, your effort goes into how to say it, so pauses and fillers drop and sentences get longer.",
      },
      {
        q: "Can I practise speaking English alone?",
        a: "Yes. Shadowing, retelling, talking to yourself, narrating what you are doing and recording yourself all work alone. What self-practice cannot give you is a listener who reacts and someone who notices the same mistake every week — that is what a teacher or a small live batch adds.",
      },
      {
        q: "Is AI good for English speaking practice?",
        a: "AI voice chat is good for unlimited speaking reps at any hour without embarrassment. It often accepts sentences a person would not say and does not track your recurring errors across weeks, so use it for volume and get correction from a teacher or a fluent speaker.",
      },
    ],
    howTo: {
      name: "15-minute daily English speaking practice routine",
      description: "A daily routine to build spoken English fluency alone with only a phone.",
      totalTime: "PT15M",
      steps: [
        "Shadow 30 seconds of clear English, repeating each sentence aloud.",
        "Retell what you heard in your own words for 60 to 90 seconds.",
        "Talk on one topic for 3 minutes, then 2 minutes, then 1 minute.",
        "Record the 1-minute round and count your fillers.",
        "Say one broken sentence correctly five times and add it to a fixes list.",
      ],
    },
  },
  {
    slug: "english-conversation-practice-dialogues",
    title: "English Conversation Practice: 10 Real Dialogues for Indian Adults",
    seoTitle: "English Conversation Practice: 10 Real Dialogues",
    description:
      "10 English conversation practice dialogues for real Indian situations: delivery complaints, customer care, HR screens, leave, doctor, cab, PTM, small talk.",
    excerpt:
      "Neighbours, delivery complaints, customer care, an HR screen, asking for leave, the doctor, a cab, a PTM and office small talk — with a “change it” line for each.",
    tag: "Spoken English",
    img: "interactiveSpeaking",
    imgAlt: "Two adults practising an English conversation role-play",
    author: "Sunanda Dey",
    datePublished: "2026-11-15",
    dateModified: "2026-11-15",
    readingTime: 5,
    wordCount: 1089,
    relatedCourses: ["/course-interactive-speaking", "/course-communication-fundamentals"],
    keywords: [
      "english conversation practice",
      "english conversation practice for beginners",
      "english speaking practice conversation",
      "daily english conversation",
      "english dialogues for practice",
      "english role play conversation",
    ],
    shortAnswer:
      "Practise conversations, not just sentences: read a dialogue with a partner, swap roles, cover one side and react from memory, then change one detail and do it again without writing anything down.",
    faqs: [
      {
        q: "How can I practise English conversation at home?",
        a: "Read short real-life dialogues aloud with a partner or by recording both parts, swap roles, then cover one side and respond from memory. Finally change one detail — a different problem, a different city — and do it again unscripted. The unscripted round is the real practice.",
      },
      {
        q: "What are good English conversation topics for beginners?",
        a: "Start with situations you actually face: meeting a neighbour, a food delivery complaint, a customer-care call, asking for leave, the doctor, a cab, a parent-teacher meeting and small talk before a meeting. Real situations give you sentences you will use within a week.",
      },
      {
        q: "Why do I freeze in English conversations even when I know the words?",
        a: "Usually because you have practised recognising English, not producing it under time pressure while someone waits. Role-plays where you must react, repeated until they feel ordinary, are the fix. Learn With Smile’s Interactive Speaking (36 sessions in 3 months, ₹1,599/month, about 6 learners) is built around this.",
      },
    ],
  },
  {
    slug: "how-to-choose-spoken-english-class-india",
    title: "How to Choose a Spoken English Class in India: 10 Checks",
    seoTitle: "Choose a Spoken English Class | 10 Checks",
    description:
      "Ten checks before you pay for an English class in India: batch size, speaking minutes, GST, named teacher, months upfront, loans, auto-debit and refunds.",
    excerpt:
      "Cap, minutes, GST, named teacher, the session before you pay, reviews, certificate, months upfront, loans and auto-debit, refund in writing. Run them on us too.",
    tag: "Guides",
    img: "speaking",
    imgAlt: "Adult learner comparing online English class options on a laptop",
    author: "Sunanda Dey",
    datePublished: "2026-09-02",
    dateModified: "2026-12-27",
    readingTime: 6,
    wordCount: 1218,
    relatedCourses: ["/course-communication-fundamentals"],
    keywords: [
      "how to choose spoken english class india",
      "best spoken english institute checks",
      "spoken english batch size india",
      "english course consultation vs demo class",
      "engvarta vs british council vs small batch",
      "which english course consultation",
    ],
    shortAnswer:
      "Ask seven things: batch cap, speaking minutes, GST, named teacher, what the session before you pay actually is (a class, a pitch, or a teacher who hears you), review patterns, and certificate vs speaking. Run them on us too.",
    faqs: [
      {
        q: "How do I choose a spoken English class in India?",
        a: "Ignore star ratings until you have a batch number. Ask how many learners usually join, how many minutes you will speak in 60 minutes, whether GST is included, who the teacher is, and what the session before you pay actually is: a class, a counsellor pitch, or a teacher who hears you and names your gap. Certificate vs speaking is a different buy: visas need an exam score; Indian interviews hear you talk.",
      },
      {
        q: "What batch size is small enough to actually speak?",
        a: "Around 6 learners in a 60-minute class gives you roughly 8–10 minutes on the mic. A room of 25–40 often gives 1–2 minutes, sometimes once a week. If a provider will not print a cap, assume the room is crowded.",
      },
      {
        q: "What should a course consultation actually give me?",
        a: "Your level from a teacher who heard you speak, one course recommendation with batch and fee in writing, and answers to your questions. Learn With Smile’s live course consultation is live with an English teacher in a small group, after a 1-minute self-check; it is not a class, and there is no charge. Details: https://www.learnwithsmile.app/course-consultation",
      },
    ],
    howTo: {
      name: "How to choose a spoken English class in India",
      description:
        "Seven public checks you can run on any Indian English class in one week, including Learn With Smile.",
      totalTime: "P7D",
      steps: [
        "Ask for the usual headcount, not the phrase small batch.",
        "Divide about 40 speaking minutes by that headcount.",
        "Ask whether the fee is inclusive of GST and whether there is lock-in.",
        "Ask for the named teacher who will remember your errors next week.",
        "Ask what the first session actually is — a class, a pitch, or a consultation that diagnoses your bottleneck.",
        "Read 3-star Google reviews for batch size, fees and I never spoke.",
        "Decide if you need a recognised exam score or a voice for interviews.",
      ],
    },
  },
  {
    slug: "spoken-english-or-ielts",
    title: "Spoken English or IELTS? Which Course Fits in 2 Minutes",
    seoTitle: "Spoken English or IELTS? Pick in 2 Minutes",
    description:
      "Speaking course or IELTS? A 2-minute picker so you do not buy Band 7 coaching when you still cannot hold a call. Fees, timelines and who each one fits.",
    excerpt: "Different clocks, different fees. Buy the course that matches the bottleneck.",
    tag: "Spoken English",
    img: "ielts",
    imgAlt: "Learner choosing between spoken English practice and IELTS writing",
    author: "Sunanda Dey",
    datePublished: "2026-09-02",
    dateModified: "2026-12-17",
    readingTime: 5,
    wordCount: 549,
    relatedCourses: ["/course-communication-fundamentals", "/course-interactive-speaking"],
    keywords: [
      "spoken english or ielts",
      "ielts vs spoken english course india",
      "course consultation choose english course",
    ],
    shortAnswer:
      "Cannot hold a call → Spoken English. Freeze with the words you already have → Interactive. Meetings and clients → Workplace. Visa or university form → IELTS. Do not buy Band 7 coaching when you still cannot finish a sentence.",
    faqs: [
      {
        q: "Should I take Spoken English or IELTS first?",
        a: "If you cannot finish a sentence on a phone call, start with Communication Fundamentals (36 sessions, 3 live classes a week, ₹1,399/month, about 6 learners). If a university, visa or HR form asks for a band, sit IELTS with the test board — we do not sell that paper. Most Indian job interviews hear you speak; they do not ask for an IELTS PDF.",
      },
      {
        q: "Is IELTS useful for a job in India?",
        a: "Only if the form asks. Indian interviews judge a 60-second intro, not a Writing Task 2. Business English, or interview English inside Spoken and Interactive, is usually the cheaper, faster room.",
      },
    ],
  },
  {
    slug: "speaking-minutes-in-a-60-minute-class",
    title: "Speaking Minutes in a 60-Minute English Class",
    seoTitle: "Speaking Minutes in a 60-Min English Class",
    description:
      "How long you actually speak in a 60-minute English class: about 8–10 minutes in a batch of 6, 1–2 in a room of 30, up to 50 one-to-one.",
    excerpt: "Fluency is minutes you spoke, not months on the brochure. Here is the arithmetic.",
    tag: "Spoken English",
    img: "groupClass",
    imgAlt: "Small live English class where every learner gets a turn to speak",
    author: "Sunanda Dey",
    datePublished: "2026-09-02",
    dateModified: "2026-12-27",
    readingTime: 6,
    wordCount: 766,
    relatedCourses: ["/course-communication-fundamentals", "/course-interactive-speaking"],
    keywords: [
      "speaking minutes in english class",
      "small batch vs 30 student english class",
      "learn with smile vs crowded classroom",
    ],
    shortAnswer:
      "Your mic in 60 minutes is roughly (40 minutes) ÷ headcount. Around 6 learners → 8–10 minutes. A room of 30 → 1–2 minutes. Months on a brochure are not speaking minutes.",
    faqs: [
      {
        q: "How many minutes will I speak in a 60-minute English class?",
        a: "After teacher talk, about 40–45 minutes are left. Divide by the people who get a turn. Learn With Smile batches of around 6 give roughly 8–10 minutes an hour, so about 9–12 in our 70-minute class. A 25–40 student classroom often gives 1–2 minutes.",
      },
      {
        q: "Are 1:1 apps better for speaking minutes?",
        a: "Yes, on minutes per day — EngVarta-style 15-minute calls win that unit. They do not replace a course plan if you cannot yet form a sentence. Minutes plus a syllabus is a different product from minutes alone.",
      },
    ],
  },
  {
    slug: "english-for-office-meetings",
    title: "How to Speak in Meetings With Confidence: Phrases for the Office",
    seoTitle: "How to Speak in Meetings With Confidence, in English",
    description:
      "Speak up in meetings without freezing: prepare one point, enter with a short sentence, then stop. Phrases for updates, questions, disagreeing and closing.",
    excerpt:
      "What to say when your mind goes blank, and plain sentences for updates, questions and disagreeing.",
    tag: "Workplace English",
    img: "presentation",
    imgAlt: "Indian professional speaking during an online office meeting",
    author: "Sunanda Dey",
    datePublished: "2026-09-02",
    dateModified: "2026-12-27",
    readingTime: 6,
    wordCount: 1151,
    relatedCourses: ["/course-interactive-speaking", "/course-intermediate-english"],
    keywords: [
      "how to speak in meetings with confidence",
      "how to speak up in meetings",
      "english for office meetings india",
      "meeting phrases for indian professionals",
    ],
    shortAnswer:
      "Prepare one point before the meeting. Enter with a short sentence such as “Can I add one point here?” Say the point first, then one reason, and stop. If your mind goes blank, say “Let me start with the main point” and give the result in one line. Ordinary sentences are easier to find under pressure than corporate vocabulary.",
    howTo: {
      name: "Speak in an office meeting in English",
      description:
        "Five moves and twelve phrases Indian professionals can actually retrieve in a live meeting.",
      totalTime: "PT20M",
      steps: [
        "Write one outcome you need from the meeting before you join.",
        "Use a short entry sentence and make one point.",
        "Ask a clarification that shows what you already understood.",
        "Disagree on the idea, not the person, and offer a next step.",
        "Close with owner, deadline and what happens if it slips.",
      ],
    },
    faqs: [
      {
        q: "Why do I freeze in meetings when I know English?",
        a: "Knowing English and finding a sentence while people wait are different skills. In a meeting you listen, think and speak at once. Short prepared entry lines help, and so does practice with people who interrupt you. Reading more grammar usually does not fix this one.",
      },
      {
        q: "Which course helps me speak confidently in meetings?",
        a: "Interactive Speaking, if you know the point but freeze: 36 sessions, 3 live classes a week of 70 minutes, about 6 learners, ₹1,599/month for 3 months. If you speak but repeat the same grammar mistakes, Intermediate English Communication, ₹1,999/month. A teacher hears you before you pay.",
      },
      {
        q: "How do I speak up in an office meeting in English?",
        a: "Prepare one outcome you need from the meeting, then use a short entry sentence such as “Can I add one point here?” and make a single point. A short sentence you can retrieve under pressure is worth more than an impressive one that disappears when three people are waiting.",
      },
      {
        q: "How do I disagree politely in a meeting?",
        a: "Disagree with the idea, not the person, and offer a next step: “I see it differently: if we move the date, testing gets two days. Can we check that first?” It keeps the discussion open without sounding defensive.",
      },
      {
        q: "What should I say at the end of a meeting?",
        a: "Confirm the owner, the deadline and what happens if it slips: “So Priya sends the revised file by Thursday, and if it slips we move the client call to Monday.” That one sentence prevents most follow-up confusion.",
      },
    ],
  },
  {
    slug: "english-for-bpo-customer-support",
    title: "English for Customer Support Calls: What to Say, Step by Step",
    seoTitle: "English for Customer Support Calls: What to Say",
    description:
      "What to say on a BPO or support call: repeat the problem, ask one question at a time, calm an angry customer, and close with a clear next step and time.",
    excerpt:
      "What to say when the customer is angry, the line breaks or you do not know the answer.",
    tag: "Workplace English",
    img: "businessEnglish",
    imgAlt: "Customer support professional speaking with a client online",
    author: "Sunanda Dey",
    datePublished: "2026-09-02",
    dateModified: "2026-12-24",
    readingTime: 5,
    wordCount: 1033,
    keywords: [
      "english for bpo calls",
      "customer support english phrases",
      "how to handle angry customer in english",
      "english for call center job india",
    ],
    shortAnswer:
      "Repeat the problem in one sentence, ask one clear question at a time, say the next step and a time, and repeat it before you close. With an angry customer, acknowledge the trouble first and do not say “calm down”. If you do not know, say you will check and give a time. Clear structure helps more than a changed accent.",
    faqs: [
      {
        q: "What should I say to an angry customer in English?",
        a: "“I understand why this is frustrating, especially after you contacted us twice. I am checking the payment record now.” Then give the next step and a time. Do not tell the customer to calm down.",
      },
      {
        q: "What do I say when I did not hear the customer?",
        a: "Say what you did hear and ask for the missing part: “I caught the first part, but I missed the last number. Could you repeat the last four digits?”",
      },
      {
        q: "Do I need an accent for a BPO job?",
        a: "Most customers need clear names, numbers and next steps. Work on sounds that cause confusion, such as fifteen and fifty. Each employer sets its own requirements.",
      },
      {
        q: "Which course helps with customer support calls?",
        a: "Interactive Speaking (₹1,599/month) if you speak in full sentences but freeze on calls. Communication Fundamentals (₹1,399/month) if you stop after a sentence or two. No course can promise a BPO job.",
      },
    ],
    relatedCourses: ["/course-interactive-speaking", "/course-communication-fundamentals"],
  },
  {
    slug: "5-speaking-habits-that-killed-my-hesitation",
    title: "5 Speaking Habits That Help You Stop Freezing in English",
    seoTitle: "5 Speaking Habits for Hesitation in English",
    description:
      "Five small habits for people who know English but freeze: keep talking, use ready openings, speak to a real person, and review your recordings once a week.",
    excerpt: "For people who know the words and still go silent. No app and no fee needed.",
    tag: "Spoken English",
    img: "girlReading",
    imgAlt: "Indian student practising English speaking aloud at a desk",
    author: "Sunanda Dey",
    datePublished: "2026-08-18",
    dateModified: "2026-12-27",
    readingTime: 8,
    wordCount: 1642,
    keywords: [
      "how to reduce hesitation in english",
      "filler words in english speaking",
      "habits to improve english speaking",
    ],
    relatedCourses: ["/course-interactive-speaking", "/course-communication-fundamentals"],
    shortAnswer:
      "Practise continuing instead of correcting. Describe simple things aloud, answer one question for sixty seconds without stopping, keep five ready openings such as “The thing is…”, speak to a real person as often as you can, and listen to your recordings once a week for pauses only.",
    faqs: [
      {
        q: "Why do I hesitate when I know English?",
        a: "Usually because you check each sentence before you say it. The check takes a moment, the silence feels long, and the sentence disappears. Practise finishing sentences even when they are imperfect.",
      },
      {
        q: "What can I say instead of going silent?",
        a: "Use a ready opening: “The thing is…”, “What I mean is…”, or “Let me put it another way.” It keeps your turn while you think.",
      },
      {
        q: "How long does it take to reduce hesitation?",
        a: "It depends on how often you speak to real people, so we do not promise a date. Expect the first week to feel worse, because you start noticing your mistakes.",
      },
      {
        q: "Which course helps with hesitation?",
        a: "Interactive Speaking, if you know the words but freeze: 36 sessions, 3 live classes a week of 70 minutes, about 6 learners, ₹1,599/month for 3 months. If you stop because you do not have the sentence, Communication Fundamentals, ₹1,399/month.",
      },
    ],
  },
  {
    slug: "band-7-writing-4-paragraph-template",
    title: "Band 7 Writing: The 4-Paragraph Template That Just Works",
    seoTitle: "IELTS Task 2: The 4-Paragraph Band 7 Template",
    description:
      "A repeatable four-paragraph structure for IELTS Writing Task 2, with the exact sentence functions, timings and word counts that hold up under Band 7 marking.",
    excerpt:
      "A simple Task 2 structure our students use to write Band 7 essays under time pressure.",
    tag: "IELTS",
    img: "ielts",
    imgAlt: "IELTS candidate writing a Task 2 essay under timed conditions",
    author: "Sunanda Dey",
    datePublished: "2026-08-20",
    dateModified: "2026-08-20",
    readingTime: 7,
    wordCount: 1381,
    relatedCourses: ["/course-communication-fundamentals"],
    shortAnswer:
      "Four paragraphs, 260–280 words, 40 minutes. Task Response and Coherence are half the marks and they are organisation, not vocabulary.",
    howTo: {
      name: "Write an IELTS Task 2 Band 7 essay",
      description: "A four-paragraph template with sentence jobs, timings and word counts.",
      totalTime: "PT40M",
      steps: [
        "Spend 5 minutes on a one-line position and two reasons.",
        "Write a two-sentence introduction that paraphrases the question and states your view.",
        "Write body 1: topic sentence, explanation, example, mini-close (~110 words).",
        "Write body 2 the same way for the second reason (~110 words).",
        "Close in two sentences: restated view plus the consequence. Leave 3 minutes to check.",
      ],
    },
  },
  {
    slug: "5-email-phrases-that-sound-more-professional",
    title: "5 Email Phrases That Make You Sound More Professional",
    seoTitle: "5 Email Phrases That Sound More Professional at Work",
    description:
      "Five changes that make work emails clear and confident, with before-and-after examples: do the needful, revert, sorry for the delay, PFA and gentle reminder.",
    excerpt: "Small wording swaps that instantly upgrade your workplace emails.",
    tag: "Workplace English",
    img: "businessEnglish",
    imgAlt: "Professional writing a work email on a laptop in an office",
    author: "Sunanda Dey",
    datePublished: "2026-08-22",
    dateModified: "2026-12-27",
    readingTime: 8,
    wordCount: 1516,
    keywords: [
      "professional email phrases in english",
      "email phrases for office",
      "how to write professional email in english",
    ],
    relatedCourses: ["/course-intermediate-english", "/course-interactive-speaking"],
    shortAnswer:
      "Name the action, the person and the date. Write “Please approve the invoice by Thursday” instead of “do the needful”, “reply” instead of “revert”, “I’d suggest” once instead of three soft words, and “I’ve attached the report; the summary is on page 2” instead of “PFA”. Simple words sound more professional than old formal ones.",
    howTo: {
      name: "Rewrite a workplace email in clearer English",
      description: "Five wording swaps used in Indian office mail.",
      totalTime: "PT10M",
      steps: [
        "Replace Sorry for the delay with Thanks for your patience plus the status.",
        "Replace do the needful / revert / at the earliest with a named verb and a date.",
        "Cut stacked hedges down to I would suggest or Please.",
        "Replace Kindly find attached herewith with Attached is X, needed by Y.",
        "Send only if a stranger could act without asking what you meant.",
      ],
    },
    faqs: [
      {
        q: "Which course helps with professional emails?",
        a: "Intermediate English Communication: 20 minutes of grammar and 50 minutes of using it in every class, with workplace email and tone. 48 sessions, 3 live classes a week of 70 minutes, about 6 learners, ₹1,999/month for 4 months.",
      },
      {
        q: "What can I write instead of “Please do the needful”?",
        a: "Name the action and the date: “Please approve the invoice by Friday.” “Do the needful” is polite inside India, but a reader in London, Singapore or the US often cannot tell what you want or by when.",
      },
      {
        q: "Is “Sorry for the delay” unprofessional?",
        a: "One apology is courteous. An apology at the top of every third email reads as someone who is always behind. Try “Thanks for your patience. Here is the status:” and then give the status.",
      },
      {
        q: "How formal should a work email be?",
        a: "Match the other person’s register and land one notch more formal: look at how they addressed you and signed off. Match their formality, never their rudeness.",
      },
    ],
  },
  {
    slug: "tell-me-about-yourself-in-60-seconds",
    title: "How to Answer 'Tell Me About Yourself' in 60 Seconds",
    seoTitle: "'Tell Me About Yourself': A 60-Second Answer Formula",
    description:
      "A three-part structure for the most common interview opener, with full example answers for freshers, career switchers and experienced professionals in India.",
    excerpt: "A simple structure our students use to nail the most common interview opener.",
    tag: "Interview English",
    img: "presentation",
    imgAlt: "Candidate answering questions in an online job interview",
    author: "Sunanda Dey",
    datePublished: "2026-08-25",
    dateModified: "2026-09-22",
    readingTime: 8,
    wordCount: 1584,
    relatedCourses: [
      "/course-communication-fundamentals",
      "/course-interactive-speaking",
      "/course-gdpi-preparation",
    ],
    keywords: [
      "tell me about yourself in 60 seconds",
      "interview english india",
      "fresher interview intro english",
    ],
    shortAnswer:
      "Sixty seconds, three beats: present job, one or two past results, why this role next. The question means why you are in this chair — not your life story.",
    howTo: {
      name: "Answer tell me about yourself in 60 seconds",
      description: "Present–Past–Future formula with timings for Indian interviews.",
      totalTime: "PT1M",
      steps: [
        "Present (~20s): what you do now and one line of scope.",
        "Past (~20s): one or two results that argue for this role.",
        "Future (~20s): what you want next, named to this company.",
        "Record it once, cut anything that does not argue for this chair.",
      ],
    },
    faqs: [
      {
        q: "How long should a tell me about yourself answer be?",
        a: "Sixty to ninety seconds. Longer and the interviewer has stopped listening. Shorter and you have not given them a reason to continue.",
      },
    ],
  },
  {
    slug: "bpo-to-client-facing-role-roadmap",
    title: "BPO to Client-Facing Role: The Realistic 6-Month Roadmap",
    seoTitle: "BPO to Client-Facing Role: A Realistic 6-Month Plan",
    description:
      "A month-by-month plan for moving from back-office BPO work into a client-facing role in India: what to learn, in what order, and how to prove it.",
    excerpt: "What to learn, in what order, and how to talk about it in interviews.",
    tag: "Career",
    img: "career",
    imgAlt: "Professional presenting to clients in a meeting room",
    author: "Sunanda Dey",
    datePublished: "2026-08-27",
    dateModified: "2026-12-24",
    readingTime: 9,
    wordCount: 1897,
    relatedCourses: ["/course-gdpi-preparation", "/course-interactive-speaking"],
    keywords: [
      "bpo to client facing role",
      "bpo to client facing english",
      "back office to client facing english",
    ],
    shortAnswer:
      "Collect proof first. In your present job, sit in on client calls, take difficult escalations, train new joiners and write your numbers down. Then practise explaining a problem in four steps and saying no with an alternative. Apply inside your own company before outside. The first move is often at a similar salary, and no course can promise the role.",
    faqs: [
      {
        q: "Which course helps me move to a client-facing role?",
        a: "With months to prepare, Interactive Speaking (₹1,599/month) for client calls, updates and difficult conversations. With an interview in the next few weeks, GDPI & Interview Preparation (₹4,999, 13 live classes in 4 weeks). Neither can promise a job.",
      },
      {
        q: "How can I move from a BPO job to a client-facing role?",
        a: "Build evidence inside your current job before you apply: sit in on client calls and then present one section, own the escalations nobody wants, write the SOP, train new joiners, and write your numbers down every week. English lets you present that evidence, but the evidence is what interviews check.",
      },
      {
        q: "Is better English enough to get a client-facing job?",
        a: "Usually not on its own. People improve their English for six months and the interviews still do not convert, because the barrier is proof that you have handled clients. Use both: real client work inside your job, and the English to explain it clearly.",
      },
      {
        q: "How do I explain a problem to a client in English?",
        a: "Use four beats in about sixty seconds: situation, complication, resolution and next step. For example: refunds normally clear in 24 hours; 40 did not because a partner changed a rule; we processed them manually and added an alert; I will confirm on Friday that it works.",
      },
    ],
  },
];

/** Posts, each with the WhatsApp "how do I join?" FAQ where theirs lack one. */
/**
 * 26 Nov 2026: every article gained the course-fit check and re-verified
 * market prices, so its dateModified moves to that day (never backwards).
 */
const FIT_CHECK_REVISED = "2026-11-26";

export const BLOG_POSTS: BlogPost[] = RAW_POSTS.map((post) => ({
  ...post,
  dateModified: post.dateModified < FIT_CHECK_REVISED ? FIT_CHECK_REVISED : post.dateModified,
  faqs: withJoinFaq(post.faqs, { kind: "general" }),
}));

export const getPostBySlug = (slug: string): BlogPost | undefined =>
  BLOG_POSTS.find((p) => p.slug === slug);

/** Newest first — the order /blog lists them in. */
export const getPostsSorted = (): BlogPost[] =>
  BLOG_POSTS.filter((p) => !isNoindex(`/blog/${p.slug}`)).sort((a, b) =>
    b.datePublished.localeCompare(a.datePublished),
  );

/**
 * Up to `limit` other posts sharing this post's tag, falling back to the most
 * recent others so an article is never a dead end.
 */
export function getRelatedPosts(slug: string, limit = 2): BlogPost[] {
  const post = getPostBySlug(slug);
  if (!post) return [];
  const others = getPostsSorted().filter((p) => p.slug !== slug);
  const sameTag = others.filter((p) => p.tag === post.tag);
  return [...sameTag, ...others.filter((p) => p.tag !== post.tag)].slice(0, limit);
}
