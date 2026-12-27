import type { ArticleBody } from "./blocks";

/** /blog/job-change-interview-english (24 December 2026). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "**For a job-change interview, prepare seven short spoken answers, use true facts from your own work, and practise the follow-up question to each one.**",
  },
  {
    t: "p",
    text: "A fresher is asked what they studied. You will be asked what you did, why you are leaving and what you want. You know all of that. Saying it clearly while someone takes notes is harder. Prepare these seven answers, and change every example to your own.",
  },
  { t: "h2", text: "1. Your introduction" },
  {
    t: "p",
    text: "Present, past, future, in about a minute. Your current role and its size, one result, and why this role is next. Full structure: [Tell me about yourself in 60 seconds](/blog/tell-me-about-yourself-in-60-seconds).",
  },
  { t: "h2", text: "2. “Why are you leaving?”" },
  {
    t: "example",
    label: "Forward, not backward",
    lines: [
      "I’ve been in the same process for three years and I know it well.",
      "I want to work directly with clients, and this role does that from the first month.",
    ],
  },
  {
    t: "p",
    text: "Leave out your manager, office politics and “no growth”. If you were laid off, say so in one line: “My team was closed in March. Since then I’ve been preparing for this kind of role.”",
  },
  { t: "h2", text: "3. “What is your notice period?”" },
  {
    t: "example",
    label: "Clear and honest",
    lines: [
      "My notice period is 60 days.",
      "I can ask for an early release, but I can’t confirm it until I have an offer.",
    ],
  },
  { t: "p", text: "Say the number first. Do not promise a date your employer has not agreed." },
  { t: "h2", text: "4. “What is your expected salary?”" },
  {
    t: "example",
    label: "A range, a reason, then stop",
    lines: [
      "Based on my experience and what this role covers, I’m looking at a range of X to Y.",
      "I’m happy to talk about the full structure.",
    ],
  },
  {
    t: "p",
    text: "Practise the numbers aloud. “Twelve to fourteen lakhs a year” should come without a pause. If you are asked for your current pay, answer truthfully or say you would prefer to discuss the role’s range.",
  },
  { t: "h2", text: "5. One project, one result" },
  {
    t: "clock",
    title: "Your project in one minute",
    parts: [
      {
        seconds: 12,
        label: "What was wrong",
        line: "“We were missing the 24-hour deadline on refunds.”",
      },
      {
        seconds: 22,
        label: "What you did",
        line: "“I changed the checklist and moved approvals to the morning.”",
      },
      {
        seconds: 14,
        label: "What changed",
        line: "“Late cases dropped from about ten a week to two.”",
      },
      {
        seconds: 12,
        label: "What you learned",
        line: "“Now I check the handover first when something is late.”",
      },
    ],
    say: "Use your own numbers. They will ask how you measured them.",
  },
  {
    t: "p",
    text: "Say “I” for what you did and “we” for what the team did. Interviewers listen for the difference.",
  },
  { t: "h2", text: "6. “Tell me about a conflict at work”" },
  {
    t: "example",
    label: "The disagreement, then the outcome",
    lines: [
      "A colleague and I disagreed about the release date.",
      "I asked for ten minutes, showed the open defects, and we agreed on two days later.",
      "We still work together well.",
    ],
  },
  { t: "h2", text: "7. Two questions for them" },
  {
    t: "ul",
    items: [
      "“What would you want this person to have done in the first three months?”",
      "“Who will I work with most often: the client, or the internal team?”",
    ],
  },
  { t: "h2", text: "Practise the follow-up, not the script" },
  {
    t: "p",
    text: "A memorised answer lasts until the first “Why?”. Ask someone to interrupt you twice in every answer. If you lose your place, practise restarting from the last full sentence.",
  },
  {
    t: "table",
    caption: "Choose by the time you have.",
    head: ["Your situation", "What fits"],
    rows: [
      [
        "You speak in full sentences and the interview is within about a month",
        "[GDPI & Interview Preparation](/course-gdpi-preparation): 13 classes in 4 weeks, 4 private and 9 in a group, recorded mocks, ₹4,999",
      ],
      [
        "You have two or three months and freeze under pressure",
        "[Interactive Speaking](/course-interactive-speaking): 36 sessions, 3 × 70 min a week, ₹1,599/month",
      ],
      [
        "Tenses and fillers break your longer answers",
        "[Intermediate English Communication](/course-intermediate-english): 48 sessions, 3 × 70 min a week, ₹1,999/month",
      ],
    ],
  },
  {
    t: "p",
    text: "We do not find jobs, write your CV or promise an offer. We work on how you speak in the room.",
  },
  { t: "cta", course: "/course-gdpi-preparation" },
];
