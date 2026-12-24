import type { ArticleBody } from "@/content/blog/blocks";

/** /contact — added 29 Nov 2026. Facts mirror CONTACT in src/lib/seo.ts. */
export const body: ArticleBody = [
  {
    t: "p",
    text: "**Short answer.** Message us on WhatsApp at +91 96744 79949. A teacher replies between 10am and midnight IST, every day, usually within 24 hours. We do not make sales calls.",
  },
  {
    t: "table",
    caption: "How to reach Learn With Smile",
    head: ["What", "Details"],
    rows: [
      ["WhatsApp (preferred)", "+91 96744 79949, 10am to midnight IST, every day"],
      ["Phone", "+91 96744 79949, if WhatsApp is not possible"],
      ["Email", "info@learnwithsmile.app"],
      [
        "Registered office",
        "75/2/4, Raja Ram Mohan Roy Road, Kolkata, West Bengal 700008, India ([Kolkata page](/spoken-english-classes-kolkata))",
      ],
      ["Legal name and GSTIN", "LEARN WITH SMILE SOLE PROPRIETORSHIP · 19CFGPD7931C1ZL"],
    ],
  },
  {
    t: "p",
    text: "Classes are live online only. The Kolkata address is our registered office, not a walk-in classroom, so please message before you visit.",
  },

  { t: "h2", text: "What to write in your first message" },
  {
    t: "p",
    text: "A teacher can place you in one reply if your first message says:",
  },
  {
    t: "ul",
    items: [
      "Your goal: a job interview, meetings and client calls, daily conversation, or something else.",
      "Your level: one line on what you can and cannot say in English today, or your [level-test](/english-speaking-level-test) score.",
      "Your best time: afternoon, evening or night IST. Classes run 2 or 3 times a week on a schedule sent on WhatsApp.",
      "Whether you want explanations in English only, or in Hindi or Bengali.",
    ],
  },
  {
    t: "p",
    text: "Fees are on the [fees page](/english-class-fees-india): from ₹1,199/month inclusive of taxes, billed one month at a time.",
  },

  { t: "h2", text: "Complaints and policies" },
  {
    t: "p",
    text: "For a complaint about a fee, a refund or a class, write to our Grievance Officer; the details are in the [privacy policy](/privacy#grievance-officer). Refunds are explained on the [refunds page](/refunds) and the full terms on the [terms page](/terms).",
  },
];
