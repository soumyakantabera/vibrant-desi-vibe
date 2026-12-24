import type { ArticleBody } from "./blocks";

/** /blog/recorded-video-interview-in-english (24 December 2026). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "In a normal interview someone nods, or frowns, or asks you to go on. In a recorded one a question appears, a countdown runs, and you talk to a small light on your laptop. People who speak well across a table can go stiff here. A few days of practice with a phone helps.",
  },
  { t: "h2", text: "Use the preparation time for three words" },
  {
    t: "p",
    text: "Many tools give you a short time to think before recording starts. Do not write sentences, because you will read them. Write three words: your answer, your example, your ending.",
  },
  {
    t: "example",
    label: "Question: tell us about a time you solved a problem",
    lines: [
      "Notes: late invoices / checklist / two days faster",
      "“Our invoices were going out late. I made a one-page checklist for the team. After a month they went out two days faster.”",
    ],
  },
  { t: "h2", text: "A 60-second answer on the clock" },
  {
    t: "clock",
    title: "Leave space at the end",
    parts: [
      { seconds: 8, label: "Answer", line: "Reply to the question in one sentence." },
      { seconds: 30, label: "Example", line: "What happened, and what you did." },
      { seconds: 12, label: "Result", line: "What changed, with a number if you have a true one." },
      {
        seconds: 10,
        label: "Spare time",
        line: "Stop here. Being cut off mid-sentence is worse than finishing early.",
      },
    ],
    say: "Finishing at 50 seconds is fine. You do not have to fill the minute.",
  },
  { t: "h2", text: "Lines that save a recording" },
  {
    t: "table",
    caption: "Learn these before anything else.",
    head: ["Problem", "Say"],
    rows: [
      ["You lose the word", "“What I mean is…” and use a simpler word"],
      ["You make a mistake", "“Let me say that again.”"],
      ["You need a second", "“That’s an interesting question.” Use this once only"],
      ["Time is running out", "“So, in short, it saved us two days a month.”"],
    ],
  },
  { t: "h2", text: "Set up the room" },
  {
    t: "ul",
    items: [
      "Put the laptop on some books so the camera is at eye level.",
      "Sit facing a window or a lamp. Light behind you makes your face dark.",
      "Use wired earphones with a microphone if the room echoes.",
      "Tell people at home what time you are recording, and switch your phone to silent.",
    ],
  },
  { t: "h2", text: "A five-day practice plan" },
  {
    t: "timeline",
    items: [
      {
        when: "Day 1",
        title: "Hear yourself",
        text: "Record your introduction. Watch it once with the sound off, once with your eyes closed.",
      },
      {
        when: "Day 2",
        title: "Three words only",
        text: "Answer three questions from notes of three words each.",
      },
      {
        when: "Day 3",
        title: "Add the timer",
        text: "30 seconds to prepare, 60 to speak. No second takes.",
      },
      {
        when: "Day 4",
        title: "Practise recovery",
        text: "Make a mistake on purpose, correct it, and go on.",
      },
      {
        when: "Day 5",
        title: "Full round",
        text: "Six questions in a row, in interview clothes. Ask someone to watch and tell you where they got lost.",
      },
    ],
  },
  {
    t: "p",
    text: "Five days will settle your nerves with the camera. It will not teach you to build sentences. If that is the hard part, start with [Communication Fundamentals](/course-communication-fundamentals). If you speak in full sentences and have interviews coming, [GDPI & Interview Preparation](/course-gdpi-preparation) works on your own résumé and records your mocks. Questions to practise with: [HR round questions](/blog/hr-round-questions-and-answers-in-english).",
  },
  { t: "cta", course: "/course-gdpi-preparation" },
];
