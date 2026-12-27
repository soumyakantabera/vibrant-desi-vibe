import type { ArticleBody } from "./blocks";

/**
 * /blog/is-a-spoken-english-course-worth-it
 * The readiness check. Sources for every number:
 * research_notes/market-research-serious-learners-nov-2026.md.
 */
export const body: ArticleBody = [
  {
    t: "p",
    text: "Whether a spoken English course pays off depends mostly on the hours you can give it. Run these seven checks before you pay anyone, us included. If three or more fail, wait a few weeks.",
  },

  { t: "h2", text: "Why it is worth getting right" },
  {
    t: "ul",
    items: [
      "NITI Aayog’s February 2025 report on state universities, which teach over 80% of India’s graduates, names weak English as a barrier to getting a job.",
      "In ETS’s March 2026 survey, 91% of Indian HR decision makers said a tighter job market raises the need for English. The India sample was 87 people, so read it as a signal.",
      "Cambridge English estimates about 180–200 guided learning hours to reach A2, 350–400 for B1 and 500–600 for B2, counted from zero.",
    ],
  },

  { t: "h2", text: "The 7-point readiness check" },
  {
    t: "ol",
    items: [
      "You can name one situation to fix: an HR round, client calls, daily conversation. “Improve my English” gives a teacher nothing to aim at.",
      "You can attend 3 fixed live classes a week (afternoon, evening or night IST) for months, not weeks. Rotating shifts make this hard. Our classes are not daily, and they are not recorded lectures.",
      "You can practise 15–20 minutes between classes, whenever it suits you. Classes give 14 live hours a month; much of the progress happens in between.",
      "You can stay long enough: Basic Spoken English is a 3-month course of 36 live sessions, Communication Fundamentals a 3-month course of 36 live sessions, Intermediate English Communication 4 months and Interactive Speaking 3 months, each extendable; GDPI & Interview Preparation is 4 weeks before your interview. You pay monthly, but the plan needs the months.",
      "You are willing to speak, and get things wrong, in front of about 5 other adults every class.",
      "You accept that nobody becomes fluent in a month, and that a course gives you practice and correction, not a promise.",
      "You can fund it month by month: Basic Spoken English ₹1,199/month, Communication Fundamentals ₹1,399/month, Intermediate English Communication ₹1,999/month, Interactive Speaking ₹1,599/month, or GDPI & Interview Preparation ₹4,999 once, inclusive of taxes.",
    ],
  },

  { t: "h2", text: "Score yourself" },
  {
    t: "table",
    head: ["Checks you pass", "What to do"],
    rows: [
      ["7 of 7", "Pick a course and start this month."],
      ["5–6", "Fix the ones that failed, then start."],
      [
        "3–4",
        "Practise on your own for 3–4 weeks first: record yourself for 2 minutes, three times a week. If you keep it up, you are ready.",
      ],
      [
        "0–2",
        "Hold off on paying. Take the [1-minute level check](/english-speaking-level-test), practise on your own, and come back when you can attend every week.",
      ],
    ],
  },

  { t: "h2", text: "Who should not join us" },
  {
    t: "ul",
    items: [
      "Anyone under 16. Our batches are for learners 16+.",
      "Anyone who needs an IELTS, PTE or TOEFL score, or a certificate.",
      "Anyone who wants 1:1 lessons, a daily class or a classroom to walk into, and anyone outside India.",
      "Anyone looking for a promised job. We do not promise jobs, salaries or bands.",
    ],
  },

  { t: "h2", text: "How we handle your money" },
  {
    t: "ul",
    items: [
      "You pay one month at a time by UPI or card. No EMI, loan, auto-debit or annual lock-in.",
      "A month cancelled before its first class is refunded in full. See [our refund policy](/refunds) and [Before you pay](/before-you-pay-spoken-english-course).",
      "Want to see a class first? The [₹199 Demo Class](/course-demo-session) is one live class, adjusted in your fee if you join within 48 hours.",
    ],
  },

  { t: "h2", text: "If you passed" },
  {
    t: "p",
    text: "Take the [1-minute level check](/english-speaking-level-test): four questions about your speaking, then your goal, your deadline and whether you can attend fixed classes. Then book a consultation: WhatsApp opens with your answers written in, a teacher hears you speak for about a minute, and you get one course, a batch and the fee in writing.",
  },
  {
    t: "cta",
    course: "/course-consultation",
  },
];
