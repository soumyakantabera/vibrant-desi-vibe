import type { Faq } from "@/lib/site-facts";

/** When the level check page last changed (its dateModified and the date it shows). */
export const LEVEL_TEST_UPDATED = "2026-12-17";

/** Questions on /english-speaking-level-test, shown on the page and in its FAQPage data (src/lib/seo.ts). */
export const LEVEL_TEST_FAQS: Faq[] = [
  {
    q: "How can I check my English speaking level online?",
    a: "Answer four can-do questions honestly (introducing yourself, the past tense, a one-minute talk, and a meeting or interview), scoring 2, 1 or 0 for each, out of 8. 0–2 is around A1, 3–4 around A2, 5–6 around B1 and 7–8 around B1+ to B2. Learn With Smile's 1-minute level check at /english-speaking-level-test does the scoring, asks your goal, deadline and whether you can attend fixed classes, and suggests one course. A teacher then hears you in a live course consultation or reviews a 2-minute voice note.",
  },
  {
    q: "Is the level check free?",
    a: "Yes. The self-check, the live course consultation and the voice-note review have no charge. You pay only if you join a course, one month at a time.",
  },
  {
    q: "Is this English speaking test a certificate?",
    a: "No. Your band is a rough level that points you to the right course. If a university, visa or employer asks for a certified score, sit an exam such as IELTS with the official test board. Most Indian job interviews judge how you speak in the room, not a certificate.",
  },
  {
    q: "What English speaking level do I need for a job in India?",
    a: "For most office and customer-facing roles, around B1 to B2: you can explain your work, answer follow-up questions and speak in a meeting without freezing. On this check that is roughly 5–8 out of 8. Below that, start with Basic Spoken English or Communication Fundamentals; at 7–8 with an interview within 3 months, GDPI & Interview Preparation.",
  },
  {
    q: "What do A1, A2, B1 and B2 mean?",
    a: "They are levels on the CEFR, the European scale used worldwide. A1: basic phrases. A2: simple everyday sentences. B1: can talk about familiar topics and give reasons. B2: can speak fluently enough with strangers, at work and in interviews. C1 and C2 are advanced and near-native.",
  },
  {
    q: "What should I do after the level check?",
    a: "Tap Book a consultation: WhatsApp opens with your score, goal, deadline and fixed-class answer written in, and we reply with the next session's time. Or tap Send a voice note and record 2 minutes about your studies or work; a teacher replies within 24 hours. Fees start at ₹1,199/month inclusive of taxes, billed one month at a time.",
  },
];
