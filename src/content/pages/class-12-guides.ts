/*
 * Four guides for learners 16+ who are in Class 11 or 12, or have finished it
 * (December 2026). Written to the student, never to parents; a parent or
 * guardian appears only where admission and consent are needed under 18. Each
 * guide opens with "For learners 16+, in Class 11 or 12 or past it." and
 * carries the two age FAQs, which match /child-protection, /terms and the
 * "Not for you if: under 16" lines on the course pages. No page teaches school
 * subjects or coaches for board exams.
 *
 * The five slips in each guide are the patterns teachers should confirm
 * against their own classes before the page goes out. Replace any that do not
 * match what they hear.
 */
import type { PageSeo } from "@/lib/seo";
import type { GuideView } from "@/content/pages/new-guides";
import { IMG } from "@/lib/images";

const AUDIENCE = "For learners 16+, in Class 11 or 12 or past it. Not a beginner course.";

const UNDER_AGE_FAQS = [
  {
    q: "I'm 16 or 17 and still in school. Can I join?",
    a: "Yes, from 16. A parent or guardian completes admission and consent. Choose a batch time you can attend every week. We do not teach school subjects or coach for board exams.",
  },
  {
    q: "I'm under 16. Can I join?",
    a: "Not yet. Our batches are for learners 16+. Book a consultation after you turn 16.",
  },
];

const dateModified = "2026-12-17";

/* ------------------------------------------------------------------ SEO */

export const CLASS_12_SEO: Record<string, PageSeo> = {
  "/spoken-english-after-class-12": {
    path: "/spoken-english-after-class-12",
    title: "Spoken English After Class 12: Before College Starts",
    description:
      "For learners 16+ in Class 11–12 or past it who understand English but struggle to speak it. Live online classes in small batches with the same teacher.",
    shortTitle: "Spoken English after Class 12",
    keywords: [
      "spoken english after 12th",
      "english speaking before college",
      "spoken english course for 12th pass",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.7,
    changefreq: "monthly",
    dateModified,
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "Spoken English after Class 12", path: "/spoken-english-after-class-12" },
    ],
    ogDescription: "Speak up before your first week at college.",
    summary:
      "Guide for learners 16+ in Class 11–12 or past it and understand English but cannot yet speak it: what to work on in the weeks before college, five slips teachers hear, and one exercise. Leads to Communication Fundamentals. Not for under-16s.",
    faqs: [
      {
        q: "Do I need to know a lot of English before I join?",
        a: "You need to read simple English and understand it when you hear it. If you cannot yet, start with Basic Spoken English, which is explained in Hindi or Bengali: 36 sessions, 3 live classes a week, ₹1,199/month.",
      },
      {
        q: "I studied in a Hindi or Bengali school. Is that a problem?",
        a: "No, if you understand English on the page and in a class. Classes are in English, and the teacher explains in Hindi or Bengali when an idea does not land.",
      },
      {
        q: "How often are the classes?",
        a: "Three live classes a week on a schedule sent on WhatsApp, not daily, in a batch of about 6 learners with the same teacher.",
      },
      ...UNDER_AGE_FAQS,
    ],
  },
  "/college-admission-interview-english": {
    path: "/college-admission-interview-english",
    title: "Admission Interviews in English: BBA, BMS, Hotel Management",
    description:
      "For learners 16+ in Class 11–12 or past it who face an admission interview or group discussion in English. Four weeks of live practice, about 6 learners.",
    shortTitle: "College admission interviews in English",
    keywords: [
      "college admission interview english",
      "bba bms admission interview questions",
      "hotel management interview english",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.7,
    changefreq: "monthly",
    dateModified,
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      {
        name: "College admission interviews in English",
        path: "/college-admission-interview-english",
      },
    ],
    ogDescription: "Say why this course, in your own words, in English.",
    summary:
      "Guide for learners 16+ in Class 11–12 or past it and have a college admission interview or group discussion for BBA, BMS, Hotel Management or a similar programme: the questions, five slips teachers hear, and one exercise. Leads to GDPI & Interview Preparation. Not for under-16s.",
    faqs: [
      {
        q: "Which colleges ask for an interview or group discussion?",
        a: "Some do, for some programmes, and the process changes by college and year. Read the admission page of each college you apply to, and prepare for the round it names.",
      },
      {
        q: "Does this course get me into a college?",
        a: "No. Admission is the college's decision. The course trains how you speak in the interview and the group discussion: your introduction, your answers and your place in the discussion.",
      },
      {
        q: "What if I cannot yet speak in full sentences?",
        a: "Then GDPI & Interview Preparation is too fast for you right now. Take the level check: it points you to Basic Spoken English or Communication Fundamentals, and a teacher confirms it.",
      },
      {
        q: "How often are the classes?",
        a: "13 live classes in 4 weeks, not daily, with about 6 learners in a batch.",
      },
      ...UNDER_AGE_FAQS,
    ],
  },
  "/first-year-college-english": {
    path: "/first-year-college-english",
    title: "First Year at College in English: Speaking Up in Class",
    description:
      "For learners 16+ in their first year of college who understand English but go quiet when they present or join a group project. Live online, small batches.",
    shortTitle: "First year at college in English",
    keywords: [
      "english for first year college students",
      "how to give a presentation in english college",
      "speak up in class english",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.7,
    changefreq: "monthly",
    dateModified,
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "First year at college in English", path: "/first-year-college-english" },
    ],
    ogDescription: "Present, discuss and ask questions in English.",
    summary:
      "Guide for learners 16+ in their first year of college: presenting, group projects and speaking up in class. Five slips teachers hear and one exercise. Leads to Communication Fundamentals; the level check points some learners to Interactive Speaking instead. Not for under-16s.",
    faqs: [
      {
        q: "My college classes are in English and I stay silent. Is this for me?",
        a: "Yes, if you understand the lecture and cannot yet say what you want to say. That gap is what the live classes work on.",
      },
      {
        q: "Will this help me with my college marks?",
        a: "We do not teach your subjects or coach for exams. We work on speaking: presenting, joining a discussion and asking a question in English.",
      },
      {
        q: "How often are the classes?",
        a: "Three live classes a week on a schedule sent on WhatsApp, not daily, with about 6 learners and the same teacher. Afternoon, evening and night batches run on IST.",
      },
      ...UNDER_AGE_FAQS,
    ],
  },
  "/first-job-interview-after-12th": {
    path: "/first-job-interview-after-12th",
    title: "First Job Interview After 12th: Answers in English",
    description:
      "For learners 16+ in Class 11–12 or past it who are going for a first job interview in English. Live online practice with the same teacher, in small batches.",
    shortTitle: "First job interview after 12th",
    keywords: [
      "first job interview after 12th",
      "interview answers in english for freshers",
      "tell me about yourself 12th pass",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.7,
    changefreq: "monthly",
    dateModified: "2026-12-27",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "First job interview after 12th", path: "/first-job-interview-after-12th" },
    ],
    ogDescription: "Answer the first questions clearly, in English.",
    summary:
      "Guide for learners 16+ in Class 11–12 or past it and are going for a first job interview in English: the usual questions, five slips teachers hear and one exercise. Leads to Interactive Speaking. We do not place anyone in a job or guarantee one. Not for under-16s.",
    faqs: [
      {
        q: "Do you find me a job?",
        a: "No. We do not place anyone or guarantee a job. We work on how you speak in the interview.",
      },
      {
        q: "I have no work experience. Can I still prepare?",
        a: "Yes. Interviewers for a first job expect that. The practice is in saying what you have done, such as a project, a part-time task or a college activity, in clear English.",
      },
      {
        q: "What if my English is not good enough yet?",
        a: "Interactive Speaking is for people who can already put sentences together and freeze or lose words under pressure. Take the level check; if sentences are still the gap, it points you to Basic Spoken English or Communication Fundamentals first.",
      },
      {
        q: "How often are the classes?",
        a: "Three live classes a week of 70 minutes, not daily, in a batch of about 6 learners.",
      },
      ...UNDER_AGE_FAQS,
    ],
  },
};

/* ---------------------------------------------------------------- views */

const VIDEO_NOTE = "Teacher video";

export const CLASS_12_VIEWS: Record<string, GuideView> = {
  "/spoken-english-after-class-12": {
    path: "/spoken-english-after-class-12",
    eyebrow: "After Class 12",
    breadcrumb: "Spoken English after Class 12",
    h1: "Spoken English after Class 12",
    h1Accent: "what to work on before college starts",
    standfirst: `${AUDIENCE} You can read English and follow a class. This guide is for the gap between that and saying what you think out loud.`,
    shortAnswer:
      "For learners 16+, in Class 11 or 12 or past it. Most of us were taught to read and write English for an exam, and almost never to speak it. In the weeks before college, short speaking sessions that someone corrects matter more than more reading. Communication Fundamentals is a live course for adults who understand English but cannot speak it yet.",
    image: IMG.heroClass,
    alt: "Learners speaking in a live online English class",
    waMessage:
      "Hi, I'm 16 or older and in or past Class 12. I understand English but find it hard to speak. I'd like a course consultation for Communication Fundamentals.",
    ctaTitle: "Understand English but cannot speak it yet?",
    ctaBody: "Take the level check, then book a consultation.",
    faqTitle: "After Class 12: questions",
    body: [
      {
        t: "p",
        text: "Class 12 taught you to read a passage and write an answer. College asks for something else: introducing yourself to strangers, answering a question in front of a class, working with a group that decides things quickly. Those are speaking skills, and a speaking skill only improves when you speak and someone tells you what to fix.",
      },
      { t: "h2", text: "Five slips teachers hear from new college students" },
      {
        t: "ol",
        items: [
          '**Word-for-word translation.** "I am having one doubt" for "I have a question." The sentence is built in Hindi or Bengali and then swapped word by word.',
          '**The tense disappears.** "Yesterday I go to college" instead of "Yesterday I went to college." You know the rule on paper and lose it while speaking.',
          '**A memorised opening.** "Myself Rahul, from Kolkata" learned as a block, then silence. Two plain sentences are enough: "My name is Rahul. I\'m from Kolkata."',
          "**Waiting for the perfect sentence.** The answer is ready in your head, and the pause is long enough that the moment passes. A short, true sentence said now is better.",
          '**Since and for.** "I am studying English since two years" for "I have been studying English for two years."',
        ],
      },
      { t: "h2", text: "One exercise from class: the one-minute recap" },
      {
        t: "p",
        text: "In class, each learner speaks for a minute and the teacher repeats back the one sentence to fix. You can run a small version of it alone this week.",
      },
      {
        t: "example",
        label: "The one-minute recap",
        lines: [
          "1. Pick three things you did this week.",
          "2. Say them out loud in the past tense, for one minute, without notes.",
          "3. Record yourself on your phone and listen once.",
          "4. Choose the one sentence that sounded wrong and say it correctly three times.",
        ],
      },
      { t: "h2", text: "What to work on before college starts" },
      {
        t: "ul",
        items: [
          "Speak for two minutes into your phone a few times a week, then listen back. Your own slips are the list.",
          "Learn five sentences you will actually use in the first week: introducing yourself, asking a question, asking someone to repeat, saying you disagree politely, saying you do not understand.",
          "Find one person to speak English with once a week who will tell you what sounded wrong.",
        ],
      },
      { t: "h2", text: "Is this the right course for you?" },
      {
        t: "p",
        text: "[Communication Fundamentals](/course-communication-fundamentals) is for learners who understand English and cannot speak it yet. If you cannot read simple English, start with [Basic Spoken English](/course-spoken-english), explained in Hindi or Bengali. A teacher hears you in the consultation before you pay anything.",
      },
      { t: "cta", course: "/course-communication-fundamentals" },
    ],
  },

  "/college-admission-interview-english": {
    path: "/college-admission-interview-english",
    eyebrow: "Admission interviews",
    breadcrumb: "College admission interviews in English",
    h1: "College admission interviews in English",
    h1Accent: "BBA, BMS, Hotel Management and more",
    standfirst: `${AUDIENCE} If a college you applied to asks for an interview or a group discussion, the round is spoken English, not an exam paper.`,
    shortAnswer:
      "For learners 16+, in Class 11 or 12 or past it. Some colleges hold a personal interview or a group discussion for programmes such as BBA, BMS and Hotel Management. The panel is usually listening for a clear introduction, a reason for choosing the course, and how you handle a discussion. GDPI & Interview Preparation trains those rounds in live classes of about 6 learners.",
    image: IMG.interview,
    alt: "A mock interview panel in a live online class",
    waMessage:
      "Hi, I'm 16 or older and in or past Class 12. I have a college admission interview or group discussion coming up. I'd like a course consultation for GDPI & Interview Preparation. My date: ___.",
    ctaTitle: "Admission interview coming up?",
    ctaBody: "Take the level check, then book a consultation.",
    faqTitle: "College admission interviews: questions",
    body: [
      {
        t: "p",
        text: "Each college sets its own process, and it changes from year to year. Read the admission page of every college you apply to and prepare for the round it names. This guide covers the speaking side only: what panels ask, and what goes wrong in English.",
      },
      { t: "h2", text: "The questions most panels start with" },
      {
        t: "ul",
        items: [
          "Tell us about yourself.",
          "Why this course, and why this college?",
          "What do you do besides your studies?",
          "Where do you see yourself after the course?",
          "In a group discussion: a topic is given and the group has a few minutes to talk.",
        ],
      },
      { t: "h2", text: "Five slips teachers hear in admission practice" },
      {
        t: "ol",
        items: [
          '**Opening with marks and stopping.** "I got 78 percent." The panel has your marks. Say what you enjoyed, then what you want next.',
          '**A vague reason.** "Because this course has scope." Every candidate says it. One specific thing you noticed or did is what gets remembered.',
          "**A recited answer in a flat voice.** Memorised paragraphs are easy to hear. Keep the first sentence and your example, and say the rest fresh.",
          '**One-word answers.** "Yes." "No." and then silence. Add one sentence of reason every time.',
          '**Talking over others in the group discussion.** Or the opposite: waiting for a gap that does not come, then speaking for 20 seconds on a point no one followed. A short opening line, such as "I\'d like to add to that", fixes both.',
        ],
      },
      { t: "h2", text: "One exercise from class: the 90-second why" },
      {
        t: "example",
        label: "The 90-second why",
        lines: [
          'Question: "Why do you want to join this course?"',
          "1. What you did or saw that made you interested (one real example).",
          "2. What you want to learn.",
          "3. What you will do with it next.",
          "A partner stops you at 90 seconds and tells you which part they would remember.",
        ],
      },
      { t: "h2", text: "Is this the right course for you?" },
      {
        t: "p",
        text: '[GDPI & Interview Preparation](/course-gdpi-preparation) is for learners who already speak English and have an interview or discussion in the next few weeks. It does not get you into a college; admission is the college\'s decision. If you cannot yet speak in full sentences, take the [level check](/english-speaking-level-test) first. "Not yet" is a real answer, and you hear it before you pay.',
      },
      { t: "cta", course: "/course-gdpi-preparation" },
    ],
  },

  "/first-year-college-english": {
    path: "/first-year-college-english",
    eyebrow: "First year",
    breadcrumb: "First year at college in English",
    h1: "Your first year at college in English",
    h1Accent: "presentations, group projects and speaking up in class",
    standfirst: `${AUDIENCE} You follow the lecture. The hard part is saying something in it.`,
    shortAnswer:
      "For learners 16+, in Class 11 or 12 or past it. In the first year of college you present, work in groups and are asked questions in English, often with people you have just met. Each of those is a speaking skill you can practise. Communication Fundamentals is a live course of about 6 learners for adults who understand English but cannot speak it yet.",
    image: IMG.groupClass,
    alt: "Learners in a live online English class",
    waMessage:
      "Hi, I'm 16 or older and starting my first year of college. I understand English but go quiet when I have to present or speak in class. I'd like a course consultation for Communication Fundamentals.",
    ctaTitle: "Quiet in class?",
    ctaBody: "Take the level check, then book a consultation.",
    faqTitle: "First year at college: questions",
    body: [
      {
        t: "p",
        text: "In school you could stay quiet and still do well. In college a presentation, a group project and a viva all need your voice. This guide covers the three places new students tell us they freeze, and one thing to practise for each.",
      },
      { t: "h2", text: "Presentations" },
      {
        t: "p",
        text: "Most first-year presentations are two to five minutes with slides. The slip teachers hear most is reading the slide aloud. The audience reads faster than you speak, so the slide becomes background and the talk goes flat.",
      },
      { t: "h2", text: "Group projects" },
      {
        t: "p",
        text: 'In a group the decisions are made quickly, usually in the first ten minutes. If you stay quiet then, the work you get is the work that is left. One sentence to enter with: "I can take the research. Who is doing the slides?"',
      },
      { t: "h2", text: "Five slips teachers hear from first-year students" },
      {
        t: "ol",
        items: [
          "**Reading the slide.** Say one idea per slide in your own words. Look up between sentences.",
          '**Starting with an apology.** "Sorry, my English is weak." You have asked the room to expect less. Start with the topic.',
          '**"Today I will be telling about..."** "Today I\'ll talk about..." is shorter and sounds natural.',
          '**"Sir, one doubt."** Closer to "Could I ask a question?" Both are understood; the second sounds like a student who is part of the discussion.',
          '**Filling silence with "basically" and "actually".** A pause of one second sounds confident. Fillers every sentence do not.',
        ],
      },
      { t: "h2", text: "One exercise from class: the three-slide talk" },
      {
        t: "example",
        label: "The three-slide talk",
        lines: [
          "Pick a topic you know: your hometown, a hobby, a subject you like.",
          "Three slides, one idea each, five words at most on a slide.",
          "Speak for two minutes without reading.",
          "A partner asks one question at the end. You answer in one or two sentences.",
        ],
      },
      { t: "h2", text: "Is this the right course for you?" },
      {
        t: "p",
        text: "[Communication Fundamentals](/course-communication-fundamentals) is for learners who understand English and cannot speak it yet. If you already speak but freeze in front of a group, the [level check](/english-speaking-level-test) may point you to a different course, and a teacher confirms it in the consultation. We do not teach your college subjects or coach for exams.",
      },
      { t: "cta", course: "/course-communication-fundamentals" },
    ],
  },

  "/first-job-interview-after-12th": {
    path: "/first-job-interview-after-12th",
    eyebrow: "First job",
    breadcrumb: "First job interview after 12th",
    h1: "Your first job interview after 12th",
    h1Accent: "answers in English",
    standfirst: `${AUDIENCE} Interviewers for a first job do not expect a work history. They listen for clear answers.`,
    shortAnswer:
      "For learners 16+, in Class 11 or 12 or past it. A first-job interview in English usually starts with introducing yourself, why you want the job, and whether you can work the hours. You can practise all of it out loud. Interactive Speaking is a live course of about 6 learners for people who can put sentences together and freeze under pressure. We do not place anyone in a job.",
    image: IMG.interview,
    alt: "A mock interview in a live online class",
    waMessage:
      "Hi, I'm 16 or older and in or past Class 12. I have a first job interview in English coming up. I'd like a course consultation for Interactive Speaking. My interview date: ___.",
    ctaTitle: "First interview coming up?",
    ctaBody: "Take the level check, then book a consultation.",
    faqTitle: "First job interview: questions",
    body: [
      {
        t: "p",
        text: "A first interview has a short list of questions, and most of them repeat. That is good news: you can prepare answers and say them aloud until they sound like you.",
      },
      { t: "h2", text: "The questions to expect" },
      {
        t: "ul",
        items: [
          "Tell me about yourself.",
          "Why do you want this job?",
          "Can you work these hours or shifts?",
          "What did you do after Class 12?",
          "Do you have any questions for us?",
        ],
      },
      { t: "h2", text: "Five slips teachers hear in first-interview practice" },
      {
        t: "ol",
        items: [
          "**The whole life story.** Family, school, hobbies, everything, and no answer to the question. Keep to four sentences: who you are, what you studied, one thing you have done, why this job.",
          '**"I am fresher, I have no experience."** True, and it ends the answer. Say what you have done: a college task, a part-time job, helping at a shop, a course.',
          '**Saying "yes" to a question you did not understand.** Ask "Could you repeat that, please?" Interviewers prefer it.',
          '**"I need a job."** It is honest and it is not enough. Add what you want to learn or do there.',
          '**"I can do any work."** It sounds flexible and says nothing. Name two things you can do well and one you want to learn.',
        ],
      },
      { t: "h2", text: "One exercise from class: the four-sentence introduction" },
      {
        t: "example",
        label: "The four-sentence introduction",
        lines: [
          "1. My name is ___ and I live in ___.",
          "2. I am in Class 12 (or finished it in ___) with ___ as my subjects.",
          "3. Since then I have ___ (a task, a job, a course, helping someone).",
          "4. I'd like this job because ___.",
          "Say it out loud five times. Each time, change one word so it sounds like you and not like a script.",
        ],
      },
      { t: "h2", text: "Is this the right course for you?" },
      {
        t: "p",
        text: "[Interactive Speaking](/course-interactive-speaking) is for learners whose English is mostly fine and who freeze, ramble or go silent under pressure. If you cannot yet put sentences together, the [level check](/english-speaking-level-test) points you to an earlier course. We do not find jobs for anyone or promise one.",
      },
      { t: "cta", course: "/course-interactive-speaking" },
    ],
  },
};

export const CLASS_12_VIDEO_LABEL = VIDEO_NOTE;
