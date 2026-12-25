import type { Faq } from "@/lib/site-facts";

/** Questions on /refunds, shown on the page and in its FAQPage data (src/lib/seo.ts). */
export const REFUNDS_FAQS: Faq[] = [
  {
    q: "Can I get a refund after I pay for a month?",
    a: "Yes, if you tell us before the first live class of that month has been held. After that class, we do not refund the month for a change of mind, missed later classes, or a result we did not promise. Duplicate payments, charges in error, and classes we cannot deliver are still reviewed. Message WhatsApp with the payment date and reason.",
  },
  {
    q: "How do I cancel a later month?",
    a: "Message +91 96744 79949 on WhatsApp before that month is billed. This website does not run an automatic card subscription.",
  },
  {
    q: "Is the consultation refundable?",
    a: "The consultation is free, so there is nothing to refund. Get it before you enrol. It is counselling (courses, curriculum and your requirements), not a full class and not a demo class.",
  },
  {
    q: "The consultation was not a class. Can I get my money back?",
    a: "No class is included in the consultation. That is stated before you pay. Speaking minutes are the paid batch of approximately six learners. Book the course consultation first so the format is clear in writing on WhatsApp.",
  },
];
