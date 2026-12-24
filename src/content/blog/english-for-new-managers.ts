import type { ArticleBody } from "./blocks";

/** /blog/english-for-new-managers (24 December 2026). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "**As a new manager, use short, direct sentences: name the task, the date and what finished work looks like. For feedback, talk about the work, not the person.** You can be clear without being harsh.",
  },
  {
    t: "p",
    text: "As a team member you mostly answered questions in English. As a manager you start the conversations, and some of them are uncomfortable: work that is late, a mistake that reached the client, a person who is upset. You may do this easily in Hindi or Bengali and find that in English you sound either too soft or too harsh.",
  },
  { t: "h2", text: "Giving work clearly" },
  {
    t: "p",
    text: "“Please look into this” leaves the other person guessing. Say the task, the date and what a finished job looks like.",
  },
  {
    t: "table",
    caption: "Vague requests, and versions people can act on.",
    head: ["Instead of", "Say"],
    rows: [
      [
        "“Please look into this.”",
        "“Please find out why these three orders failed. Send me the reason by 5 today.”",
      ],
      [
        "“Do it as soon as possible.”",
        "“I need it by Wednesday noon. Is that possible with your other work?”",
      ],
      [
        "“You should have told me.”",
        "“Next time, tell me the same day, even if you don’t have a solution.”",
      ],
      ["“Any doubts?”", "“Can you tell me what you will do first?”"],
    ],
  },
  { t: "h2", text: "Telling someone their work is not good enough" },
  {
    t: "p",
    text: "Speak about the work and what it caused. Keep words like “careless” or “always” out of it, because the person will argue with the word and forget the problem. Do this in private.",
  },
  {
    t: "clock",
    title: "A two-minute feedback talk",
    parts: [
      { seconds: 20, label: "Fact", line: "“Yesterday’s report had last month’s figures in it.”" },
      { seconds: 20, label: "Effect", line: "“The client saw it before we did, and called me.”" },
      { seconds: 50, label: "Listen", line: "“What happened?” Then stay quiet." },
      {
        seconds: 30,
        label: "Next step",
        line: "“From Monday, please have Anu check it before it goes out.”",
      },
    ],
    say: "The longest part is theirs. Your own lines take about a minute.",
  },
  { t: "h2", text: "Saying no to your team" },
  {
    t: "example",
    label: "Clear and still polite",
    lines: [
      "“I can’t approve leave for that week, because two people are already away. Can you take the week after?”",
      "“I can’t promise a promotion. I can tell you what I will need to see by June.”",
      "“I understand it’s frustrating. The decision will stay, and I’ll explain why.”",
    ],
  },
  { t: "h2", text: "Running a one-to-one" },
  {
    t: "p",
    text: "Ask open questions and wait. Silence feels long in a second language, so new managers often fill it by answering their own question. Count to five in your head.",
  },
  {
    t: "ul",
    items: [
      "“What is taking most of your time this week?”",
      "“What is stuck, and who can unblock it?”",
      "“Is there something I should do differently?”",
      "“So we have agreed two things. You will…, and I will…”",
    ],
  },
  { t: "h2", text: "Which language should you use?" },
  {
    t: "p",
    text: "If the whole team is comfortable in Hindi or Bengali, a hard conversation may go better there. Use English when someone in the room does not share the language, and for anything you write down. Being clear matters more than which language you choose.",
  },
  { t: "h2", text: "Practise the hard one aloud" },
  {
    t: "p",
    text: "Pick one conversation you have been postponing. Write only the first sentence, the fact. Say it aloud three times, then have a friend play the other person and disagree with you. Most managers prepare the first line and get lost at the second.",
  },
  {
    t: "p",
    text: "You will also be speaking upwards more often. See [how to speak to senior management](/blog/how-to-speak-to-senior-management-in-english).",
  },
  { t: "h2", text: "Which kind of help do you need?" },
  {
    t: "ul",
    items: [
      "**You know what to say but freeze when someone argues:** [Interactive Speaking](/course-interactive-speaking), ₹1,599/month. Role-plays where the other person pushes back.",
      "**You lead calls easily but the same grammar mistakes repeat:** [Intermediate English Communication](/course-intermediate-english), ₹1,999/month.",
      "**You want to learn management itself:** choose a management course. We teach the English, not the job.",
    ],
  },
  { t: "cta", course: "/course-interactive-speaking" },
];
