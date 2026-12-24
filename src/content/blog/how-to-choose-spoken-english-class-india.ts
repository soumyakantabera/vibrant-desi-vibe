import type { ArticleBody } from "./blocks";
import { COMPARE_REVISED_LABEL } from "@/lib/compare";

export const body: ArticleBody = [
  {
    t: "p",
    text: "Most “best institute” pages in India are written by the institute. This is an **11-check** you can run on anyone, us included, in one week, using public numbers: fees, batch cap, Google review *patterns*, and a consultation you can count.",
  },

  { t: "h2", text: "The 11 checks" },
  {
    t: "ol",
    items: [
      "**Headcount, not “small batch”.** Ask how many learners usually join. Six and 35 can both be called small. If a provider will not give a number, assume the room is crowded.",
      "**Speaking minutes.** In a 60-minute class, your mic ≈ (40 minutes) ÷ (headcount). See [the math](/blog/speaking-minutes-in-a-60-minute-class).",
      "**GST and lock-in.** Advertised ₹2,000 + 18% + materials is not ₹2,000. Monthly UPI beats a 12-month cheque.",
      "**Named teacher.** Apps rotate. Franchise rooms rotate. A teacher who remembers your article errors is a different product.",
      "**What the session before you pay actually is.** A class you speak in, a counsellor pitch, or a teacher who hears you and names your gap. If they only pitch, leave. Ours is a live course consultation with an English teacher, in a small group: [what you get](/course-consultation).",
      "**Google reviews as patterns, not stars.** Read the 3-star comments. They name batch size, fees, and “I never spoke”. 5-star walls with no specifics are ads.",
      "**Certificate vs speaking.** Visa/university → British Council or similar. Job interview in India → they will judge you in 60 seconds, not your PDF. We do not issue a certificate; we say so.",
      "**Price per live hour.** Divide the monthly fee by the live hours you get. Ours comes to about ₹100–₹155 an hour (₹1,199 for 12 live hours a month in Basic Spoken English, ₹1,399 for 12 in Communication Fundamentals, ₹1,999 for about 13 in Intermediate English Communication). British Council’s India rates work out to roughly ₹400–₹690 a live hour (its cheapest, myEnglish online, is ₹4,750 for 12 live hours plus 38 hours of guided self-study), and Cambly’s India plans about ₹1,300. Then ask how much of that time you actually speak.",
      "**Months paid today.** One month, not a year. If the discount needs 6–12 months upfront, the discount is the trap. We bill one month at a time.",
      "**Loans, EMIs and auto-debit.** No EMI form, no saved card, no UPI mandate. A subscription you did not switch on keeps charging after you stop. We have none of these.",
      "**Refund rule in writing.** Ask for it on WhatsApp before you pay. Ours: a month cancelled before its first class is refunded in full, started within 2 working days. More in [Before you pay](/before-you-pay-spoken-english-course).",
    ],
  },

  {
    t: "bars",
    title: "Price per live class hour, India, 2026",
    unit: "₹ an hour",
    rows: [
      {
        label: "Learn With Smile (monthly courses)",
        low: 100,
        value: 155,
        display: "₹100–₹155",
        ours: true,
      },
      { label: "British Council India", low: 400, value: 690, display: "₹400–₹690" },
      { label: "Cambly India plans", value: 1300, display: "about ₹1,300" },
    ],
    say: "Price per hour is half the check. The other half: how many of those minutes are yours?",
    source: `Monthly fee ÷ live hours a month; public India prices, checked ${COMPARE_REVISED_LABEL}. Confirm on each provider's site.`,
  },

  { t: "h2", text: "What those checks do to the 2026 market" },
  {
    t: "table",
    head: ["If they fail…", "You are usually looking at"],
    rows: [
      ["No printed cap", "City classroom / franchise (Veta-style, local rooms of 25–40)"],
      [
        "Trial is only a counsellor pitch",
        "Exam shop (EEC-style visa stack, spoken add-on ~₹7,500)",
      ],
      ["₹8,900–₹10,350 per 15–22.5 hours, CEFR levels", "British Council: buy for the badge"],
      ["₹100–₹400 per 1:1, no syllabus", "EngVarta-style 1:1 call practice"],
      [
        "₹5,999–₹10,999/month for 15–30 min a day, native video",
        "Cambly: accent, not a course plan",
      ],
      ["Parent app, games, children", "PlanetSpark-style 1:1. Never our batch (16+)."],
      [
        "From ₹1,199/month, about 6 learners, 2 or 3 live classes a week, inclusive of taxes",
        "Us. 7 years, 500+ learners.",
      ],
    ],
  },

  { t: "h2", text: "How to read Google reviews without getting played" },
  {
    t: "ul",
    items: [
      "**Ignore the average until you have 50+ reviews.** Our 5.0★ from 125 is a small, local sample. EngVarta’s 4.5★ from 9,100+ Play reviews is a different dataset. Do not compare them as the same unit.",
      "**Search the word “batch”.** If learners complain they never spoke, the star rating is lying.",
      "**Search “GST”, “material”, “registration”.** Hidden rupees show up here, not in the 5-star pile.",
      "**Named outcomes beat adjectives.** “Moved from back office to a client-facing role after 4 months; the review names the batch and the teacher” is evidence. “Best institute in India” is not.",
    ],
  },

  { t: "h2", text: "What our consultation actually delivers" },
  {
    t: "p",
    text: "Check 5 is where institutes cheat. The session before you pay is usually 20 minutes of pitch, or a seat in a 30-person room you will never speak in again. EngVarta skips the step: you just talk. British Council uses it to place you on a CEFR module. Exam shops use it to sell IELTS.",
  },
  {
    t: "p",
    text: "Ours is a live course consultation with an English teacher, in a small group, after a 1-minute self-check. Each person speaks for about a minute and hears their level. The same day you get, in writing on WhatsApp: one course (or an honest “we are not the right fit”), the batch and the fee, and answers to every question you brought. You will not get 8–10 minutes on a mic. That is the paid batch of around 6. Full walk-through: [the course consultation](/course-consultation).",
  },
  {
    t: "table",
    head: ["If their session before you pay is…", "You are usually looking at"],
    rows: [
      ["15 minutes of talk, no diagnosis", "EngVarta-style 1:1. Fine after you can already speak."],
      ["Native video, any available tutor", "Cambly. Accent, not a course plan."],
      ["Counsellor + CEFR levels, credit packs from ₹10,350", "British Council: buy for the badge"],
      ["Walk-in, 25–40 in the room", "Veta-style / city classroom"],
      ["Visa stack, IELTS add-on", "Exam shop. Fine if the form asked."],
      [
        "Self-check, then a teacher hears you speak; one course, batch and fee in writing; about 6 per batch; from ₹1,199/month inclusive of taxes",
        "Us. 7 years, 500+ learners.",
      ],
    ],
  },

  { t: "h2", text: "One week, three options: count the right unit" },
  {
    t: "p",
    text: "Book us, one 1:1 app, and one classroom or brand group. With the app and the classroom, count **minutes you spoke**. With us, the consultation is not a class: count whether a teacher heard you, named your gap, gave you the batch size and put the fee in writing. If you want to count minutes with us too, the ₹199 [Demo Class](/course-demo-session) is one real class of your course, adjusted in your fee if you join within 48 hours. Then pay. Time-to-fluency is in [how long spoken English takes](/how-long-to-learn-spoken-english). Fit-by-institute is in [the comparison](/english-institute-comparison-india).",
  },
  { t: "h2", text: "Questions we get on WhatsApp" },
  {
    t: "ul",
    items: [
      "**“Is ₹1,399 a month too little to be real?”** Inclusive of taxes, a batch of around 6, 3 live classes a week of 60 minutes in Communication Fundamentals. You are paying for a seat and a named teacher, not a mall and a certificate wall.",
      "**“Can I start next week?”** Usually yes, if a batch fits your timing. Take the 1-minute level check and book a consultation first: a teacher hears you before we seat you, and you get the next batch in writing.",
      "**“Do you issue a certificate?”** No. Indian interviews hear you. Visas read an exam-board score: sit IELTS with the test board; we do not sell that paper. More in [spoken English or IELTS](/blog/spoken-english-or-ielts).",
    ],
  },
  { t: "h2", text: "What we fail, on purpose" },
  {
    t: "p",
    text: "We are the wrong buy for anyone under 16, for anyone who needs a walk-in campus or a daily class, for anyone outside India, and for anyone who only wants 1:1 minutes with no syllabus. Adults who understand English but cannot yet form a spoken sentence should not buy a conversation app first: start with [Communication Fundamentals](/course-communication-fundamentals), which begins with a brush-up of the basics.",
  },
  {
    t: "cta",
    course: "/course-consultation",
  },
];
