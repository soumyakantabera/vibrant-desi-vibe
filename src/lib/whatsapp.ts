import { FACTS_LINE } from "@/lib/positioning";

export const WHATSAPP_PHONE = "919674479949";
export const WHATSAPP_DISPLAY = "+91 96744 79949";
export const CALL_LINK = `tel:+${WHATSAPP_PHONE}`;

/**
 * sessionStorage key holding the AI assistant or search engine this tab
 * arrived from. Written by <AiArrival>, read by <WaSourceTag>.
 */
export const ARRIVAL_KEY = "lws-ai-source";

/**
 * Primary conversion labels (December 2026 reset).
 *
 * One button sells: "Book a consultation", the live course consultation with
 * an English teacher. "Free" appears only in the small subtitle
 * under it (CONSULT_SUBTITLE), never in the button, a headline or a title.
 * WhatsApp stays everywhere as the quieter second option.
 *
 * Constant names stay DEMO_* so existing imports do not churn.
 */
export const DEMO_CTA = "Book a consultation";
/** Small text under every Book a consultation button. The only place "Free" appears. */
export const CONSULT_SUBTITLE = "Free · live with an English teacher";
/** Second line inside the phone sticky-bar button. */
export const CONSULT_SUBTITLE_SHORT = "Free · with a teacher";
/** Same SVG on every Book a consultation button — never a letter or ligature. */
export const CONSULT_ICON = "compass" as const;
export const CHAT_CTA = "Ask on WhatsApp";
/**
 * First messages ask the filter questions with blanks the learner fills in
 * (December 2026). Answers are the learner's own words, never a prefilled
 * claim: since 29 Nov 2026 no message says "I'm serious" or "I can do two
 * classes a week" for them. The page tag says where the chat came from.
 */
export const DEMO_MSG =
  "Hi, I'd like to join a course consultation. My goal: ___. My deadline: ___. I can attend 3 fixed live classes a week: yes / no.";
/** The chat button: a plain question. The page tag says where it came from. */
export const CHAT_MSG = "Hi, I'd like to know about your spoken English courses.";

/**
 * The facts line beside every WhatsApp button and under every fee: the fee,
 * the format and who it is for, before anyone taps.
 */
export const VOICE_NOTE_LINE =
  "Or send a 2-minute voice note: a teacher reviews it in writing within 24 hours.";
export const TEACHER_PROMISE = `${FACTS_LINE} ${VOICE_NOTE_LINE}`;
/**
 * The lowest-effort first message on the site (30-leads plan, December 2026):
 * the voice-note line is a link everywhere it appears. The page tag is added
 * when the link is tapped (<WaSourceTag>).
 */
export const VOICE_NOTE_MSG =
  "Hi, I'd like a teacher to review my spoken English. I'll send a 2-minute voice note.";
export function voiceHref(pageLabel?: string): string {
  return waLink(withPageTag(VOICE_NOTE_MSG, pageLabel));
}
/**
 * A share to a friend, not to us: wa.me with no number opens the learner's own
 * contact list. Referrals are the cheapest organic lead (30-leads plan).
 */
export const SHARE_LEVEL_TEXT =
  "Check your spoken English level in 1 minute, no sign-up: https://www.learnwithsmile.app/english-speaking-level-test";
export const SHARE_LEVEL_HREF = `https://wa.me/?text=${encodeURIComponent(SHARE_LEVEL_TEXT)}`;

/** Claims a learner should make in their own words, never in a prefill. */
const CLAIMS = [
  /\s*I'm serious about (?:my [^.]*?|this)(?: and can do (?:two|three) live classes a week)?\./gi,
  /\s*I can do (?:two|three) live classes a week\./gi,
  /\s*I've read what the course takes and I'm in\./gi,
];

function sentence(message: string): string {
  const t = message.trim().replace(/\s+/g, " ");
  return /[.?!)]$/.test(t) ? t : `${t}.`;
}

/** Removes commitment claims from any message, wherever it was written. */
export function neutral(message: string): string {
  let t = sentence(message);
  for (const re of CLAIMS) t = t.replace(re, "");
  t = t.replace(/^Hi,\s*$/, "").trim();
  return t || CHAT_MSG;
}

/** Page-specific consultation request, e.g. waConsult("Interactive Speaking"). */
export function waConsult(forWhat?: string): string {
  if (!forWhat?.trim()) return DEMO_MSG;
  return `Hi, I'd like to join a course consultation for ${forWhat.trim()}. My goal: ___. My deadline: ___. I can attend 3 fixed live classes a week: yes / no.`;
}

/**
 * Turns any page message into a consultation request. A message that already
 * asks for a consultation keeps its own words (it usually names the course or
 * city); anything else becomes DEMO_MSG.
 */
export function consultRequest(message: string): string {
  const t = neutral(message);
  if (/consultation/i.test(t)) return t;
  return DEMO_MSG;
}

/** Chat-button messages keep the page's own words (course, city), neutrally. */
export function chatRequest(message: string): string {
  return neutral(message);
}

/**
 * Every first message carries the page it was sent from, so every chat shows
 * its source on the first line — no tracking code, no lead ID. Pages without
 * a label in the router are tagged on click by <WaSourceTag>.
 */
export function withPageTag(message: string, pageLabel?: string): string {
  const t = sentence(message);
  if (!pageLabel || /\(From the /.test(t)) return t;
  return `${t} (From the ${pageLabel} page.)`;
}

/** A WhatsApp deep link. Commitment claims are removed; the rest is sent as written. */
export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(neutral(message))}`;
}

/** The quieter second option beside every consultation button. */
export function chatHref(message?: string, pageLabel?: string): string {
  return waLink(withPageTag(message ? chatRequest(message) : CHAT_MSG, pageLabel));
}

/** Identical to waLink; kept for existing imports. */
export function waDirect(message: string) {
  return waLink(message);
}
