/**
 * Bolo — the Learn With Smile practice app (November 2026).
 *
 * One app holds what used to be three loose parts of the package: the
 * practice sets (the old "learner portal"), the recorded video library and the
 * weekly teacher review. Live classes and the same teacher stay separate.
 *
 * Copy rules, kept here so every page says the same true thing:
 * - Bolo is a practice library learners use whenever they want, with a weekly
 *   teacher review. It is self-paced material, not a class. Never sell it as
 *   daily practice, a daily class or a streak (December 2026 cleanup); the
 *   app's own streak counter is not a selling point.
 * - Say only what Bolo does today: practice sets, video lessons, recordings
 *   sent to the teacher and the weekly review. No download counts, store
 *   ratings, AI-tutor claims or video counts.
 * - No store badges. The one public link is the demo (BOLO.demoUrl, from
 *   24 November 2026), which needs no payment; the full app's login details
 *   come on WhatsApp after admission. Never say the full app is free.
 * - Only our teachers hear a learner's recordings.
 * - Website copy around Bolo stays calm. Inside Bolo screens and mascot speech
 *   the voice is casual, short and second person, with a light Hinglish touch.
 */
import type { FeeSlug } from "@/lib/fees";

export const BOLO = {
  name: "Bolo",
  path: "/bolo",
  fullName: "Bolo, the Learn With Smile practice app",
  meaning: "Bolo means “speak!” in Hindi.",
  tagline: "Practise whenever you want, between your live classes.",
  oneLine:
    "Bolo is the Learn With Smile practice app: grammar, vocabulary, reading and speaking practice you do whenever you want, recorded video lessons, and a weekly review from your teacher. It is self-paced material, not a class. Included in every course fee.",
  access:
    "Bolo comes with every paid course. Login details come on WhatsApp after admission, and access runs while you are enrolled.",
  synonym: "Bolo is our learner portal app",
  privacy: "Only our teachers hear your recordings.",
  /** Public demo of the app. No payment, no login. */
  demoUrl: "https://bolo.learnwithsmile.app/demo",
  demoCta: "Try the Bolo demo",
  demoLine:
    "Try the Bolo demo, with no payment, at https://bolo.learnwithsmile.app/demo. The full app, with practice set for your course, video lessons and the weekly teacher review, comes with every paid course.",
} as const;

export type BoloTabKey = "practice" | "watch" | "review";

export type BoloTab = {
  key: BoloTabKey;
  label: string;
  /** What the website calls it (calm voice). */
  title: string;
  /** What Bolo says about it (casual voice). */
  casual: string;
  body: string;
  points: string[];
  icon: "pen" | "play" | "review";
  /** Accent used for this tab in the app mock-ups. */
  accent: "teal" | "amber" | "plum";
};

export const BOLO_TABS: BoloTab[] = [
  {
    key: "practice",
    label: "Practice",
    title: "Practice sets, whenever you want",
    casual: "Practice ready hai! 5 questions, then one short recording.",
    body: "Grammar and vocabulary sets, reading aloud, and whole conversations you record for your teacher. Do a set when it suits you: on the metro, at lunch, the night before class.",
    points: [
      "Grammar and vocabulary sets with instant feedback",
      "Reading practice: read aloud, then find the grammar in the text",
      "Speaking practice: a whole conversation, recorded for your teacher",
      "Self-paced: no timetable to keep up with, and nothing to make up",
    ],
    icon: "pen",
    accent: "teal",
  },
  {
    key: "watch",
    label: "Watch",
    title: "Video lessons chosen for your course",
    casual: "Headphones on: tips to start speaking, in short videos.",
    body: "Recorded lessons to revise any time: tips and tricks to start speaking, grammar you actually use, fluency, thinking in English and what to say when your mind goes blank.",
    points: [
      "Tips and tricks to start speaking English",
      "Grammar, fluency and thinking in English",
      "What to say when your mind goes blank",
      "Picked for your course, not a random playlist",
    ],
    icon: "play",
    accent: "amber",
  },
  {
    key: "review",
    label: "Review",
    title: "Your teacher reviews your week",
    casual: "Mithu ka message: your teacher checked this week's recordings.",
    body: "Every week your teacher reviews the reading and speaking you sent in Bolo, and writes notes on the mistakes that repeat. The next live class picks up from there.",
    points: [
      "Every week, your reading and speaking are reviewed",
      "Notes on the mistakes that repeat, not every small slip",
      "The next live class starts from that feedback",
      "Only our teachers hear your recordings",
    ],
    icon: "review",
    accent: "plum",
  },
];

/** Short lines the mascots say inside Bolo sections. Casual on purpose. */
export const BOLO_LINES = {
  hello: "Hi, I'm Bolo! Chalo, one quick set?",
  done: "Set done! Your teacher sees it this week.",
  correct: "Sahi jawab! That's the one.",
  wrong: "Almost! Here's the trick —",
  perfect: "5 out of 5: shabaash!",
  watch: "Headphones on. This one's only 4 minutes.",
  review: "I checked your week. Two small fixes: you've got this.",
  lost: "Even I fly into the wrong tree sometimes.",
  empty: "Nothing here yet: try another course.",
} as const;

export const BOLO_MASCOTS = [
  {
    key: "bolo",
    name: "Bolo",
    bird: "Indian rose-ringed parakeet",
    role: "Your practice buddy",
    body: "Bolo turns up in practice sets, video lessons and quiz answers. Cheerful, a bit chatty, and never preachy. The ring round Bolo's neck is a smile.",
    says: "Practice ready hai! One quick set?",
  },
  {
    key: "mithu",
    name: "Mithu",
    bird: "Scarlet macaw",
    role: "The calm, wise friend",
    body: "Mithu turns up for the weekly teacher review and on the days things go wrong. Bigger, brighter and kind about mistakes.",
    says: "Every mistake you send is one you won't repeat.",
  },
] as const;

export const BOLO_STEPS: { title: string; body: string }[] = [
  {
    title: "Book a consultation",
    body: "A live course consultation: a teacher hears you speak, finds your gap and recommends one course.",
  },
  {
    title: "Join your course",
    body: "Pick a batch slot and pay monthly. Bolo is included in the course fee.",
  },
  {
    title: "Get your Bolo login",
    body: "Login details come on WhatsApp after admission. Your first practice set is ready the same day.",
  },
];

/** What Bolo focuses on, per course. Live and teacher lines live in package.ts. */
export const BOLO_FOR_COURSE: Record<FeeSlug, string> = {
  "spoken-english":
    "Everyday words, short sentence patterns, reading aloud and your first recorded answers.",
  "communication-fundamentals":
    "Sentence patterns and words for each week's speaking job, reading aloud and short recorded answers.",
  "intermediate-english":
    "Grammar you just learnt inside real sentences, connectors and modals, reading for rhythm and recorded 60–90 second turns.",
  "interactive-speaking":
    "Whole-conversation practice, phrase brush-ups and reading for rhythm between sessions.",
};

export const BOLO_FAQ: { q: string; a: string }[] = [
  {
    q: "What is Bolo?",
    a: "Bolo is the Learn With Smile practice app: our learner portal app. It holds practice sets (grammar, vocabulary, reading and speaking) you do whenever you want, recorded video lessons chosen for your course, and the weekly review your teacher writes on the reading and speaking you send. It is self-paced material, not a class: the live classes are where you speak with your teacher.",
  },
  {
    q: "Can I try Bolo before I join?",
    a: "Yes. The Bolo demo needs no payment: https://bolo.learnwithsmile.app/demo. It shows how a practice set in Bolo works. The full app, with practice set for your course, video lessons and the weekly review from your teacher, comes with every paid course.",
  },
  {
    q: "Does Bolo cost extra?",
    a: "No. Bolo is included in every paid course fee. There is no separate app fee and no material fee.",
  },
  {
    q: "How do I get Bolo?",
    a: "Book a consultation, join a course, and your Bolo login details come on WhatsApp after admission.",
  },
  {
    q: "Can I use Bolo without live classes?",
    a: "You can try the demo on its own at https://bolo.learnwithsmile.app/demo. The full Bolo app is the practice between your live classes: it is part of a course, not a separate product.",
  },
  {
    q: "Who hears my recordings?",
    a: "Only our teachers. Your teacher listens to the reading and speaking you send in Bolo and reviews it every week.",
  },
  {
    q: "Do I have to practise in Bolo every day?",
    a: "No. Bolo is a practice library: use it whenever you want, as often as suits your week. Your teacher reviews what you send once a week, and the live classes are where the speaking happens.",
  },
  {
    q: "What happens to Bolo after my course ends?",
    a: "Access runs while you are enrolled. Learners who enrolled by 30 November 2026 keep Bolo for one extra month after their course, at no charge, as promised then.",
  },
  {
    q: "Which phone do I need?",
    a: "Any smartphone with an up-to-date browser works. The details come with your login.",
  },
];
