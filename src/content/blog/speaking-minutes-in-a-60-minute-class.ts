import type { ArticleBody } from "./blocks";

export const body: ArticleBody = [
  {
    t: "p",
    text: "English classes are sold in **months**. Fluency is built in **minutes you spoke**. A 60-minute class with around 6 learners and a 60-minute class with 35 people are not the same product. Here is the arithmetic we use in every consultation, and the bands we see across India in 2026.",
  },

  { t: "h2", text: "The formula" },
  {
    t: "p",
    text: "Teacher talk + instructions + one example ≈ 15–20 minutes of a 60-minute hour. The remaining **40–45 minutes** is the speaking pool. Divide by the number of learners who actually get a turn. We use 60 minutes so you can compare any two classes. Our own classes are 70 minutes, which is about 9–12 minutes for you.",
  },
  {
    t: "table",
    caption: "Your mic, one 60-minute class. Assumes the teacher is not lecturing the whole hour.",
    head: ["Batch", "Speaking pool", "Your minutes"],
    rows: [
      ["1:1 (Cambly, EngVarta)", "50–55 min", "50–55 min: no classmates, no syllabus required"],
      [
        "About 6 learners (Learn With Smile)",
        "40–45 min",
        "About 8–10 min of you, plus hearing classmates",
      ],
      ["8–12 (British Council-style group)", "40–45 min", "4–6 min"],
      ["25–40 (typical city classroom)", "40–45 min", "1–2 min, often a round-robin once a week"],
    ],
  },
  {
    t: "bars",
    title: "Your speaking time in one 60-minute class",
    unit: "minutes",
    rows: [
      {
        label: "1:1 tutor app (Cambly, EngVarta)",
        low: 50,
        value: 55,
        display: "50–55 min",
        note: "No classmates, no course plan",
      },
      {
        label: "Learn With Smile batch, about 6 learners",
        low: 8,
        value: 10,
        display: "8–10 min",
        ours: true,
      },
      { label: "Group class, 8–12 learners", low: 4, value: 6, display: "4–6 min" },
      { label: "City classroom, 25–40 learners", low: 1, value: 2, display: "1–2 min" },
    ],
    say: "Count the faces in the room. Fewer faces, more minutes on the mic for you.",
    source:
      "Learn With Smile estimate: a 40–45 minute speaking pool in a 60-minute class, divided by the learners who get a turn.",
  },

  {
    t: "p",
    text: "Over **4 months at 3.5 live hours a week** (3 classes of 70 minutes) that is roughly **60 hours of class**. Your spoken minutes:",
  },
  {
    t: "ul",
    items: [
      "About 6 learners → about **8–10 hours of you speaking** in 4 months.",
      "30-student room → about **1–2 hours of you speaking** in 4 months.",
      "1:1 every day at 25 min → you can hit 5 hours in **two weeks**. Different product: no classmates, no course plan.",
    ],
  },
  {
    t: "bars",
    title: "Hours you speak in 4 months of class (about 60 class hours)",
    unit: "hours",
    rows: [
      {
        label: "Batch of about 6 learners",
        low: 8,
        value: 10,
        display: "about 8–10 hours",
        ours: true,
      },
      { label: "30-student room", low: 1, value: 2, display: "about 1–2 hours" },
    ],
    max: 10,
    say: "Same 60 hours of class. Several times more of it is you speaking.",
    source: "The per-class estimates above, over 3.5 live hours a week for 4 months.",
  },

  { t: "h2", text: "What the institutes are actually selling" },
  {
    t: "p",
    text: "Franchise classrooms in Kolkata, Pune, Chennai (Veta-style 2–4 months, ₹3,500–₹10,000) sell **presence**. Exam shops (EEC-style spoken English around ₹7,500) sell **a visa stack**. Native apps sell **minutes**. We sell **minutes + a course plan**, 3 live classes a week, from ₹1,199/month inclusive of taxes, with about 6 learners per batch.",
  },
  {
    t: "p",
    text: "EngVarta-style sessions from ~₹108 are the lowest price per *speaking minute* in India if you already have language. Cambly’s India plans (₹5,999–₹10,999 a month for 15–30 minutes a day, roughly ₹1,300 an hour) are the most expensive speaking minute. British Council (classroom modules ₹8,900–₹9,900 for 22.5 hours; online credit packs from ₹10,350 for 15 hours) sells a CEFR level and a brand: speaking time is 4–6 minutes in a 8–12 group, which is honest, just expensive per minute.",
  },

  { t: "h2", text: "How to audit a live class in 15 minutes" },
  {
    t: "ol",
    items: [
      "Count the faces on screen or in the room. If nobody will tell you the cap, assume 25+.",
      "Start a timer when *you* talk. Ignore teacher talk.",
      "Ask who will remember your v/w error next week. If the answer is “the platform”, it is 1:1. If the answer is a named teacher, it is a course.",
      "Ask GST, registration, lock-in. 18% on a “₹2,000” course is not a rounding error.",
    ],
  },
  { t: "h2", text: "Cost per speaking minute, roughly" },
  {
    t: "p",
    text: "A ₹1,399/month batch of around 6, twelve 70-minute classes a month, is about 8–10 minutes of you per hour: 112–140 minutes of you a month. That is roughly ₹10–₹12 a speaking minute, inclusive of taxes, plus hearing five classmates and a teacher correcting the same mistake every week. A 30-student ₹2,000/month room can be more expensive per minute you actually spoke. 1:1 at ₹108/15 min is ~₹7 a minute and has no course plan. Pick the unit you are buying.",
  },
  { t: "h2", text: "Online vs a city classroom" },
  {
    t: "p",
    text: "Add commute. [Online vs offline](/online-vs-offline-spoken-english-classes) and the city pages ([Mumbai](/spoken-english-classes-mumbai), [Delhi](/spoken-english-classes-delhi-ncr), [Bengaluru](/spoken-english-classes-bengaluru)) do that math in local terms. A 90-minute local each way for 2 minutes on the mic is the expensive class, whatever the brochure says.",
  },
  {
    t: "cta",
    course: "/course-consultation",
  },

  { t: "h2", text: "When fewer minutes are still the right buy" },
  {
    t: "ul",
    items: [
      "You need a **certificate**: buy the badge, not the mic.",
      "You already speak and only need **reps**, every day, with no plan. Buy 1:1 sessions.",
      "The learner is **under 16**: buy a kids or teens platform. Our batches are for learners 16+.",
    ],
  },
];
