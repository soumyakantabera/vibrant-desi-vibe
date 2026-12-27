/**
 * The complete package: every monthly course = live classes + the Bolo
 * practice library (practice materials, video lessons, weekly teacher review)
 * + the same teacher. Bolo is self-paced material learners use whenever they
 * want; it is never described as a daily class or daily practice (December
 * 2026). Bolo copy and FAQs live in src/lib/bolo.ts.
 *
 * One source for the homepage sections, course pages, FAQs and the assistant
 * files, so the claims never drift apart. Keep every line factual: no video
 * counts, no durations for Bolo tasks, nothing Bolo does not do today.
 */
import type { FeeSlug } from "@/lib/fees";

export type PartKey = "live" | "portal" | "videos" | "review" | "teacher";

/** Package colour code — the same four colours on every page. */
export const PART_TONE: Record<
  PartKey,
  { fill: string; soft: string; text: string; ring: string; label: string }
> = {
  live: {
    fill: "bg-brand",
    soft: "bg-brand-soft",
    text: "text-brand-deep",
    ring: "border-brand",
    label: "Live classes",
  },
  portal: {
    fill: "bg-indigo-pop",
    soft: "bg-slate-soft",
    text: "text-[#263F63]",
    ring: "border-indigo-pop",
    label: "Bolo · Practice",
  },
  videos: {
    fill: "bg-sunshine",
    soft: "bg-amber-soft",
    text: "text-[#6A4A10]",
    ring: "border-sunshine",
    label: "Bolo · Watch",
  },
  review: {
    fill: "bg-plum",
    soft: "bg-plum-soft",
    text: "text-[#4E3470]",
    ring: "border-plum",
    label: "Bolo · Review",
  },
  teacher: {
    fill: "bg-coral",
    soft: "bg-terra-soft",
    text: "text-[#8A3626]",
    ring: "border-coral",
    label: "Same teacher",
  },
};

export const PACKAGE_ONE_LINE =
  "Every course includes live classes with the same teacher, practice materials and the Bolo app (practise whenever you want, with a weekly teacher review of your reading and speaking), in one monthly fee.";

export const WEEK: {
  day: string;
  kind: "Live class" | "Bolo";
  /** Which Bolo tab the day lives in. */
  tab?: "Practice" | "Watch" | "Review";
  title: string;
  detail: string;
  video?: boolean;
}[] = [
  {
    day: "Mon",
    kind: "Bolo",
    tab: "Practice",
    title: "Grammar + vocabulary in Bolo",
    detail:
      "Grammar and vocabulary practice in Bolo when it suits you, plus a short video with a tip to start speaking.",
    video: true,
  },
  {
    day: "Tue",
    kind: "Live class",
    title: "Speak, get corrected",
    detail:
      "A live class in a batch of about 6 with your teacher. You speak in every round and get corrected on the spot.",
  },
  {
    day: "Wed",
    kind: "Bolo",
    tab: "Practice",
    title: "Reading and speaking practice",
    detail:
      "Read a short passage aloud, or record a whole conversation for your teacher's weekly review. Optional, at your own pace.",
    video: true,
  },
  {
    day: "Thu",
    kind: "Live class",
    title: "Use it in conversation",
    detail:
      "Your second live class: the same teacher and batch, questions and short turns, with correction as you speak.",
  },
  {
    day: "Fri",
    kind: "Bolo",
    tab: "Review",
    title: "Teacher reviews your week",
    detail:
      "Your teacher reviews the reading and speaking you submitted this week and sends notes on what to fix next.",
  },
  {
    day: "Sat",
    kind: "Live class",
    title: "Role-plays + real talk",
    detail:
      "Your third live class: conversations, role-plays and course-specific practice for interviews, meetings and presentations.",
  },
  {
    day: "Sun",
    kind: "Bolo",
    tab: "Watch",
    title: "Catch up + videos",
    detail: "Catch up at your own pace, or watch any video lesson in Bolo: tips, grammar, fluency.",
    video: true,
  },
];

export type VideoCourse = "Fundamentals" | "Intermediate" | "Interactive Speaking";

export const VIDEO_TOPICS: { cat: string; title: string; blurb: string; tags: VideoCourse[] }[] = [
  {
    cat: "Tips & tricks",
    title: "Tips and tricks to start speaking",
    blurb: "Simple ways to say your first sentences out loud, and keep going.",
    tags: ["Fundamentals", "Intermediate", "Interactive Speaking"],
  },
  {
    cat: "Grammar",
    title: "Grammar you actually use",
    blurb: "Tenses, articles and prepositions through real sentences, not rule lists.",
    tags: ["Fundamentals", "Intermediate", "Interactive Speaking"],
  },
  {
    cat: "Thinking",
    title: "Stop translating in your head",
    blurb: "Habits to think straight in English, so replies come faster.",
    tags: ["Fundamentals", "Intermediate", "Interactive Speaking"],
  },
  {
    cat: "Mind blank",
    title: "When your mind goes blank",
    blurb: "What to say in the first three seconds to buy time and restart calmly.",
    tags: ["Fundamentals", "Intermediate", "Interactive Speaking"],
  },
  {
    cat: "Phrases",
    title: "Small words, big difference",
    blurb: "Connectors and natural fillers that make your speech flow.",
    tags: ["Fundamentals", "Intermediate", "Interactive Speaking"],
  },
  {
    cat: "Fluency",
    title: "Fluency drills for work talk",
    blurb: "Rhythm, linking and pace drills to repeat along with.",
    tags: ["Fundamentals", "Intermediate", "Interactive Speaking"],
  },
  {
    cat: "Workplace",
    title: "Meetings and email phrases",
    blurb: "Agree, disagree, update and follow up: politely and clearly.",
    tags: ["Interactive Speaking"],
  },
  {
    cat: "Workplace",
    title: "Client calls and presentations",
    blurb: "Open, structure and close a call or a short talk with confidence.",
    tags: ["Interactive Speaking"],
  },
  {
    cat: "Interview",
    title: "Tell me about yourself + STAR",
    blurb: "A 60-second introduction and STAR answers that sound like you.",
    tags: ["Interactive Speaking", "Fundamentals"],
  },
  {
    cat: "Speaking",
    title: "Small talk without freezing",
    blurb: "Easy openers and follow-up questions for any conversation.",
    tags: ["Interactive Speaking"],
  },
];

export const BEFORE_NOW: { row: string; before: string; now: string }[] = [
  {
    row: "Live classes",
    before: "2 or 3 a week depending on the course, about 6 learners",
    now: "3 a week in every course, 70 minutes each, about 6 learners",
  },
  {
    row: "Between classes",
    before: "Worksheets",
    now: "Grammar, vocabulary, reading and speaking in Bolo, whenever you want",
  },
  {
    row: "Feedback",
    before: "In class",
    now: "In class + a weekly teacher review in Bolo of your reading and speaking",
  },
  {
    row: "Conversation",
    before: "In class",
    now: "In class + whole conversations you record in Bolo",
  },
  {
    row: "Grammar",
    before: "Corrected while you speak",
    now: "Plus grammar in real texts and interactive practice",
  },
  {
    row: "Words & phrases",
    before: "Picked up in class",
    now: "Regular brush-ups + natural phrases to use",
  },
  {
    row: "Revision",
    before: "Class recordings",
    now: "Video lessons in Bolo, chosen for your course",
  },
];

/** Per-course emphasis inside the same four parts. */
export const COURSE_PACKAGE: Record<
  FeeSlug,
  {
    live: string;
    portal: string;
    videos: string;
    review: string;
    teacher: string;
    videoTag: VideoCourse;
  }
> = {
  "spoken-english": {
    live: "Three 70-minute classes a week: 20 minutes on one pattern, explained in Hindi or Bengali, then 50 minutes of speaking it in English with correction.",
    portal:
      "Everyday words, short sentence patterns, reading aloud and your first recorded answers.",
    videos:
      "How to start speaking, grammar you actually use, and what to say when your mind goes blank.",
    review:
      "Every week your teacher reviews your reading aloud and recorded sentences, and points out what to say again.",
    teacher: "The same teacher every class, who can explain in Hindi or Bengali.",
    videoTag: "Fundamentals",
  },
  "communication-fundamentals": {
    live: "Three 70-minute classes a week, 36 in the course. Each class sets one speaking job (introduce yourself, describe your work, give an opinion, a short phone call) and everyone speaks several times with correction.",
    portal:
      "Sentence patterns and words for the week's speaking job, reading aloud and short recorded answers.",
    videos:
      "Stop translating in your head, what to say when your mind goes blank, grammar you actually use.",
    review:
      "Every week your teacher reviews your reading aloud and recorded speaking, and points out the mistakes that repeat.",
    teacher: "The same teacher every class, who knows where you pause and why.",
    videoTag: "Fundamentals",
  },
  "intermediate-english": {
    live: "20 minutes of grammar, then 50 minutes of talk: timed turns, debates, listening to real clips and 2–3 minute presentations.",
    portal:
      "Grammar you just learnt inside real sentences, connector and modal brush-ups, reading aloud for rhythm and recorded 60–90 second turns.",
    videos:
      "Tenses and articles in real speech, connectors, cutting fillers, and how to disagree politely.",
    review:
      "Every week your teacher reviews your recorded turns and reading, and marks the grammar slips that keep coming back.",
    teacher: "The same teacher every class, who tracks your grammar and your fillers week by week.",
    videoTag: "Intermediate",
  },
  "interactive-speaking": {
    live: "Debates, stories and role-plays (team meetings, status updates, client calls and presentations) that make you talk before you overthink.",
    portal:
      "Whole-conversation practice, phrase brush-ups and reading for rhythm between sessions.",
    videos:
      "Fluency drills, small talk without freezing, meeting and call phrases, and mind-blank fixes.",
    review:
      "Every week your teacher reviews your recorded conversations and reading, focusing on where the freeze starts.",
    teacher: "The same teacher every class, who notices when the freeze starts and why.",
    videoTag: "Interactive Speaking",
  },
};

/**
 * Talk time per hour of class — the site's published estimate
 * (blog: speaking-minutes-in-a-60-minute-class). Upper bound drives the bar.
 */
export const TALK_TIME: { label: string; range: string; max: number; ours?: boolean }[] = [
  { label: "Learn With Smile · about 6 learners", range: "8–10 min", max: 10, ours: true },
  { label: "Group class · 8–12 learners", range: "4–6 min", max: 6 },
  { label: "City classroom · 25–40 learners", range: "1–2 min", max: 2 },
];

/**
 * How the options compare, by category (not by brand). Ranges are typical
 * 2026 public prices for each category and are labelled as such on the page.
 */
export type Mark = "yes" | "part" | "no";
export const MARKET_COLUMNS = [
  "AI speaking apps",
  "1:1 tutor apps",
  "Large-batch classrooms",
  "Learn With Smile",
] as const;
export const MARKET_ROWS: { label: string; marks: [Mark, Mark, Mark, Mark]; note?: string }[] = [
  { label: "Live human teacher", marks: ["no", "yes", "yes", "yes"] },
  { label: "Speak with real people under real pressure", marks: ["no", "part", "part", "yes"] },
  { label: "Enough speaking time for you", marks: ["yes", "yes", "no", "yes"] },
  {
    label: "Practice material between classes, whenever you want",
    marks: ["yes", "part", "no", "yes"],
  },
  { label: "A teacher reviews your practice every week", marks: ["no", "part", "no", "yes"] },
  { label: "Structured course with a map", marks: ["part", "part", "yes", "yes"] },
  { label: "Recorded video lessons to revise", marks: ["part", "no", "part", "yes"] },
  { label: "Same teacher who remembers your mistakes", marks: ["no", "part", "part", "yes"] },
  { label: "Indian workplace and interview context", marks: ["part", "part", "yes", "yes"] },
];
export const MARKET_PRICE: [string, string, string, string] = [
  "₹299–₹2,500 / month",
  "₹2,700–₹5,500 / month",
  "₹1,500–₹6,000 / 3 months",
  "₹1,199–₹1,999 / month",
];
