import type { ArticleBody } from "./blocks";

/**
 * /blog/english-fluency-course-which-level
 * Demand (OpenRush, India, Nov 2026): "english speaking fluency course" ~1,000/mo,
 * "english fluency course" ~880/mo, "fluent english speaking course" ~1,000/mo,
 * "professional english speaking course" ~720/mo.
 */
export const body: ArticleBody = [
  {
    t: "p",
    text: "Most English courses in India call themselves fluency courses. The label covers four different problems: you cannot build the sentence, you build it slowly and with mistakes, you know it and freeze, or you are fine until someone judges you. Each one needs a different course, and the wrong one can cost you three to six months.",
  },

  { t: "h2", text: "Fluency and accuracy" },
  {
    t: "p",
    text: "Teachers separate the two. Fluency is how smoothly you keep talking, without long pauses or translating in your head. Accuracy is how correct the English is. Plenty of professionals write correct emails and go quiet in meetings. Plenty of others talk fast with a tense error in every line. Most people searching for a fluency course have one of these gaps, rarely both.",
  },
  {
    t: "p",
    text: "Cambridge English estimates about 180–200 guided learning hours to reach A2 on the CEFR scale, 350–400 for B1 and 500–600 for B2, counted from zero. Our courses run 3 live classes a week: about 14 live hours a month. The practice you do between classes, whenever you have 15 minutes, matters as much as the classes. Treat any promise of fluency in a month as an advert.",
  },

  { t: "h2", text: "Find your level in a minute" },
  {
    t: "table",
    caption: "Pick the first row that is true for you today.",
    head: ["Can you do this out loud?", "Your gap", "Rough CEFR"],
    rows: [
      ["Introduce yourself for 30 seconds without stopping", "Building sentences", "Below A2"],
      ["Talk about your day for 60 seconds, with errors and fillers", "Accuracy and flow", "A2–B1"],
      [
        "Write it correctly, then go silent in a meeting or call",
        "Speaking under pressure",
        "B1–B2",
      ],
      [
        "Chat easily, then lose structure in an interview",
        "Answers under judgement",
        "B1 and above",
      ],
    ],
  },
  {
    t: "p",
    text: "Not sure? The [1-minute level check](/english-speaking-level-test) asks four can-do questions, then your goal and deadline, and suggests one course. A teacher confirms it in the live course consultation.",
  },

  { t: "h2", text: "Which course for which gap" },
  {
    t: "table",
    caption: "Fees inclusive of taxes. Live online, about 6 per batch, 3 classes a week.",
    head: ["Your gap", "Course", "Format and fee", "Course length"],
    rows: [
      [
        "Building sentences",
        "[Communication Fundamentals](/course-communication-fundamentals)",
        "36 sessions · 3 × 70 min a week · ₹1,399/month",
        "36 sessions in 3 months, extendable",
      ],
      [
        "Accuracy and flow",
        "[Intermediate English Communication](/course-intermediate-english)",
        "48 sessions · 3 × 70 min a week · ₹1,999/month",
        "48 sessions in 4 months, extendable",
      ],
      [
        "Speaking under pressure",
        "[Interactive Speaking](/course-interactive-speaking)",
        "36 sessions · 3 × 70 min a week · ₹1,599/month",
        "36 sessions in 3 months, extendable",
      ],
      [
        "Answers under judgement",
        "[GDPI & Interview Preparation](/course-gdpi-preparation)",
        "13 classes in 4 weeks · ₹4,999",
        "4 weeks, before the interview",
      ],
    ],
  },
  {
    t: "p",
    text: "You pay one month at a time, with no EMI or auto-debit. Communication Fundamentals starts with a complete brush-up of the basics, so it suits anyone who learnt English at school and lost it; when you are stuck on a word or a grammar point, the teacher can explain it in [Hindi or Bengali](/course-communication-fundamentals#hindi-bengali-support). Classes and speaking practice stay in English.",
  },

  { t: "h2", text: "Mistakes we see often" },
  {
    t: "ul",
    items: [
      "Someone who cannot yet build a sentence buys a conversation app or a 1:1 chat tutor. Start with Communication Fundamentals: the brush-up first, then full sentences.",
      "A B1 professional buys a grammar course. They know the rules already; they need practice under pressure.",
      "Someone buys GDPI & Interview Preparation for general fluency. It is a one-month sprint that assumes you already talk.",
      "Someone buys three courses at once. Fix one gap first.",
    ],
  },

  { t: "h2", text: "Who this is not for" },
  {
    t: "p",
    text: "Anyone under 16, anyone who needs an exam score or certificate, anyone who wants 1:1 lessons or a daily class, anyone outside India, and anyone who cannot keep 3 fixed live classes a week for at least two months.",
  },
  {
    t: "cta",
    course: "/course-consultation",
  },
];
