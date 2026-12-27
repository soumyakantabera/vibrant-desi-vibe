import type { ArticleBody } from "./blocks";

/** /blog/appraisal-discussion-in-english (24 December 2026). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "**In an appraisal discussion, bring three results you can prove, say each in two sentences, and make one clear request. Then prepare your reply for when the answer is no.**",
  },
  {
    t: "p",
    text: "Many people do good work all year and then say very little about it in the one meeting where it counts. In an appraisal you have to talk about yourself, in English, to someone who decides your rating. Prepare a few sentences early and it becomes an ordinary conversation.",
  },
  { t: "h2", text: "Start a few weeks before the meeting" },
  {
    t: "p",
    text: "In many companies the rating is nearly settled before you sit down. If your cycle closes in March, speak to your manager in January or February. One line is enough: “I’d like 15 minutes this month to talk about how my year has gone and what you expect before the review.”",
  },
  { t: "h2", text: "Describe your work without sounding proud" },
  {
    t: "p",
    text: "Saying “I worked very hard” asks your manager to believe you. A result can be checked. Say what you did, what changed, and who can confirm it.",
  },
  {
    t: "table",
    caption: "From a feeling to a fact. Use your own true figures.",
    head: ["Weak", "Stronger"],
    rows: [
      [
        "“I worked very hard this year.”",
        "“I handled the Pune account alone from June. We renewed it in October.”",
      ],
      [
        "“I help everyone in the team.”",
        "“I trained two new people. Both now handle calls without support.”",
      ],
      [
        "“I have learnt a lot.”",
        "“In April I needed help with the monthly report. I now prepare it myself.”",
      ],
      [
        "“We did the migration.”",
        "“I planned the migration and ran the testing. Four of us worked on it.”",
      ],
    ],
  },
  { t: "h2", text: "Asking about your salary" },
  {
    t: "p",
    text: "Ask once, clearly, and then wait. People who are nervous in English often keep talking and lower their own number.",
  },
  {
    t: "example",
    label: "A short request",
    lines: [
      "“My role has grown this year. I now handle the client calls as well as the reports.",
      "I’d like my salary to reflect that. Based on similar roles, I was hoping for around ___.",
      "What is possible in this cycle?”",
    ],
  },
  { t: "h2", text: "If the answer is no" },
  {
    t: "path",
    title: "Your next sentence",
    steps: [
      {
        q: "Did they give a reason?",
        exitOn: "no",
        exit: "“Could you help me understand what decided it?”",
      },
      {
        q: "Is it something you can change?",
        exitOn: "no",
        exit: "“I understand the budget is fixed. When can we look at this again?”",
      },
      {
        q: "Do you know what they want to see?",
        exitOn: "no",
        exit: "“What would you need to see from me by September?”",
      },
    ],
    end: "“Thank you. I’ll send a short note with what we agreed.” Send it the same day.",
  },
  { t: "h2", text: "When you disagree with the rating" },
  {
    t: "p",
    text: "Do not argue about the word on the form. Ask for the example behind it. “You have marked communication as average. Can you give me one situation where it was a problem?” You will either learn something useful or give your own example calmly.",
  },
  {
    t: "p",
    text: "If the feedback is “work on your communication”, ask which part. Speaking up in meetings, writing clearer mail and presenting to clients are three different things to practise.",
  },
  { t: "h2", text: "Practise it once with a person" },
  {
    t: "p",
    text: "Say your three results and your request to a friend. Ask them to reply “the budget is tight this year” and see what you say next. That second reply is where most people go silent.",
  },
  {
    t: "p",
    text: "If you are thinking of changing jobs instead, see [English for a job-change interview](/blog/job-change-interview-english).",
  },
  { t: "h2", text: "Which kind of help do you need?" },
  {
    t: "ul",
    items: [
      "**You know your results but go silent after the first reply:** [Interactive Speaking](/course-interactive-speaking), ₹1,599/month, a 3-month course of 36 live sessions, so start well before the review.",
      "**Your self-appraisal form and emails have repeated grammar mistakes:** [Intermediate English Communication](/course-intermediate-english), ₹1,999/month.",
      "**Your review is this week:** no course will change it in time. Prepare the three results and practise once with a friend.",
    ],
  },
  { t: "cta", course: "/course-interactive-speaking" },
];
