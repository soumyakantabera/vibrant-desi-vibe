import type { ArticleBody } from "./blocks";

/** /blog/daily-english-class-or-2-3-a-week (24 December 2026, see BUYER-MINDS-DEC-2026.md). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "“Is the class daily?” is a fair question. If you want English quickly, a class every day sounds like the serious choice. We do not run daily classes, so here is how our week works, who it suits, and who should look elsewhere.",
  },
  { t: "h2", text: "What a week looks like with us" },
  {
    t: "table",
    caption: "Live classes in each course. Fees include taxes.",
    head: ["Course", "Live classes a week", "Fee"],
    rows: [
      ["Basic Spoken English", "2 of 90 minutes", "₹1,199/month"],
      ["Communication Fundamentals", "3 of 60 minutes", "₹1,399/month"],
      ["Interactive Speaking", "2 of 90 minutes", "₹1,599/month"],
      ["Intermediate English Communication", "2 of 90 minutes", "₹1,999/month"],
      ["GDPI & Interview Preparation", "13 classes in 4 weeks", "₹4,999 in all"],
    ],
  },
  { t: "h2", text: "What happens on the other days" },
  {
    t: "p",
    text: "That is up to you. [Bolo](/bolo), our practice app, has practice sets, video lessons and speaking tasks you can record. Open it on the metro, on Sunday, or not at all this week. Nobody marks you absent. Your teacher reviews what you send once a week.",
  },
  { t: "h2", text: "Ask what you will do in the class" },
  {
    t: "p",
    text: "The number of classes tells you little on its own. Before you pay any institute, daily or not, ask these four questions.",
  },
  {
    t: "ol",
    items: [
      "How many people are in the batch, and how long will I speak in one class?",
      "Who corrects me, and is it the same teacher next month?",
      "What happens when I miss a class?",
      "Can I really attend at that time for three or four months?",
    ],
  },
  {
    t: "p",
    text: "The last one decides most cases. Look at your past two weeks and count the evenings you were actually free. If it was two or three, a daily batch means missed classes you have paid for.",
  },
  { t: "h2", text: "Which one suits you?" },
  {
    t: "path",
    title: "Three quick questions",
    steps: [
      {
        q: "Do you want a teacher with you every single day?",
        exitOn: "yes",
        exit: "Choose a daily class somewhere else. We do not have one.",
      },
      {
        q: "Can you attend 2 or 3 fixed classes a week?",
        exitOn: "no",
        exit: "Wait until you can. Paying now will not help you.",
      },
      {
        q: "Are you happy to practise on your own when you want to?",
        exitOn: "no",
        exit: "You will still learn in class, but more slowly. Tell the teacher at the start.",
      },
    ],
    end: "Our week suits you. Take the level check and see which course fits.",
  },
  { t: "h2", text: "When a daily class is the better choice" },
  {
    t: "p",
    text: "You may be between jobs or on a long break, with free mornings, and you know you do nothing without a fixed class. Then a daily batch elsewhere can be a sensible choice. Check the batch size and the refund rule before you pay.",
  },
  { t: "cta", course: "/course-communication-fundamentals" },
];
