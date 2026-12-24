import type { ArticleBody } from "./blocks";

/** /blog/is-a-live-english-class-right-for-you (24 December 2026, see BUYER-MINDS-DEC-2026.md). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "People come to us with very different worries. Someone has an interview in three weeks. Someone manages ten people and is embarrassed about grammar. Someone paid for a course last year and stopped after a month. Find the line closest to yours. Some of the answers are no.",
  },
  { t: "h2", text: "Yes, this is what we do" },
  {
    t: "table",
    caption: "Your worry, and what we would suggest.",
    head: ["What you may be thinking", "Our answer"],
    rows: [
      [
        "“I understand everything but I cannot speak.”",
        "Communication Fundamentals, ₹1,399/month. You speak in every class and get corrected.",
      ],
      [
        "“I cannot make a full sentence, and people may laugh.”",
        "Basic Spoken English, ₹1,199/month. The teacher explains in Hindi or Bengali, and the others are at your level.",
      ],
      [
        "“I am senior at work. I don’t want anyone to know.”",
        "Interactive Speaking, ₹1,599/month, about 6 learners. Only teachers hear what you record in Bolo.",
      ],
      [
        "“I speak, but my grammar slips in long answers.”",
        "Intermediate English Communication, ₹1,999/month.",
      ],
      [
        "“My interview or GD is a few weeks away.”",
        "GDPI & Interview Preparation, ₹4,999, 13 classes in 4 weeks. If you have less than 4 weeks, ask us before you pay.",
      ],
    ],
  },
  { t: "h2", text: "Maybe. Talk to a teacher first" },
  {
    t: "ul",
    items: [
      "**You left a course before.** Find out why. If the time did not suit you, a new course at the same time will end the same way. You pay us one month at a time.",
      "**Your shift changes every week.** We have afternoon, evening and night batches, and classes are recorded for revision. A recording cannot give you a turn to speak.",
      "**You are a parent paying for a son or daughter.** They must be 16 or older, and they should talk to the teacher themselves. A person who does not want to speak will not speak because the fee is paid.",
      "**Your interview is next week.** A course will not finish in time. Send a 2-minute voice note and a teacher will tell you what to fix first.",
    ],
  },
  { t: "h2", text: "No, please choose something else" },
  {
    t: "table",
    caption: "We would rather tell you now than after you pay.",
    head: ["You want", "Why we are not the place"],
    rows: [
      [
        "A class every day",
        "We have 2 or 3 live classes a week. Between them you can use Bolo whenever you like.",
      ],
      [
        "Someone to make you practise daily",
        "Bolo is there when you want it. We do not chase you.",
      ],
      [
        "To be fluent by next month",
        "Our courses run for months, and we do not promise fluency by a date.",
      ],
      ["A certificate or an IELTS score", "We do not give certificates or teach for exams."],
      [
        "Only one-to-one lessons",
        "Our courses are small groups. A private tutor suits you better.",
      ],
      ["A promise of a job", "Nobody can make that promise honestly."],
    ],
  },
  { t: "h2", text: "If you are worried about speaking in front of others" },
  {
    t: "p",
    text: "Most people feel this before the first class. In the consultation you speak for about a minute to a teacher and a small group, and you hear your level. You will know then how it feels, and there is nothing to pay.",
  },
  { t: "h2", text: "Still deciding?" },
  {
    t: "p",
    text: "Take the [1-minute level check](/english-speaking-level-test), read [the ten checks before you pay](/before-you-pay-spoken-english-course), and sleep on it. If our way of working suits you, book a consultation. If it does not, you have lost nothing. The question of daily classes has [its own page](/blog/daily-english-class-or-2-3-a-week).",
  },
  { t: "cta", course: "/course-interactive-speaking" },
];
