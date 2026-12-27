import type { ArticleBody } from "@/content/blog/blocks";
import { LINEUP } from "@/lib/fees";
import { LEVEL_TEST_PATH } from "@/lib/level-test";

/**
 * /course-business-english: the Business English landing page. It is not a
 * course (strategy, "Business English (landing page, not a course)"): it names
 * the work situations we train and sends people to the level check. Placement
 * is usually Interactive Speaking, or Intermediate English Communication when
 * accuracy is the gap. Fees and formats come from LINEUP.
 */
const S = LINEUP["interactive-speaking"];
const M = LINEUP["intermediate-english"];
const G = LINEUP["gdpi-preparation"];
const F = LINEUP["communication-fundamentals"];

export const body: ArticleBody = [
  {
    t: "p",
    text: `**Short answer.** Business English at Learn With Smile is taught in two live courses. [${S.name}](${S.path}) trains the speaking side: meetings, client calls, stand-ups, appraisals and presentations, ${S.formatShort}, ${S.monthly}. [${M.name}](${M.path}) fixes accuracy: emails, tone and the grammar under them, ${M.formatShort}, ${M.monthly}. Both are live online, in a batch of about 6 with the same teacher.`,
  },
  {
    t: "p",
    text: `Not sure which? A [1-minute level check](${LEVEL_TEST_PATH}) first, then a teacher hears you speak, in a live consultation or from a 2-minute voice note, and recommends one course.`,
  },

  { t: "h2", text: "Which course fits your work problem" },
  {
    t: "table",
    caption: "Find the row that matches what goes wrong for you at work.",
    head: ["What goes wrong at work", "Course", "Fee, inclusive of taxes"],
    rows: [
      ["You know the answer but freeze when the manager or client asks", S.name, S.monthly],
      ["Stand-ups and status updates come out long and unclear", S.name, S.monthly],
      ["Client calls: names, numbers and the next step get lost", S.name, S.monthly],
      ["Your appraisal or a presentation is coming up", S.name, S.monthly],
      ["Emails sound blunt or too long; grammar slips when you write fast", M.name, M.monthly],
      ["You have an interview for a new role in the next few weeks", G.name, G.monthly],
      ["You are still building simple sentences in English", F.name, F.monthly],
    ],
  },

  { t: "h2", text: "What a Business English class looks like" },
  {
    t: "ul",
    items: [
      "**A real situation from your week.** Bring the stand-up, the client call or the review meeting you have coming up. The class practises that.",
      `**Speaking for most of the class.** In ${S.name}, the full 70 minutes is role-plays, short presentations and discussions in a batch of about 6, so everyone speaks many times.`,
      "**One fix at a time.** The teacher picks the one habit that costs you most, such as long openings, numbers said once, or no clear next step, and you drill it.",
      "**Practice between classes, when you want.** Practice materials and the Bolo app, with a weekly teacher review of what you record.",
    ],
  },

  {
    t: "example",
    label: "The same stand-up, before and after",
    lines: [
      "Before: “Yesterday I was working on the report only, some data was pending from client side, so today also I will continue.”",
      "After: “The report is waiting for the client’s data. I asked again this morning. If it comes today, I finish on Thursday.”",
    ],
  },

  { t: "h2", text: "A four-line update you will use every week" },
  {
    t: "example",
    label: "Stand-up or client update",
    lines: [
      "Where we are: the report is with the client for sign-off.",
      "What changed: they asked for two more months of data.",
      "What I'll do next: I'll send the revised file by Thursday, 4pm IST.",
      "What I need: confirmation of the date range from you.",
    ],
  },
  {
    t: "p",
    text: "Accent training is rarely what Indian professionals need on work calls. A shorter structure, numbers said twice and a clear next step fix more problems, and the live classes drill all three.",
  },

  { t: "h2", text: "Who this is not for" },
  {
    t: "ul",
    items: [
      "Anyone who cannot attend a scheduled live class three times a week, for example on rotating shifts. A self-paced course or a 1:1 tutor fits better.",
      "Anyone who wants a daily class, a certificate, an IELTS or PTE score, or a promised job or salary. We do not sell those.",
      "Anyone who wants only private classes. See [how one-to-one options compare](/english-institute-comparison-india).",
      "Company-wide training with its own syllabus and reports. Message us first; we will tell you honestly whether a batch fits.",
    ],
  },

  {
    t: "cta",
    course: LEVEL_TEST_PATH,
  },
];
