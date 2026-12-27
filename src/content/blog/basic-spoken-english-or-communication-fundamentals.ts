import type { ArticleBody } from "./blocks";

/** /blog/basic-spoken-english-or-communication-fundamentals (24 December 2026). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "These are the two courses people start with, and most people asking about one should at least look at the other. The fee should not decide it. The difference is ₹200 a month, while the wrong level can waste a whole month.",
  },
  { t: "h2", text: "Side by side" },
  {
    t: "table",
    caption: "Fees include taxes and are paid one month at a time.",
    head: ["", "Basic Spoken English", "Communication Fundamentals"],
    rows: [
      [
        "For you if",
        "You cannot make simple sentences yet",
        "You understand simple English but cannot say it",
      ],
      [
        "Explained in",
        "Hindi or Bengali",
        "English, with Hindi or Bengali help when you are stuck",
      ],
      ["Classes", "3 a week, 70 minutes", "3 a week, 70 minutes"],
      ["Whole course", "36 sessions, 42 live hours", "36 sessions, 42 live hours"],
      [
        "Inside a class",
        "20 min grammar, then 50 min speaking",
        "A brush-up point, then speaking turns",
      ],
      ["Length", "3 months, extendable", "3 months, extendable"],
      ["Fee", "₹1,199/month", "₹1,399/month"],
      ["Batch", "About 6, same teacher", "About 6, same teacher"],
      ["Next step", "Communication Fundamentals", "Intermediate English Communication"],
    ],
  },
  {
    t: "p",
    text: "The class time is the same: 36 live sessions of 70 minutes in 3 months, 3 a week. What differs is the starting point and the language of the explanation.",
  },
  { t: "h2", text: "Three questions that decide it" },
  {
    t: "path",
    title: "Basic or Fundamentals?",
    steps: [
      {
        q: "Can you write three correct sentences about yesterday?",
        exitOn: "no",
        exit: "[Basic Spoken English](/course-spoken-english)",
      },
      {
        q: "Can you follow a teacher who explains in simple English?",
        exitOn: "no",
        exit: "[Basic Spoken English](/course-spoken-english)",
      },
      {
        q: "Do you already speak in full sentences at work or in class?",
        exitOn: "yes",
        exit: "Neither. Look at [Intermediate](/course-intermediate-english) or [Interactive Speaking](/course-interactive-speaking)",
      },
    ],
    end: "Choose [Communication Fundamentals](/course-communication-fundamentals). If you are close to the line, choose by language: explained in Hindi or Bengali, or taught in English.",
    say: "A teacher hears you speak before you pay. You can change your mind then.",
  },
  { t: "h2", text: "When neither is right" },
  {
    t: "ul",
    items: [
      "You talk fairly easily but tenses and fillers let you down: [Intermediate English Communication](/course-intermediate-english), ₹1,999/month.",
      "You know the words and freeze in front of people: [Interactive Speaking](/course-interactive-speaking), ₹1,599/month.",
      "You already speak and have an interview within weeks: [GDPI & Interview Preparation](/course-gdpi-preparation), ₹4,999 for 13 classes in 4 weeks.",
      "You are under 16, or want a daily class: we do not run one.",
    ],
  },
  { t: "h2", text: "See the first month before you decide" },
  {
    t: "p",
    text: "Both course pages show an example first month, class by class: [Basic, week by week](/course-spoken-english#month-plan) and [Fundamentals, week by week](/course-communication-fundamentals#month-plan). If the first week of Fundamentals looks too easy, you may belong a level higher. If it looks hard to follow, start with Basic.",
  },
  {
    t: "p",
    text: "Still between the two? Take the [1-minute level check](/english-speaking-level-test). A score of 0–2 points to Basic and 3–4 to Fundamentals.",
  },
  { t: "cta", course: "/course-consultation" },
];
