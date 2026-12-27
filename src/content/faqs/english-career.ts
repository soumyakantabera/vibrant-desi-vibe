import { ALL_SESSIONS_FAQ } from "@/lib/session-faq";
import type { Faq } from "@/lib/site-facts";

/** Questions on /english-career, shown on the page and in its FAQPage data (src/lib/seo.ts). */
export const ENGLISH_CAREER_FAQS: Faq[] = [
  {
    q: "Which English course should I choose?",
    a: "Basic Spoken English (₹1,199/month, 36 sessions, 3 × 70 min a week) if you are starting out and want it explained in Hindi or Bengali. Communication Fundamentals (₹1,399/month, 36 sessions, 3 × 70 min a week) if you learnt English at school and lost it: it starts with a full brush-up. Interactive Speaking (₹1,599/month, 36 sessions, 3 × 70 min a week) if you know the words and freeze, or for meetings and client calls. Intermediate English Communication (₹1,999/month, 48 sessions, 3 × 70 min a week) if simple sentences work but grammar and flow do not. GDPI & Interview Preparation (₹4,999, 13 classes in 4 weeks) for a group discussion or interview coming up.",
  },
  ALL_SESSIONS_FAQ,
  {
    q: "What does each course cost?",
    a: "Basic Spoken English ₹1,199 per month, Communication Fundamentals ₹1,399 per month, Intermediate English Communication ₹1,999 per month, Interactive Speaking ₹1,599 per month and GDPI & Interview Preparation ₹4,999 for 4 weeks. All fees are inclusive of taxes. We do not offer career counselling and we do not sell IELTS as a course.",
  },
  {
    q: "Who can join?",
    a: "Learners 16+ in India: college students, graduates and working professionals. Batches are about 6 learners.",
  },
  {
    q: "Can I take two courses at the same time?",
    a: "We place you in one room first. Two rooms only when the foundation is already there and the IST slots fit. Message us on WhatsApp so we can check the available schedules.",
  },
];
