export const WHATSAPP_PHONE = "919674479949";
export const WHATSAPP_DISPLAY = "+91 96744 79949";
export const CALL_LINK = `tel:+${WHATSAPP_PHONE}`;

/**
 * sessionStorage key holding the AI assistant or search engine this tab
 * arrived from. Written by <AiArrival>, read by <WaSourceTag>.
 */
export const ARRIVAL_KEY = "lws-ai-source";

/**
 * Primary conversion labels.
 *
 * Two different actions, two different first messages:
 *  - "Chat on WhatsApp" asks a question, sent as written.
 *  - "Get Free Consultation" asks for the booking link to a free group
 *    consultation slot (advice, not a class).
 *
 * Until October 2026 every message was rewritten into a consultation request,
 * so both buttons opened the same chat and some prefills came out garbled.
 *
 * Constant names stay DEMO_* so existing imports do not churn.
 */
export const DEMO_CTA = "Get Free Consultation";
/** Same SVG on every Get Free Consultation button — never a letter or ligature. */
export const CONSULT_ICON = "compass" as const;
export const CHAT_CTA = "Chat on WhatsApp";
/**
 * First messages are neutral (29 Nov 2026). From 26 Nov they said "I'm serious"
 * and "I can do two live classes a week" for the learner, so every one-tap
 * chat looked committed and admissions could no longer tell a buyer from a
 * browser. The commitment now sits in the line under the buttons
 * (TEACHER_PROMISE), before the tap; what the learner adds in their own
 * words is the signal.
 */
/** The consultation request: a free group slot, booked through a link we send. */
export const DEMO_MSG =
  "Hi, I'd like a free consultation for spoken English. Please send the booking link.";
/** The chat button: a plain question. The page tag says where it came from. */
export const CHAT_MSG = "Hi, I'd like to know about your spoken English classes.";

/**
 * The line under the WhatsApp buttons: the fee and the commitment, then who
 * replies. Render it through <FeeText> so outside-India visitors see their own
 * list. Saying the commitment before the tap filters the chats that follow.
 */
export const TEACHER_PROMISE =
  "Live classes twice a week, from ₹999/month. A teacher replies on WhatsApp within 24 hours. No sales calls.";

/** Claims a learner should make in their own words, never in a prefill. */
const CLAIMS = [
  /\s*I'm serious about (?:my [^.]*?|this)(?: and can do two live classes a week)?\./gi,
  /\s*I can do two live classes a week\./gi,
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

/** Page-specific consultation request, e.g. waConsult("Business English"). */
export function waConsult(forWhat?: string): string {
  if (!forWhat?.trim()) return DEMO_MSG;
  return `Hi, I'd like a free consultation for ${forWhat.trim()}. Please send the booking link.`;
}

/**
 * Turns any page message into a consultation request. A message that already
 * talks about a consultation keeps its own words (it usually names the course
 * or city) and gains the booking-link ask; anything else becomes DEMO_MSG.
 */
export function consultRequest(message: string): string {
  const t = neutral(message);
  if (/booking link/i.test(t)) return t;
  if (/consultation/i.test(t)) return `${t} Please send the booking link.`;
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

/** Identical to waLink; kept for existing imports. */
export function waDirect(message: string) {
  return waLink(message);
}
