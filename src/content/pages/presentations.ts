import type { ArticleBody } from "@/content/blog/blocks";

/** /english-for-presentations-india */
export const body: ArticleBody = [
  {
    t: "p",
    text: "**Short answer.** To explain your work in English, say the result first, then three points, then what you need: **one outcome, three points, one ask.** Aim for 3 minutes that your manager can repeat to someone else. [Interactive Speaking](/course-interactive-speaking) practises this live, with questions from the batch: ₹1,599/month. Rohan now walks working papers with partners in Mumbai: [his story](/success-stories).",
  },

  { t: "h2", text: "The 3-minute spine" },
  {
    t: "example",
    label: "Standup or client update",
    lines: [
      "Outcome: We cut the refund delay from 48 hours to 12.",
      "Beat 1: We mapped where tickets sat overnight.",
      "Beat 2: We moved two checks to the same form.",
      "Beat 3: Misses dropped from eleven a month to one.",
      "Ask: Approve the same form for the Pune queue this week.",
    ],
  },
  {
    t: "p",
    text: "Write those five lines before you open the deck. The slides are pictures of the lines, not the other way around. If you start with 18 slides, you will read them. Reading is not presenting.",
  },

  {
    t: "example",
    label: "The first sentence, before and after",
    lines: [
      "Before: “Good morning everyone, today I will try to explain about the project which we started in June.”",
      "After: “Refunds now take 12 hours instead of 48. I will show you how, and ask for one approval.”",
    ],
  },

  { t: "h2", text: "Where speakers usually lose the room" },
  {
    t: "table",
    caption: "Fixes we practise in class, not accent tips.",
    head: ["Habit", "What the room hears", "Swap"],
    rows: [
      ["History first", "We are lost", "Outcome first, then how"],
      ["“I will try to explain”", "You already apologised", "“Here’s the result.”"],
      ["Reading every bullet", "They opened mail", "One sentence per slide, said, not read"],
      ["No ask", "Nice story. Next.", "One decision, one date"],
    ],
  },

  { t: "h2", text: "Standups vs client decks vs interviews" },
  {
    t: "ul",
    items: [
      "**Standup (60–90 seconds):** yesterday, today, stuck. Same spine, shorter. Ananya now runs these.",
      "**Client deck (3–5 minutes):** outcome, three beats, ask. Neha’s lane.",
      "**Interview “tell me about a project”:** [60-second Tell Me About Yourself](/blog/tell-me-about-yourself-in-60-seconds) uses the same muscle. Sneha’s mocks sit here.",
    ],
  },

  { t: "h2", text: "Which class" },
  {
    t: "p",
    text: "If you can already chat and the deck is the problem → Interactive Speaking, 36 sessions in 3 months, ₹1,599/mo. If you freeze before slide one → Interactive, 36 sessions in 3 months, ₹1,599/mo. If you present with the same grammar mistakes → [Intermediate English Communication](/course-intermediate-english), 48 sessions in 4 months, ₹1,999/mo. If everyday sentences are still the gap → Communication Fundamentals, 36 sessions in 3 months, ₹1,399/mo, then come back to decks. [Which class do I need?](/spoken-business-or-interactive-english).",
  },
  {
    t: "p",
    text: "Working a shift? [English for working professionals](/english-for-working-professionals-india). Calls more than decks? [Client-call English](/english-for-client-calls-india).",
  },

  { t: "h2", text: "Ways to practise presenting, compared" },
  {
    t: "table",
    head: ["Option", "Good for", "Where it falls short"],
    rows: [
      [
        "Toastmasters",
        "Regular prepared speeches with evaluation; clubs in many Indian cities and companies",
        "Dues in US dollars every six months plus club dues; peer feedback, not teaching",
      ],
      [
        "Recording yourself",
        "Free; shows filler words and pace",
        "Nobody tells you what to change",
      ],
      [
        "YouTube or TED-style courses",
        "Structure and delivery ideas",
        "Watching is not presenting",
      ],
      [
        "Company presentation training",
        "Free to you, in your company's context",
        "Usually one-off",
      ],
      [
        "Interactive Speaking class",
        "Real work updates rehearsed weekly with a teacher",
        "Group format, set weekly schedule, ₹1,599/month",
      ],
    ],
  },
  { t: "h2", text: "Signposting phrases that keep the room with you" },
  {
    t: "table",
    head: ["To", "Say"],
    rows: [
      ["Open", "“I'll cover three things: what changed, why, and what I need from you.”"],
      ["Move on", "“That's the problem. Now, the fix.”"],
      ["Point at data", "“The number that matters is the drop from 48 hours to 12.”"],
      [
        "Handle a question you can't answer",
        "“Good question: I'll check and send it by end of day.”",
      ],
      ["Close", "“So the ask is: approve the form for Pune this week.”"],
    ],
  },

  {
    t: "cta",
    course: "/course-interactive-speaking",
  },
];
