import type { ArticleBody } from "@/content/blog/blocks";
import { admissionCaption } from "@/lib/fees";
import { COMPARE_BLURB, COMPARE_REVISED_LABEL } from "@/lib/compare";

/**
 * /english-institute-comparison-india
 *
 * Named competitors, public bands, review *patterns* (not scraped quotes).
 * We sell one of the rows. Paragraph one says so.
 */
export const body: ArticleBody = [
  {
    t: "p",
    text: `**We sell one of the rows.** Learn With Smile is a live online English school for learners 16+ in India, from ₹1,199/month inclusive of taxes. **${COMPARE_BLURB}** This page is a fit-guide, not a ranking.`,
  },
  {
    t: "p",
    text: "Five products get sold as “English class.” They are not the same: a 15-minute app call, a native-speaker chat, a CEFR module, a 30-student classroom, and a named live batch of around 6. Pick the bottleneck, not the brand.",
  },

  { t: "h2", text: `Named comparison: online 2026 (updated ${COMPARE_REVISED_LABEL})` },
  {
    t: "table",
    caption: `Public online ranges checked ${COMPARE_REVISED_LABEL}. Confirm on their site. ${admissionCaption()}`,
    head: ["Institute", "From fee", "Who it is for", "Before you pay"],
    rows: [
      [
        "Learn With Smile (us)",
        "₹1,199–₹1,999/mo inclusive of taxes",
        "Learners 16+. Live ≈6. Named teacher. No material fee.",
        "Live course consultation, no charge. Not a class.",
      ],
      [
        "EngVarta",
        "₹2,700 / 25 × 15-min (~₹108)",
        "Adults who already speak and need daily 1:1 reps. No course map.",
        "You talk. No counselling.",
      ],
      [
        "Cambly",
        "₹5,999–₹10,999/month for 15–30 min a day",
        "Fluent adults who want native chat and accent.",
        "Book any available tutor.",
      ],
      [
        "italki / Preply",
        "₹250–₹4,000 per lesson",
        "Adults who can pick and keep one tutor.",
        "Trial with that tutor.",
      ],
      [
        "PlanetSpark",
        "₹13,000–₹65,000 per course",
        "Children 4–13. Public speaking and 1:1 kids English. Not an adult spoken room.",
        "Trial class for the child.",
      ],
      [
        "British Council English Online",
        "₹4,750 (12 live hrs) to ₹10,350 (15 hrs)",
        "Adults who want a CEFR classroom or a brand badge.",
        "Sold by CEFR module.",
      ],
      [
        "ELSA / Duolingo / Speak",
        "₹300–₹1,200/mo",
        "Solo pronunciation and vocab. No named teacher. No batch.",
        "None, you tap Start.",
      ],
      [
        "IELTS / Leap-style exam shops",
        "₹8,000–₹35,000 per course",
        "A visa or university form that asked for a band. Not fluency for work.",
        "Exam-focused (IELTS/PTE).",
      ],
    ],
  },
  {
    t: "p",
    text: "**PlanetSpark is not a rival for our adult room.** It is a kids 1:1 public-speaking product (typically 4–13). If the learner is a child, use PlanetSpark or a kids platform, not us. If the learner is an adult, PlanetSpark is the wrong buy and we are one of the adult options.",
  },

  { t: "h2", text: "For working adults: the closest options to us" },
  {
    t: "p",
    text: "If you already speak English and want live practice for work, these are the providers nearest to our [Interactive Speaking and Intermediate courses](/course-business-english). We read each fee on the provider's own page on 24 December 2026. The hourly figure is the price divided by the live hours. One-to-one and group hours are different things, so read the notes below the table too.",
  },
  {
    t: "table",
    caption:
      "Live English for working adults, fees read on 24 December 2026. Confirm on their site before you pay.",
    head: ["Provider and format", "Fee", "Per live hour", "First try"],
    rows: [
      [
        "**Learn With Smile, Interactive Speaking** (us): about 6 learners",
        "₹1,599/month; 3 months, ₹4,797",
        "About ₹133",
        "₹199 demo class: no refund, adjusted in the fee if you join within 48 hours",
      ],
      [
        "**Learn With Smile, Intermediate English Communication** (us): about 6 learners",
        "₹1,999/month; 4 months, ₹7,996",
        "About ₹167",
        "Same ₹199 demo class",
      ],
      [
        "[Enable Academy](https://enableacademy.in/courses/advanced-english), Advanced English: 1 to 3 learners",
        "₹10,000 for 40 hours over 3 months",
        "About ₹250",
        "Demo class, no charge",
      ],
      [
        "[Spoken Mentor](https://spokenmentor.com/pricing/): one-to-one, 40 minutes",
        "₹3,999 for 20 classes; ₹10,499 for 60",
        "About ₹262–₹300",
        "₹49 trial class",
      ],
      [
        "[IIFLS](https://iifls.com/business-english-course-fees/), Business English: live group",
        "₹10,800 for 40 hours (one-to-one ₹15,800)",
        "About ₹270",
        "Demo class, no charge",
      ],
      [
        "[Speaking Fever](https://speakingfever.com/): one-to-one, 35 minutes",
        "₹3,999 for 20 classes; ₹9,999 for 60",
        "About ₹286–₹343",
        "₹11 trial class, refundable",
      ],
    ],
  },
  {
    t: "ul",
    items: [
      "**Choose one-to-one** (Spoken Mentor, Speaking Fever) if you want the most speaking time. The whole class is yours. In our batch you speak for about 8 to 10 minutes an hour.",
      "**Choose a very small batch** (Enable Academy) if you want a group but more turns than we can give.",
      "**Need a completion certificate?** Enable Academy, Spoken Mentor and Speaking Fever say they give one. IIFLS asks you to confirm its conditions first. We do not give one.",
      "**Choose us** if you freeze in front of other people. A batch of about 6 has people who interrupt, disagree and wait for your answer, as in a real meeting. You pay one month at a time.",
      "**Cambly also sells small groups**, with a tutor and one or two other learners. We could not confirm the fee in India, so we do not quote one.",
    ],
  },

  { t: "h2", text: "Our fees, so the row is not a slogan" },
  {
    t: "table",
    caption: admissionCaption(),
    head: ["Course", "Duration", "Fee"],
    rows: [
      [
        "Basic Spoken English",
        "36 sessions: 3 × 70 min a week for 3 months, extendable",
        "₹1,199/month",
      ],
      [
        "Communication Fundamentals",
        "36 sessions: 3 × 70 min a week for 3 months, extendable",
        "₹1,399/month",
      ],
      [
        "Intermediate English Communication",
        "48 sessions: 3 × 70 min a week for 4 months, extendable",
        "₹1,999/month",
      ],
      [
        "Interactive Speaking",
        "36 sessions: 3 × 70 min a week for 3 months, extendable",
        "₹1,599/month",
      ],
      ["GDPI & Interview Preparation", "13 classes in 4 weeks", "₹4,999 (one fee)"],
    ],
  },
  {
    t: "p",
    text: "Full arithmetic and hidden-cost questions: [English class fees in India](/english-class-fees-india). Formats (app vs class vs kids): [best online spoken English](/best-online-spoken-english-classes-india).",
  },

  { t: "h2", text: "What Google reviews actually repeat" },
  {
    t: "p",
    text: "We are not scraping other people's reviews onto this page. Patterns across public Google / Play comments in this market are stable enough to state as patterns:",
  },
  {
    t: "ul",
    items: [
      "**Veta-style / local Kolkata rooms:** praise for energy and a nice teacher; complaints cluster on **batch size**, **too little speaking**, and extra material/GST fees. Veta Barrackpore lists **4.7★ from 273** reviews: more volume than us.",
      "**British Council:** praise for **curriculum** and **brand**; complaints on **module cost** and limited talking in the group slot. Centres in Delhi, Mumbai, Chennai, Kolkata, Hyderabad, Ahmedabad, Bengaluru.",
      "**Cambly:** praise for **convenience** and **native chat**; complaints that **the tutor changes from lesson to lesson** and on cost if you practise daily.",
      "**EngVarta:** praise for **price per session** and **daily habit**; complaints on **no syllabus** and variable tutor quality. They also publish the “best course 2026” listicles: treat those as marketing, not a referee.",
      "**Us:** 5.0★ on Google from 125 reviews. Small sample next to Play-store apps. Treat it as named outcomes, not a 9,000-review dataset.",
    ],
  },

  { t: "h2", text: "Speaking minutes: the number almost no brochure prints" },
  {
    t: "bars",
    title: "Your mic in one 60-minute class",
    unit: "minutes",
    rows: [
      {
        label: "Typical offline franchise / city classroom",
        low: 1,
        value: 2,
        display: "1–2 minutes",
        note: "25–40 learners",
      },
      {
        label: "British Council-style group",
        low: 4,
        value: 6,
        display: "4–6 minutes",
        note: "8–12 learners",
      },
      {
        label: "Learn With Smile English batch",
        low: 8,
        value: 10,
        display: "About 8–10 minutes",
        ours: true,
        note: "About 6 learners",
      },
      {
        label: "EngVarta / Cambly 1:1",
        low: 15,
        value: 50,
        display: "15–50 minutes",
        note: "1 learner, no course map",
      },
    ],
    say: "Ask every institute one question: how many minutes will I speak?",
    source:
      "Learn With Smile estimate from a 40–45 minute speaking pool per class. [The arithmetic](/blog/speaking-minutes-in-a-60-minute-class).",
  },

  {
    t: "p",
    text: "If your problem is freezing and you already have words, 1:1 apps win on minutes. If your problem is not knowing what to study next, a syllabus plus 8–10 minutes of correction wins. Full arithmetic: [speaking minutes](/blog/speaking-minutes-in-a-60-minute-class).",
  },

  {
    t: "h2",
    text: "West Bengal, Maharashtra, Delhi, South India: same products, different rooms",
  },
  {
    t: "p",
    text: "Offline options cluster in Gariahat/Salt Lake (Kolkata), Deccan/FC Road (Pune), CP/Noida (Delhi), Koramangala (Bengaluru), T Nagar (Chennai). A 3-month spoken package commonly sits **₹1,500–₹7,500** plus commute. Live online (us, EngVarta, British Council Online) is the same fee in Kolkata, Mumbai, Ahmedabad, Hyderabad or Kochi. The commute is the hidden 3–6 hours/week.",
  },

  { t: "h2", text: "Exams, certificates, and when another room fits" },
  {
    t: "ul",
    items: [
      "A visa, university or some HR forms ask for **IELTS** (or similar). That score comes from the test board, not from any school. We do not sell IELTS as a course. Sit the paper when the form asks.",
      "A **brand-name CEFR module** (₹8,900–₹10,350 for 15–22.5 hours on its India pricing pages) is a different product: you are buying that classroom and syllabus. We train speaking from ₹1,199/month, inclusive of taxes.",
      "You want **daily 1:1** and already speak. An app like EngVarta is cheaper per talking minute. Use it as reps. Use us for the course map and live correction.",
      "The student is a **child**: a kids platform, not an adult batch of around 6.",
      "You want a **walk-in classroom** in Barrackpore or Salt Lake: a franchise centre is the product. Our classes are online.",
    ],
  },

  { t: "h2", text: "Their first session vs ours" },
  {
    t: "p",
    text: "The first hour you spend with an institute is the tell. EngVarta has no counselling: you pick a 15-minute call. Cambly matches you with an available tutor. British Council sells a CEFR module. A city classroom seats you in 25–40. Exam shops focus on IELTS. [Our consultation](/course-consultation) is a small batch with personalised advice: we name the bottleneck, answer every query, and place you in one course, or tell you honestly that you do not need a course yet. The consultation is advice, not a sample class: classes are the paid room of around 6.",
  },

  {
    t: "cta",
    course: "/course-consultation",
  },
];
