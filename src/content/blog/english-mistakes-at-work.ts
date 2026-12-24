import type { ArticleBody } from "./blocks";

/** /blog/english-mistakes-at-work (24 December 2026). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "**To avoid grammar mistakes while speaking English, stop trying to fix everything. Find the three mistakes you repeat, practise the correct sentence for each about your own work, and speak in shorter sentences.** Long sentences are where most slips happen.",
  },
  {
    t: "p",
    text: "You may have worked in English for years, and people understand you. The same few mistakes still come out on calls and in emails, and nobody mentions them. Colleagues are polite, or they make the same ones. These are the ones we would fix first, because they repeat many times a day.",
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
  { t: "h2", text: "When you hear the mistake while speaking" },
  {
    t: "p",
    text: "Correct it once, quickly, and carry on. Do not apologise and do not start the whole answer again. If the listener has the right fact, a small slip can stay.",
  },
  {
    t: "example",
    label: "On a call",
    lines: [
      "Fix it: “I have sent it yesterday. Sorry, I sent it yesterday. The client has not replied.”",
      "Let it go: “We discussed about the date and agreed on Friday.” The fact is clear, so continue.",
    ],
  },
  {
    t: "p",
    text: "Two habits help. Put one idea in one sentence. And say the time word first, because “yesterday” reminds you to use “sent”, and “since 2021” reminds you to use “have worked”.",
  },
  { t: "h2", text: "Is grammar really the problem?" },
  {
    t: "table",
    caption: "Two problems that feel the same from inside.",
    head: ["What happens to you", "What helps", "Course"],
    rows: [
      [
        "You speak easily, and the same mistakes keep coming out",
        "Learn the pattern, then use it in the same class",
        "[Intermediate English Communication](/course-intermediate-english), ₹1,999/month",
      ],
      [
        "Your grammar is fine in emails, but on calls the sentence does not come",
        "Practice under pressure, not more grammar",
        "[Interactive Speaking](/course-interactive-speaking), ₹1,599/month",
      ],
    ],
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
