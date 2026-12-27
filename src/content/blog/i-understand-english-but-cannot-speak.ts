import type { ArticleBody } from "./blocks";

/** /blog/i-understand-english-but-cannot-speak (24 December 2026). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "You follow a film with subtitles. You read an email and know exactly what it says. Then someone asks you a question in English and the answer sits in your head, complete, in your own language. Nothing comes out. You know the English. You have had very little practice saying it.",
  },
  { t: "h2", text: "Recognition is not recall" },
  {
    t: "p",
    text: "When you read or listen, the words are given to you. Your brain only has to say “yes, I know this one”. When you speak, nobody gives you anything. You have to find the word, choose the tense, put it in order and say it, while a person waits.",
  },
  {
    t: "p",
    text: "Years of school English train the first skill and test it in exams. Few of us were ever asked to speak in class for more than a line. So expect it to be clumsy at first, and get someone to correct you.",
  },
  { t: "h2", text: "Find your gap in two minutes" },
  {
    t: "p",
    text: "Record yourself on your phone answering this: “What did you do yesterday, and what will you do tomorrow?” Speak for one minute. Then write the same answer. Compare the two.",
  },
  {
    t: "table",
    caption: "What the comparison tells you.",
    head: ["What happened", "Your gap", "What to work on"],
    rows: [
      [
        "The written answer is also broken or very short",
        "Building sentences",
        "Word order, simple past and future, and a few everyday sentence patterns, explained in your language if that helps",
      ],
      [
        "The written answer is fine, the spoken one has long gaps",
        "Recall",
        "Saying short sentences aloud, being corrected, saying them again",
      ],
      [
        "Alone it was fine, but you go blank with people",
        "Pressure",
        "Timed turns, questions you did not prepare, and role-plays in front of others",
      ],
      [
        "You spoke easily but with tense errors and fillers",
        "Accuracy",
        "Grammar corrected while you talk, and longer answers",
      ],
    ],
  },
  { t: "h2", text: "What to do, and what to do less of" },
  {
    t: "ul",
    items: [
      "Say it aloud, even alone in a room.",
      "Take one correction, then say the same sentence again the right way.",
      "Keep sentences short: “I finished the report. I sent it to my manager.” Two correct sentences beat one long broken one.",
      "Go easy on word lists. You will recognise more words and still not say them.",
      "Skip another grammar book if you can already write the sentence.",
      "English videos help your listening. They add no speaking minutes.",
    ],
  },
  { t: "h2", text: "A drill you can start today" },
  {
    t: "ol",
    items: [
      "Pick one real question: “What do you do?”, “Tell me about your family”, “Why are you late?”",
      "Say an answer in three short sentences. Record it.",
      "Listen once. Fix one mistake only.",
      "Say all three sentences again, correctly, without reading.",
      "Ask one follow-up question in English.",
    ],
  },
  {
    t: "p",
    text: "What this drill cannot do is tell you about mistakes you do not hear. That needs another person who knows the rule and stops you at the right moment.",
  },
  { t: "h2", text: "Which class fits which gap" },
  {
    t: "table",
    caption:
      "Live online, about 6 learners, the same teacher. Fees include taxes and are paid one month at a time.",
    head: ["Your gap", "Course", "Classes and fee"],
    rows: [
      [
        "Building sentences, with Hindi or Bengali explanations",
        "[Basic Spoken English](/course-spoken-english)",
        "36 sessions · 3 × 70 min a week · ₹1,199/month",
      ],
      [
        "Recall: you understand, but cannot say it",
        "[Communication Fundamentals](/course-communication-fundamentals)",
        "36 sessions · 3 × 70 min a week · ₹1,399/month",
      ],
      [
        "Accuracy: tenses, flow and fillers",
        "[Intermediate English Communication](/course-intermediate-english)",
        "48 sessions · 3 × 70 min a week · ₹1,999/month",
      ],
      [
        "Pressure: you freeze in meetings or interviews",
        "[Interactive Speaking](/course-interactive-speaking)",
        "36 sessions · 3 × 70 min a week · ₹1,599/month",
      ],
    ],
  },
  {
    t: "p",
    text: "Not sure which row is yours? The [1-minute level check](/english-speaking-level-test) places you, and a teacher confirms it by hearing you speak.",
  },
  {
    t: "path",
    title: "Find your row with three questions",
    steps: [
      {
        q: "Can you write three correct sentences about yesterday?",
        exitOn: "no",
        exit: "Start with first sentences: [Basic Spoken English](/course-spoken-english), ₹1,199/month",
      },
      {
        q: "Can you say those three sentences without long gaps?",
        exitOn: "no",
        exit: "Work on recall: [Communication Fundamentals](/course-communication-fundamentals), ₹1,399/month",
      },
      {
        q: "Do tenses and fillers spoil your longer answers?",
        exitOn: "yes",
        exit: "Work on accuracy: [Intermediate English Communication](/course-intermediate-english), ₹1,999/month",
      },
    ],
    end: "You speak well alone and go blank with people. Work on pressure: [Interactive Speaking](/course-interactive-speaking), ₹1,599/month.",
  },
  { t: "h2", text: "When you should not join a class" },
  {
    t: "p",
    text: "If you cannot attend 3 scheduled classes a week, wait until you can. If you want a daily class, a certificate or a promise of fluency in a month, we are the wrong place.",
  },
  { t: "cta", course: "/course-communication-fundamentals" },
];
