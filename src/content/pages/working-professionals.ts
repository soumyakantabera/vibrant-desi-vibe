import type { ArticleBody } from "@/content/blog/blocks";
import { LINEUP, fullCourseText } from "@/lib/fees";

const S = LINEUP["interactive-speaking"];
const M = LINEUP["intermediate-english"];
const F = LINEUP["communication-fundamentals"];

/** /english-for-working-professionals-india */
export const body: ArticleBody = [
  {
    t: "p",
    text: "**Short answer.** Choose the course by what goes wrong at work. If you freeze in meetings and calls, take [Interactive Speaking](/course-interactive-speaking), ₹1,599/month. If you speak but repeat the same grammar mistakes, take [Intermediate English Communication](/course-intermediate-english), ₹1,999/month. Both are live online, 3 classes a week of 70 minutes, about 6 learners, in **afternoon, evening and night** batches on IST. Fees are inclusive of taxes.",
  },
  {
    t: "p",
    text: "Aditya did our earlier Business English batch (now part of Interactive Speaking) from a back-office calendar and moved to BI Analyst. Vikram cleared a bank promotion board in Delhi while still in the job. The room is built for people who already have a calendar.",
  },

  { t: "h2", text: "Which English speaking course fits your work" },
  {
    t: "table",
    caption: "Fees are inclusive of taxes and paid one month at a time.",
    head: ["What happens at work", "Course", "Fee", "Whole course"],
    rows: [
      [
        "You know the point, but in the meeting the sentence does not come",
        S.name,
        S.monthly,
        `${S.sessions} sessions in ${S.stayShort}, ${fullCourseText(S)}`,
      ],
      [
        "You speak easily, but the same grammar mistakes come out",
        M.name,
        M.monthly,
        `${M.sessions} sessions in ${M.stayShort}, ${fullCourseText(M)}`,
      ],
      [
        "You stop after a sentence or two",
        F.name,
        F.monthly,
        `${F.sessions} sessions in ${F.stayShort}, ${fullCourseText(F)}`,
      ],
    ],
  },
  {
    t: "example",
    label: "The same update, before and after",
    lines: [
      "Before: “Sir, actually the file is pending only, from their side, I am following up since Monday.”",
      "After: “The client has not sent the file yet. I have followed up since Monday. I will call them at 4 today.”",
    ],
  },
  {
    t: "p",
    text: "For free help first, read [how to speak in meetings with confidence](/blog/english-for-office-meetings) and [how to avoid grammar mistakes while speaking](/blog/english-mistakes-at-work).",
  },
  {
    t: "ul",
    items: [
      "Meetings, client calls and updates are practised in Interactive Speaking; emails in Intermediate. Both in one place: [Business English](/course-business-english). Then [client calls](/english-for-client-calls-india) and [presentations](/english-for-presentations-india).",
      "Need a teacher who can explain in Hindi or Bengali → [Communication Fundamentals](/course-communication-fundamentals) has that support.",
    ],
  },

  { t: "h2", text: "The three slots" },
  {
    t: "table",
    caption:
      "Typical IST windows. Exact batch times are confirmed on WhatsApp after the consultation.",
    head: ["Slot", "Who it usually fits", "What to pick"],
    rows: [
      [
        "Afternoon",
        "Shift workers before a late shift, students",
        "Any course; ask for the open batch",
      ],
      ["Evening", "Standard office end", "Interactive Speaking if meetings are the gap"],
      [
        "Night",
        "Late finishes, Sector V / New Town shifts, BPO rosters",
        "Any course: tell us your finish time",
      ],
    ],
  },

  { t: "h2", text: "If you miss a class" },
  {
    t: "p",
    text: "Every class is recorded so a missed session does not wipe the week. A reschedule can be requested **only within the same week**, and only if the teacher and a seat exist. That is the honest limit. Direct teacher contact on WhatsApp is there when you genuinely need help, not as a second timetable of 1:1 classes.",
  },

  { t: "h2", text: "What a working week can look like" },
  {
    t: "p",
    text: "Three live classes of 70 minutes. Classes are not daily. Between them, practise whenever you have time: one voice note, one status update said out loud, one sentence reused from class. [How long fluency takes](/how-long-to-learn-spoken-english) if you want the month-by-month map.",
  },
  {
    t: "p",
    text: "We reply on WhatsApp from 10am to midnight IST, every day, so a message sent after work usually gets an answer the same evening. No extra steps.",
  },

  { t: "h2", text: "Options for people who already have a job" },
  {
    t: "table",
    head: ["Option", "Good for", "Where it falls short"],
    rows: [
      [
        "Company L&D programme",
        "Free, sometimes in work hours",
        "Often one-off or generic; may not match your gap",
      ],
      [
        "Weekend offline institute",
        "A fixed routine outside home",
        "Travel on your one free day; large rooms",
      ],
      ["Self-paced video courses", "Any time; frameworks and phrases", "Nobody hears you speak"],
      [
        "1:1 tutor apps",
        "Timing around shifts",
        "Costly as a regular habit; you build your own plan",
      ],
      [
        "Learn With Smile live batch",
        "Afternoon, evening or night IST; about 6 learners",
        "Set weekly schedule; group, not 1:1",
      ],
    ],
  },
  { t: "h2", text: "Small practice that fits a workday, if you want it" },
  {
    t: "table",
    head: ["When", "What", "Minutes"],
    rows: [
      ["Commute or morning tea", "Shadow one minute of a clear podcast", "3"],
      ["Before standup", "Say your update out loud once", "2"],
      ["Lunch", "Use one phrase from class in a real email", "2"],
      ["Evening", "A 60-second voice note about your day", "5"],
      ["Before sleep", "Listen to yesterday's voice note", "3"],
    ],
  },

  { t: "h2", text: "When this is not the right choice" },
  {
    t: "ul",
    items: [
      "Your shift changes every week, so you cannot keep 3 fixed classes. A one-to-one tutor is easier to move.",
      "You want only private classes. See [how one-to-one options compare](/english-institute-comparison-india).",
      "Your company needs a certificate. We do not give one.",
      "You want a class every day. Ours are 3 a week.",
    ],
  },

  {
    t: "cta",
    course: "/course-consultation",
  },
];
