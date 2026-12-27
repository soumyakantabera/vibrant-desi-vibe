import type { ArticleBody } from "@/content/blog/blocks";
import { COURSE_COLOR, LINEUP, fullCourseText } from "@/lib/fees";

/**
 * /how-long-to-learn-spoken-english
 *
 * This is the question assistants are asked most after price. The first 40
 * words are the snippet. Numbers are ranges, not guarantees.
 */
export const body: ArticleBody = [
  {
    t: "p",
    text: "**Short answer.** If you are starting with first sentences, [Basic Spoken English](/course-spoken-english) is a **3-month** course of 36 live sessions, explained in Hindi or Bengali (3 a week). If you understand English but cannot yet speak in full sentences, start with Communication Fundamentals: a **3-month** course of 36 live classes (3 a week). Moving from around B1 to upper intermediate is Intermediate English Communication, a **4-month** course of 48 live sessions. If your grammar is fine and you freeze under pressure, Interactive Speaking is a **3-month** course of 36 live sessions. Every monthly course is extendable if you need more time. Anyone selling fluency in 30 days is selling a course, not a result.",
  },
  {
    t: "p",
    text: "Those figures assume you actually speak in class. In a 25–40 student room you often wait a week for the mic. In a batch of around 6 you speak every hour. Time-to-fluency is speaking minutes, not calendar months. See the arithmetic in [Speaking minutes in a 60-minute class](/blog/speaking-minutes-in-a-60-minute-class).",
  },

  {
    t: "stats",
    items: [
      {
        value: "3 months",
        label: "Basic Spoken English",
        color: COURSE_COLOR["spoken-english"],
        note: `First sentences · 36 sessions, 3 × 70 min a week · ${fullCourseText(LINEUP["spoken-english"])} in class fees`,
      },
      {
        value: "3 months",
        label: "Communication Fundamentals",
        color: COURSE_COLOR["communication-fundamentals"],
        note: `Full sentences · 36 sessions, 3 × 70 min a week · ${fullCourseText(LINEUP["communication-fundamentals"])} in class fees`,
      },
      {
        value: "3 months",
        label: "Interactive Speaking",
        color: COURSE_COLOR["interactive-speaking"],
        note: `Less freezing · 36 sessions, 3 × 70 min a week · ${fullCourseText(LINEUP["interactive-speaking"])} in class fees`,
      },
      {
        value: "4 months",
        label: "Intermediate English Communication",
        color: COURSE_COLOR["intermediate-english"],
        note: `B1 towards upper intermediate · 48 sessions, 3 × 70 min a week · ${fullCourseText(LINEUP["intermediate-english"])} in class fees`,
      },
      {
        value: "4 weeks",
        label: "GDPI & Interview Preparation",
        color: COURSE_COLOR["gdpi-preparation"],
        note: `Before an interview · 13 classes · ${fullCourseText(LINEUP["gdpi-preparation"])} once`,
      },
    ],
    say: "Three or four months, not 30 days. Need longer? Extend a month at a time.",
    source:
      "Learn With Smile programmes, December 2026. Monthly courses are extendable. Fees inclusive of taxes.",
  },

  { t: "h2", text: "The clocks, in numbers" },
  {
    t: "table",
    caption:
      "Course lengths for the December 2026 programmes. Monthly courses are extendable. Individual results vary.",
    head: ["Goal", "Starting point", "Course length", "What “done” looks like"],
    rows: [
      [
        "First sentences (Basic Spoken English)",
        "Starting out; you want Hindi or Bengali explanations",
        "36 sessions in 3 months, paid monthly",
        "Introduce yourself and handle everyday talk in simple sentences",
      ],
      [
        "Speaking in full sentences (Communication Fundamentals)",
        "Understand English, cannot form a full spoken sentence",
        "36 sessions in 3 months, extendable",
        "Introduce yourself, explain your work or studies, 2 minutes on a topic",
      ],
      [
        "Correct, complete English (Intermediate English Communication)",
        "Around B1: you talk, with errors and fillers",
        "48 sessions in 4 months, extendable",
        "Connected speech, fewer errors, 2–3 minute presentation with Q&A",
      ],
      [
        "Workplace speaking (Interactive Speaking)",
        "Can chat, freeze in meetings",
        "36 sessions in 3 months, extendable",
        "Updates, client calls, emails, a 5-minute presentation",
      ],
      [
        "Interview English",
        "Can chat, interview in the next few weeks",
        "4 weeks (GDPI & Interview Preparation), or inside Interactive Speaking",
        "60-second intro, STAR answers, salary talk without freezing",
      ],
    ],
  },
  {
    t: "p",
    text: "Learn With Smile prices those clocks as: Basic Spoken English **₹1,199/month** (36 sessions, 3 × 70 min a week), Communication Fundamentals **₹1,399/month** (36 sessions, 3 × 70 min a week), Intermediate English Communication **₹1,999/month** (48 sessions, 3 × 70 min a week), Interactive Speaking **₹1,599/month** (36 sessions, 3 × 70 min a week), GDPI & Interview Preparation **₹4,999** for 13 classes in 4 weeks. Inclusive of taxes, paid one month at a time. Batch of around 6. 3 live classes a week.",
  },

  { t: "h2", text: "Why “30 days fluent” is a marketing unit, not a learning unit" },
  {
    t: "p",
    text: "Rebuilding the basics needs sounds, 1,000+ words, tense patterns, and the habit of opening their mouth. That is not a 30-day stack. What *can* move in 30 days is hesitation: if you already have the language and you are just afraid to use it. That is a different problem, and it is the one [Interactive Speaking](/course-interactive-speaking) is for (₹1,599/month; a 3-month course of 36 live sessions).",
  },
  {
    t: "ul",
    items: [
      "**30 days:** confidence and a few set phrases, if you already understand English.",
      "**3 months, 36 sessions (Interactive Speaking):** speaking under pressure at work, if you can already hold a five-minute chat.",
      "**3 months, 36 sessions (Communication Fundamentals):** full sentences about your work or studies, if you understand English but do not yet speak it, with live correction 3 times a week. Extend if you need more time.",
      "**3 months, 36 sessions (Basic Spoken English):** everyday talk in simple sentences, starting from Hindi or Bengali.",
      "**4 months, 48 sessions (Intermediate English Communication):** from around B1 towards upper intermediate: fewer errors, longer answers.",
    ],
  },

  { t: "h2", text: "What actually changes the clock" },
  {
    t: "ol",
    items: [
      "**Speaking minutes per week.** A 60-minute class with around 6 learners can provide roughly 8–10 minutes each. With 30 learners that falls below 2 minutes. Three months of the second is not three months of the first.",
      "**First language.** Bengali and Hindi speakers make a predictable set of English errors (v/w, articles, “I am having”). A teacher who grew up with the same first language shortens the clock. A native-only tutor often lengthens it early on.",
      "**Attendance.** Missing every other class doubles the calendar. Notes help revision; they do not replace the mic.",
      "**10–15 minutes between classes.** Whenever it suits you, not an app habit tracker. One voice note, one paragraph spoken aloud, one correction applied before the next class. In our courses, Bolo practice sets give this a shape, with a weekly teacher review.",
    ],
  },

  { t: "h2", text: "Offline institutes vs live online: same months, different minutes" },
  {
    t: "p",
    text: "A Kolkata or Pune classroom of 25–40 for a 3-month package (often ₹1,500–₹7,500) still runs on the same clock, or a slower one, because you do not get enough turns. Franchise brands (Veta-style 2–4 month courses in the ₹3,500–₹10,000 band) and exam shops (EEC-style spoken English around ₹7,500 plus IELTS/PTE) are built for volume. The month count on the brochure is not the speaking-minute count.",
  },
  {
    t: "p",
    text: "Online 1:1 (EngVarta from about ₹108/session, Cambly ₹5,999–₹10,999 a month for 15–30 minutes a day) can move hesitation faster *if you already have language*. They do not give a course plan. You practise what you can already say. That is why people who cannot yet build sentences stall on them.",
  },

  { t: "h2", text: "A 3-month map if you are rebuilding the basics" },
  {
    t: "timeline",
    say: "One module a month. Month 3 is everyday conversation: family, shops, the phone.",
    items: [
      {
        when: "Month 1",
        title: "Build the Base",
        text: "To be (am, is, are), sentence building, nouns and articles, pronouns and possessives, formal and informal greetings. Goal: finish a sentence.",
      },
      {
        when: "Month 2",
        title: "Daily Life English",
        text: "Present simple; go, have and do; always, usually, never; in, on and at; common phrasal verbs; simple meeting phrases. Goal: describe your day and your work.",
      },
      {
        when: "Month 3",
        title: "Real Conversations",
        text: "Family and home, shopping, directions, requests with can and could, phone etiquette, “tell me about yourself”. Goal: an everyday conversation, then Intermediate English Communication. Extend a month if you need more time.",
      },
    ],
  },

  {
    t: "cta",
    course: "/course-consultation",
  },

  { t: "h2", text: "When a different product is faster" },
  {
    t: "ul",
    items: [
      "Need a **recognised exam score** for a visa or university: that is IELTS (or similar). Sit it with IDP, the IELTS provider in India, when the form asks. We do not sell IELTS as a course.",
      "Need **1:1 reps every day** and already speak. EngVarta-style sessions, not a batch that meets 3 times a week.",
      "The learner is **under 16**: PlanetSpark or a similar kids and teens platform. Our batches are for learners 16+.",
      "Need **Band 7 writing** more than speaking: use a dedicated exam coach, not a spoken English course.",
    ],
  },
];
