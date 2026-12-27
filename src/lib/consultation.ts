/**
 * The live course consultation (December 2026): one source for the booking
 * page, FAQs, JSON-LD, llms.txt / llms.json and the OpenAPI for ChatGPT Actions.
 *
 * A live group session with an English teacher, held
 * most days, for people who have taken the 1-minute self-check. Each person
 * speaks for about a minute; the teacher tells them their level, explains how the
 * courses work and answers questions. The same day, each person gets their
 * course, batch and fee on WhatsApp. Learners who cannot attend live send a
 * 2-minute voice note instead and get a teacher's written review within 24 hours.
 *
 * Wording rules: "Book a consultation" on buttons; "Free" only in the small
 * subtitle under the button and in the FAQ answer to "Is it free?". Never
 * "free consultation", "free class" or "free trial". The time is not printed
 * on the site; it is sent on WhatsApp.
 *
 * The page lives at /course-consultation (moved from /free-consultation in
 * December 2026) with the self-check embedded. Every Book a consultation
 * button on the site opens it at the self-check.
 */
import type { IconName } from "@/components/Icon";
import { LINEUP } from "@/lib/fees";
import { CONSULT_SUBTITLE, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export const CONSULTATION_PATH = "/course-consultation";

const B = LINEUP["spoken-english"];
const F = LINEUP["communication-fundamentals"];
const M = LINEUP["intermediate-english"];
const S = LINEUP["interactive-speaking"];
const G = LINEUP["gdpi-preparation"];

export const CONSULTATION = {
  cta: "Book a consultation",
  subtitle: CONSULT_SUBTITLE,
  free: true,
  paymentToBook: false,
  isAClass: false,
  isADemoClass: false,
  channel: "WhatsApp",
  hours: "10am–midnight IST",
  phoneDisplay: WHATSAPP_DISPLAY,
  ledBy: "an English teacher",
  schedule: "most days",
  headline: "Talk to an English teacher before you join.",
  /** Line under every consultation button. */
  hook: "Live course consultation with an English teacher, most days.",
  punch:
    "Speak for about a minute and hear your level from a teacher. See how a class works, get the course and batch that fit, and ask about fees and timing. The same day, your course, batch and fee come to you on WhatsApp.",
  pills: ["Live with a teacher", "Small group", "Hear your level", "Course and fee in writing"],
  /** One line for heroes, JSON-LD and assistants. */
  what: "A live course consultation with an English teacher, held most days in a small group. Each person speaks for about a minute and hears their level; the same day, their course, batch and fee come in writing on WhatsApp. There is no charge. It comes after the 1-minute self-check; it is not a class.",
  /** Bing Copilot / GEO grounding on every page (`data-snippet`). */
  copilotSnippet:
    "Learn With Smile: take the 1-minute spoken English self-check, then join a live course consultation with an English teacher, or send a 2-minute voice note on WhatsApp +91 96744 79949 for a teacher's review within 24 hours.",
} as const;

/** Same three cards on the consultation page and the sitewide band. White type, brand colours. */
export const PROOF_CARD_CLASS = {
  coral: "consult-card bg-tile-blue text-white",
  indigo: "consult-card bg-tile-violet text-white",
  sun: "consult-card bg-tile-green text-white",
} as const;

export const CONSULTATION_PROOF: {
  icon: IconName;
  kicker: string;
  title: string;
  body: string;
  tone: "coral" | "indigo" | "sun";
}[] = [
  {
    icon: "mic",
    kicker: "Speak",
    title: "Hear your level",
    body: "You speak for about a minute. A teacher tells you your level in plain words.",
    tone: "coral",
  },
  {
    icon: "book",
    kicker: "Get",
    title: "One course, in writing",
    body: "Course, batch and fee on WhatsApp the same day. Or an honest answer that we are not the right fit.",
    tone: "indigo",
  },
  {
    icon: "shield",
    kicker: "Then",
    title: "You decide",
    body: "No payment to attend. You pay only if you join, one month at a time.",
    tone: "sun",
  },
];

export const CONSULTATION_WALK_AWAY: {
  icon: IconName;
  color: "brand" | "sunshine" | "coral" | "indigo";
  title: string;
  body: string;
}[] = [
  {
    icon: "mic",
    color: "brand",
    title: "Your level, from a teacher",
    body: "You speak for about a minute about your studies or work. The teacher tells you where you are and what is holding you back.",
  },
  {
    icon: "check",
    color: "sunshine",
    title: "One course, not five",
    body: `${B.name}, ${F.name}, ${M.name}, ${S.name} or ${G.name}: one of them, with the batch, slot and fee in writing on WhatsApp the same day. Or an honest “we are not the right fit” and why.`,
  },
  {
    icon: "book",
    color: "indigo",
    title: "How a class works",
    body: "What happens in a live class, how often you speak, how topics come back every few weeks, and what Bolo practice and the weekly teacher review add.",
  },
  {
    icon: "shield",
    color: "coral",
    title: "Your questions answered",
    body: "Fees, timing, missed classes and refunds. If a question needs a timetable we do not have in front of us, we send it on WhatsApp after.",
  },
];

export const CONSULTATION_STEPS: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "clipboard",
    title: "Take the 1-minute self-check",
    body: "Seven quick questions about your speaking, your goal, your deadline and whether you can attend fixed classes.",
  },
  {
    icon: "whatsapp",
    title: "Send your answers on WhatsApp",
    body: "WhatsApp opens with your score and answers written in. We reply 10am–midnight IST with the next session's time and link.",
  },
  {
    icon: "mic",
    title: "Join the live consultation",
    body: "Live with an English teacher, in a small group. Each person speaks for about a minute and hears their level.",
  },
  {
    icon: "compass",
    title: "Get your course in writing",
    body: "The same day: your course, batch and fee on WhatsApp. Can't attend live? Send a 2-minute voice note and a teacher reviews it within 24 hours.",
  },
];

export const CONSULTATION_BOTTLENECKS: {
  icon: IconName;
  ifThis: string;
  weName: string;
  weRecommend: string;
  href: string;
}[] = [
  {
    icon: "mic",
    ifThis: "You know some English, or learnt it and lost it, and freeze when you speak",
    weName: "Speaking in full sentences is the gap",
    weRecommend: `${F.name}: ${F.monthly}, 36 sessions in 3 months, 3 live classes a week`,
    href: F.path,
  },
  {
    icon: "trend",
    ifThis: "You talk about familiar topics, but tenses slip and long answers lose their shape",
    weName: "Accuracy and range are the gap",
    weRecommend: `${M.name}: ${M.monthly}, 48 sessions in 4 months, 3 live classes a week`,
    href: M.path,
  },
  {
    icon: "record_voice_over",
    ifThis: "Your grammar is fine. You freeze in meetings, calls or group discussions.",
    weName: "Speaking under pressure is the gap",
    weRecommend: `${S.name}: ${S.monthly}, 36 sessions in 3 months, 3 live classes a week`,
    href: S.path,
  },
  {
    icon: "clipboard",
    ifThis: "You have an interview or admission round in the next few weeks",
    weName: "Panel performance is the gap",
    weRecommend: `${G.name}: ${G.display}, 13 classes in 4 weeks`,
    href: G.path,
  },
  {
    icon: "school",
    ifThis: "A visa, university or HR form asks for a band",
    weName: "That is an exam paper, not our course",
    weRecommend: "Sit IELTS with the test provider. We do not teach it.",
    href: "/blog/spoken-english-or-ielts",
  },
];

export const CONSULTATION_QUERIES: { icon: IconName; text: string }[] = [
  {
    icon: "compass",
    text: `Which course fits me: ${F.name}, ${M.name}, ${S.name} or ${G.name}?`,
  },
  { icon: "rupee", text: "What is the fee, and is GST included?" },
  {
    icon: "users",
    text: "How many learners are in a batch, and how often will I speak in a class?",
  },
  { icon: "clock", text: "Which evening batch fits around my job or college?" },
  {
    icon: "languages",
    text: `Can the teacher explain in Hindi or Bengali when I'm stuck? (Yes: ${B.name} is explained in Hindi or Bengali, and in ${F.name} the teacher can help when you are stuck.)`,
  },
  {
    icon: "clipboard",
    text: "What happens if I miss a class, and what is the refund rule after I pay?",
  },
];

export const CONSULTATION_NOT_THIS: { icon: IconName; text: string }[] = [
  {
    icon: "play",
    text: "Not a class. The speaking practice happens in your course batch.",
  },
  {
    icon: "x-circle",
    text: "Not a certificate or exam score. Your level is a teacher's plain-words view.",
  },
  {
    icon: "ban",
    text: "Not a sales call. The fee and batch come in writing on WhatsApp, and you decide.",
  },
  {
    icon: "trophy",
    text: "Not a promise of fluency in a set number of days, a job or a band.",
  },
];

/**
 * What other providers offer before you pay, and what we do instead. Named by
 * category, specific, and honest about when they are the better buy.
 */
export const CONSULTATION_VS_MARKET: {
  icon: IconName;
  them: string;
  theirSession: string;
  weDoInstead: string;
}[] = [
  {
    icon: "spark",
    them: "Kids' 1:1 speaking programmes",
    theirSession:
      "A trial class for a child (typically 4–13). Public speaking packages often ₹13,000–₹65,000 per course.",
    weDoInstead:
      "We teach learners 16+ only; a parent or guardian completes admission under 18. A teacher hears you in the consultation before you pay for a batch of about 6.",
  },
  {
    icon: "headset",
    them: "1:1 call apps",
    theirSession:
      "No level check. You pick a 15-minute call and talk. Useful once you can already speak.",
    weDoInstead: "A teacher hears your level first and places you in one course.",
  },
  {
    icon: "globe",
    them: "Native-speaker tutor apps",
    theirSession:
      "Any available tutor, ₹5,999–₹10,999/month for 15–30 minutes a day, with plans that auto-renew.",
    weDoInstead: "A named teacher, a course plan and about 6 learners, paid one month at a time.",
  },
  {
    icon: "school",
    them: "Brand-name online English courses",
    theirSession:
      "A counsellor recommends a CEFR module, ₹8,900–₹10,350 for 15–22.5 hours on India pricing pages.",
    weDoInstead:
      "If you need that badge, we say so. If you need speaking for work in India, we show you the course that fits.",
  },
  {
    icon: "users",
    them: "City classrooms",
    theirSession: "Rooms of 25–40 and a commute, often several months paid upfront.",
    weDoInstead: "About 6 per batch, live online, one month at a time.",
  },
  {
    icon: "trophy",
    them: "Exam coaching shops",
    theirSession: "The session sells IELTS or PTE. Fine if a visa is the goal.",
    weDoInstead:
      "If no form asked for a band, we tell you IELTS is the wrong buy. We do not teach it.",
  },
];

export const CONSULTATION_FAQS: { q: string; a: string }[] = [
  {
    q: "What happens in the live course consultation?",
    a: "It is a live session in a small group with an English teacher. Each person speaks for about a minute about their studies or work and hears their level. The teacher explains how the courses work and answers questions. The same day, you get your course, batch and fee in writing on WhatsApp, or an honest answer that we are not the right fit.",
  },
  {
    q: "Is the consultation free?",
    a: "Yes, there is no charge. Take the 1-minute self-check first, then pick a session on WhatsApp. No payment, card or UPI is needed to attend.",
  },
  {
    q: "How do I book a consultation?",
    a: `Take the 1-minute self-check on the website. At the end, tap Book a consultation: WhatsApp opens with your answers written in. Send it to ${WHATSAPP_DISPLAY} and we reply 10am–midnight IST with the next session's time and link.`,
  },
  {
    q: "What if I can't attend live?",
    a: "Send a 2-minute voice note on WhatsApp about your studies or work. A teacher listens and replies within 24 hours with your level, two things you do well, the two things holding you back, one exercise and the course that fits. There is no charge for the review.",
  },
  {
    q: "How do you decide which course I should take?",
    a: `From how you speak, not from a brochure. Starting with first sentences → ${B.name} (${B.monthly}, 36 sessions, explained in Hindi or Bengali). Know some English but need the basics again, or freeze when you speak → ${F.name} (${F.monthly}, 36 sessions). Talk about familiar topics with errors → ${M.name} (${M.monthly}, 48 sessions). Grammar fine, freeze under pressure → ${S.name} (${S.monthly}, 36 sessions). Interview or admission round within weeks → ${G.name} (${G.display}, 13 classes in 4 weeks).`,
  },
  {
    q: "Is the consultation a class or a demo?",
    a: "No. It is a conversation about your level and the right course. To sit in one real live class before you join, book the ₹199 Demo Class: it is adjusted in your fee if you join within 48 hours.",
  },
  {
    q: "Will you call me after I send my WhatsApp number?",
    a: "Not unless you ask. WhatsApp keeps your level, course, fee and batch in one written conversation. We reply 10am–midnight IST.",
  },
];

export const CONSULTATION_HOWTO = {
  name: "How to book a live course consultation",
  description:
    "Take the 1-minute spoken English self-check, then join a live course consultation with an English teacher. Hear your level and get your course, batch and fee in writing.",
  totalTime: "PT30M",
  steps: CONSULTATION_STEPS.map((s) => `${s.title}. ${s.body}`),
} as const;
