import type { ArticleBody } from "./blocks";

/** /blog/english-mistakes-at-work (24 December 2026). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "You have worked in English for years, and people understand you. The same few mistakes still come out on calls and in emails, and nobody mentions them. Colleagues are polite, or they make the same ones. These are the ones we would fix first, because they repeat many times a day.",
  },
  { t: "h2", text: "Small words that do not belong" },
  {
    t: "table",
    caption: "Take the extra word out, or change it.",
    head: ["Common", "Correct", "Why"],
    rows: [
      [
        "Let’s discuss about the budget.",
        "Let’s discuss the budget.",
        "“Discuss” needs no “about”",
      ],
      [
        "I will revert back to you.",
        "I will get back to you.",
        "“Revert” means go back to an earlier state",
      ],
      ["Please return back the form.", "Please return the form.", "“Return” already means back"],
      [
        "He is reporting me.",
        "He reports to me.",
        "“Reporting me” means he is complaining about you",
      ],
      [
        "I will explain you the process.",
        "I will explain the process to you.",
        "Explain something to someone",
      ],
      ["We are awaiting for approval.", "We are waiting for approval.", "“Await” takes no “for”"],
    ],
  },
  { t: "h2", text: "Tenses that change your meaning" },
  {
    t: "p",
    text: "These cost more than the small words, because the listener gets a wrong fact.",
  },
  {
    t: "table",
    caption: "What you said, and what they heard.",
    head: ["You say", "They may hear", "Say this"],
    rows: [
      [
        "I am working here since 2021.",
        "Understood, but it sounds wrong",
        "I have worked here since 2021.",
      ],
      ["I have sent it yesterday.", "Is it done or not?", "I sent it yesterday."],
      [
        "I am having two years of experience.",
        "It is temporary",
        "I have two years of experience.",
      ],
      ["I will be completing by Friday.", "Still working on Friday", "I will finish it by Friday."],
      [
        "If I will get approval, I will start.",
        "Understood, but it sounds wrong",
        "If I get approval, I will start.",
      ],
    ],
  },
  { t: "h2", text: "Polite phrases that say nothing" },
  {
    t: "p",
    text: "“Please do the needful” is normal in many Indian offices. A person outside India may not know it, and even inside India it does not say what to do. Name the action and the date.",
  },
  {
    t: "example",
    label: "The same mail, clearer",
    lines: [
      "Before: “PFA the invoice. Kindly do the needful at the earliest.”",
      "After: “The invoice is attached. Please approve it by Thursday so we can pay the vendor this week.”",
    ],
  },
  { t: "h2", text: "Find your own three" },
  {
    t: "p",
    text: "Do not try to fix all of these. Most people make three or four mistakes again and again. Find yours.",
  },
  {
    t: "ol",
    items: [
      "Record yourself explaining yesterday’s work for two minutes.",
      "Write down exactly what you said, mistakes included.",
      "Mark the ones that appear twice or more.",
      "Choose three. Write the correct sentence for each, about your real work.",
      "Say those three sentences before a call, whenever you remember. After two weeks, record again.",
    ],
  },
  {
    t: "p",
    text: "You will miss some of your own mistakes, because they sound right to you. Ask a colleague whose English you trust to listen to the recording, or send [a 2-minute voice note](/english-speaking-level-test) after the level check and a teacher will write back.",
  },
  { t: "h2", text: "What you can leave alone" },
  {
    t: "p",
    text: "Your accent, if people understand you. Short sentences. Indian words such as “lakh” with Indian colleagues. “Prepone” is well understood in India too, but say “move it earlier” to someone abroad.",
  },
  {
    t: "p",
    text: "For better email lines, see [five email phrases that sound more professional](/blog/5-email-phrases-that-sound-more-professional).",
  },
  { t: "cta", course: "/course-intermediate-english" },
];
