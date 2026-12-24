import type { ArticleBody } from "./blocks";

/** /blog/english-for-parent-teacher-meetings (24 December 2026). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "You know your child better than anyone in that classroom. Then the teacher speaks in quick English, you nod, and on the way home you think of the question you wanted to ask. A PTM is short and the topics hardly change, so you can prepare for it.",
  },
  { t: "h2", text: "Before you go: choose three questions" },
  {
    t: "p",
    text: "Write them down in simple English and say each one aloud five times. Keep the paper in your hand during the meeting. Nobody minds.",
  },
  {
    t: "table",
    caption: "Pick one from each row.",
    head: ["Topic", "Ask"],
    rows: [
      ["Studies", "“How is Ananya doing in maths?” · “Which chapter is difficult for her?”"],
      ["Behaviour", "“Is he attentive in class?” · “Does he have friends in the class?”"],
      ["Next step", "“What should we practise at home?” · “How much time should it take?”"],
    ],
  },
  { t: "h2", text: "How the meeting goes" },
  {
    t: "timeline",
    items: [
      {
        when: "Start",
        title: "Say who you are",
        text: "“Good morning, ma’am. I’m Ananya’s mother, class 4B.”",
      },
      {
        when: "Middle",
        title: "Ask, then listen",
        text: "“How is she doing in maths?” Let the teacher finish before your next question.",
      },
      {
        when: "If you are lost",
        title: "Stop and check",
        text: "“Sorry, I didn’t follow. Could you please say that again slowly?”",
      },
      {
        when: "End",
        title: "Repeat the plan",
        text: "“So we will practise tables for two weeks. Thank you, ma’am.”",
      },
    ],
    say: "Repeating the plan is worth it. You will both remember the same thing.",
  },
  { t: "h2", text: "When you have to explain a problem" },
  {
    t: "p",
    text: "Say what happened, since when, and what you want. Three short sentences do the job.",
  },
  {
    t: "example",
    label: "A change at home",
    lines: [
      "Her grandfather was ill last month, so she missed some homework.",
      "She is worried about the test.",
      "Could you please give her a little more time?",
    ],
  },
  {
    t: "example",
    label: "A problem in class",
    lines: [
      "He says he cannot see the board from the last bench.",
      "We are getting his eyes checked this week.",
      "Could he sit in front until then?",
    ],
  },
  { t: "h2", text: "Small mistakes to fix before the day" },
  {
    t: "table",
    caption: "Common in India, easy to change.",
    head: ["Instead of", "Say"],
    rows: [
      ["“My son is not doing study.”", "“My son isn’t studying enough.”"],
      ["“She is weak in the maths.”", "“She finds maths difficult.”"],
      ["“Please do one favour.”", "“Could you please help us with one thing?”"],
      ["“He is telling that…”", "“He says that…”"],
      ["“What is his problem?”", "“Is there anything we should know?”"],
    ],
  },
  { t: "h2", text: "If the English itself is the hard part" },
  {
    t: "p",
    text: "Learning ten sentences will get you through one meeting. Answering whatever the teacher says next takes practice with a person. [Basic Spoken English](/course-spoken-english) starts from first sentences, explained in Hindi or Bengali (₹1,199/month). If you already follow the teacher and only struggle to reply, look at [Communication Fundamentals](/course-communication-fundamentals) (₹1,399/month).",
  },
  { t: "cta", course: "/course-spoken-english" },
];
