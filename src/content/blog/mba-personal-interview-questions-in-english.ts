import type { ArticleBody } from "./blocks";

/** /blog/mba-personal-interview-questions-in-english (24 December 2026). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "An MBA panel already has your marks and your form. In the room they listen to how you explain yourself. Most candidates know their own story and still tell it badly in English, because they have only ever written it down. Here are the questions that come up often, with answers you can adapt. Change the facts to your own before you say them.",
  },
  { t: "h2", text: "Tell us about yourself" },
  {
    t: "clock",
    title: "Sixty seconds, in three parts",
    parts: [
      {
        seconds: 20,
        label: "Now",
        line: "What you do or study today, and one thing you are good at.",
      },
      {
        seconds: 25,
        label: "One example",
        line: "Something you did that shows it, with a true number.",
      },
      { seconds: 15, label: "Next", line: "Why an MBA is the next step from here." },
    ],
    say: "Stop at 60 seconds. If you mention something, be ready for a question on it.",
  },
  { t: "h2", text: "Why do you want an MBA?" },
  {
    t: "p",
    text: "“To grow in my career” could be said by anyone. Name the thing you cannot do today.",
  },
  {
    t: "example",
    label: "Sample answer, two years in operations",
    lines: [
      "“I run the daily dispatch for one warehouse. I can see that our costs are high, but I cannot read the finance side well enough to suggest a change.",
      "I want to learn that properly, and then move into supply chain planning.”",
    ],
  },
  { t: "h2", text: "Questions about a gap year, low marks or a change of field" },
  {
    t: "p",
    text: "Say what happened, what you did, and what is different now. Three sentences are enough. Long explanations make a small problem sound bigger. Tell the truth, because the next question will be about the details.",
  },
  {
    t: "table",
    caption: "Openings to adapt. Use only what is true for you.",
    head: ["They ask", "You can start with"],
    rows: [
      [
        "Why is there a one-year gap?",
        "“I took the year to prepare for the exam. I also worked part-time at…”",
      ],
      [
        "Your graduation marks are low. Why?",
        "“My first two years were weak. I had not found a way to study. My last two semesters are better, and here is what I changed.”",
      ],
      [
        "You are an engineer. Why not stay in tech?",
        "“I liked the work. The part I enjoyed most was talking to the client about what to build.”",
      ],
      [
        "You have no work experience. Is that a problem?",
        "“I have less to compare with, yes. What I can bring is my project on…”",
      ],
      [
        "Why our institute?",
        "Name one course, club or teacher you have read about, and why it matters to your plan.",
      ],
    ],
  },
  { t: "h2", text: "When you do not know the answer" },
  {
    t: "p",
    text: "Panels ask about the news, your home town and your degree. You will not know everything, and a clean “I don’t know” is better than a guess that collapses.",
  },
  {
    t: "path",
    title: "What to say when a question surprises you",
    steps: [
      {
        q: "Did you understand the question?",
        exitOn: "no",
        exit: "“Sorry, could you please repeat the last part?”",
      },
      { q: "Do you know the answer?", exitOn: "yes", exit: "Answer first, then give one reason." },
      {
        q: "Do you know something close to it?",
        exitOn: "yes",
        exit: "“I’m not sure of the figure, but I know that…”",
      },
    ],
    end: "“I’m sorry, I don’t know that. I will read about it.” Then stop.",
  },
  { t: "h2", text: "Hindi or English in the interview?" },
  {
    t: "p",
    text: "Expect the conversation to run in English unless your institute tells you otherwise, and check your call letter. A simple sentence said clearly works better than a hard word said wrongly. If your school taught in Hindi or Bengali, you may say so. It is a fact about you and needs no apology.",
  },
  { t: "h2", text: "Four weeks of practice" },
  {
    t: "timeline",
    items: [
      {
        when: "Week 1",
        title: "Your story",
        text: "Record your 60-second introduction and “why MBA”. Listen, cut, record again.",
      },
      {
        when: "Week 2",
        title: "Your form",
        text: "Ask a friend to question every line of your form for 15 minutes.",
      },
      {
        when: "Week 3",
        title: "Group rounds",
        text: "Practise group discussion with real people, and write one short essay by hand.",
      },
      {
        when: "Week 4",
        title: "Full mocks",
        text: "Two or three complete interviews with someone who interrupts you.",
      },
    ],
  },
  {
    t: "p",
    text: "For the group round, read [how to speak in a group discussion](/blog/how-to-speak-in-a-group-discussion). For the weeks between the result and the call, there is a [calendar for after your CAT result](/after-cat-result-gd-pi-preparation).",
  },
  { t: "cta", course: "/course-gdpi-preparation" },
];
