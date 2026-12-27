import { LINEUP } from "@/lib/fees";
import { FAIR_BILLING } from "@/lib/fair-fees";
import type { Faq } from "@/lib/site-facts";

/** Questions on /course-business-english, shown on the page and in its FAQPage data (src/lib/seo.ts). */
export const BUSINESS_ENGLISH_FAQS: Faq[] = [
  {
    q: "Is this a business communication course?",
    a: `Yes, for spoken and written English at work: meetings, client calls, updates, presentations and emails. It does not teach management, sales or office software, and there is no certificate. Choose ${LINEUP["interactive-speaking"].name} (${LINEUP["interactive-speaking"].monthly}) if you freeze when speaking, or ${LINEUP["intermediate-english"].name} (${LINEUP["intermediate-english"].monthly}) if grammar and emails are the problem.`,
  },
  {
    q: "Do you have a Business English course?",
    a: `Yes, taught in two live courses. ${LINEUP["interactive-speaking"].name} (${LINEUP["interactive-speaking"].monthly}, inclusive of taxes, ${LINEUP["interactive-speaking"].format}) covers meetings, client calls, stand-ups and presentations. For emails, tone and grammar, take ${LINEUP["intermediate-english"].name} (${LINEUP["intermediate-english"].monthly}).`,
  },
  {
    q: "What is the Business English course fee?",
    a: `${LINEUP["interactive-speaking"].monthly} for ${LINEUP["interactive-speaking"].name}, or ${LINEUP["intermediate-english"].monthly} for ${LINEUP["intermediate-english"].name}, inclusive of taxes. ${FAIR_BILLING}`,
  },
  {
    q: "Are the classes daily?",
    a: "No. Both courses have 3 live classes a week, 70 minutes each, on a schedule sent on WhatsApp: 36 sessions in Interactive Speaking and 48 in Intermediate. Between classes, practice materials and the Bolo app are there whenever you want, with a weekly teacher review.",
  },
  {
    q: "Is Business English good for working adults with a full-time job?",
    a: "Yes, if you can attend 3 scheduled classes a week. Batches run in the afternoon, evening and night IST. If your shifts rotate, a self-paced course or a 1:1 tutor fits better.",
  },
  {
    q: "How long does it take?",
    a: `${LINEUP["interactive-speaking"].timeline} ${LINEUP["intermediate-english"].timeline}`,
  },
];
