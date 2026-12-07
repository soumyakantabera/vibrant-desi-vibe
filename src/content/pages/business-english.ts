import type { ArticleBody } from "@/content/blog/blocks";

/**
 * /course-business-english — the Business English landing page, restored
 * 29 Nov 2026. Business English is taught in Interactive Speaking (meetings,
 * calls, presentations) and Intermediate Spoken English (emails, tone); this
 * page explains which room fits and quotes their fees. It is not a separate
 * course, and it never quotes a Business English fee of its own.
 */
export const body: ArticleBody = [
  {
    t: "p",
    text: "**Short answer.** Business English at Learn With Smile is taught in [Interactive Speaking](/course-interactive-speaking): 3 months of live practice for meetings, client calls, standups and presentations, about 6 per batch, ₹1,599/month inclusive of taxes. If your problem is written English (emails, tone, reports), the room is [Intermediate Spoken English](/course-intermediate-english), 4 months at ₹1,999/month.",
  },
  {
    t: "p",
    text: "Classes are live online, up to two 90-minute classes a week in a fixed afternoon, evening or night IST slot, with the same teacher for the whole course. Between classes you practise 15 to 20 minutes a day in Bolo, our practice app, and your teacher reviews your recordings every week.",
  },

  { t: "h2", text: "Which room fits your work problem" },
  {
    t: "table",
    caption: "Find the row that matches what goes wrong for you at work.",
    head: ["What goes wrong at work", "Room", "Fee, inclusive of taxes"],
    rows: [
      [
        "You know the answer but freeze when the manager or client asks",
        "Interactive Speaking, 3 months",
        "₹1,599/month",
      ],
      [
        "Standups and status updates come out long and unclear",
        "Interactive Speaking, 3 months",
        "₹1,599/month",
      ],
      [
        "Client calls: names, numbers and the next step get lost",
        "Interactive Speaking, 3 months",
        "₹1,599/month",
      ],
      [
        "Emails sound blunt or too long; grammar slips when you write fast",
        "Intermediate Spoken English, 4 months",
        "₹1,999/month",
      ],
      [
        "You are interviewing for a new role this month",
        "GDPI & Interview Preparation, 1 month",
        "₹4,999",
      ],
      [
        "You cannot yet hold a simple conversation in English",
        "Basic Spoken English, 6 months",
        "₹999/month",
      ],
    ],
  },

  { t: "h2", text: "What a Business English class looks like" },
  {
    t: "ul",
    items: [
      "**A real situation from your week.** Bring the standup, the client call or the review meeting you have coming up. The class practises that.",
      "**Speaking for most of the 90 minutes.** Role-plays, short presentations and debates in a batch of about 6, so everyone speaks many times a class.",
      "**One fix at a time.** The teacher picks the one habit that costs you most, such as long openings, numbers said once, or no clear next step, and you drill it.",
      "**Daily practice between classes.** 15 to 20 minutes in Bolo, then a weekly teacher review of what you recorded.",
    ],
  },

  { t: "h2", text: "A four-line update you will use every week" },
  {
    t: "example",
    label: "Standup or client update",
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
      "Anyone who cannot attend a fixed live slot twice a week for the whole course, for example on rotating shifts. A self-paced course or a 1:1 tutor fits better.",
      "Anyone who wants a certificate, an IELTS or PTE score, or a promised job or salary. We do not sell those.",
      "Company-wide training with its own syllabus and reports. Message us first; we will tell you honestly whether a batch fits.",
    ],
  },

  {
    t: "cta",
    text: "Not sure which room fits? The free consultation is a short group session where a teacher hears you speak and recommends one course, with the fee in writing. It is advice, not a class.",
    label: "Get Free Consultation",
    course: "/free-consultation",
  },
];
