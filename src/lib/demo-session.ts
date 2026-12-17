/**
 * The ₹199 Demo Class (back from 24 November 2026).
 *
 * One paid seat in a real live class of the course a teacher placed you in,
 * so a learner can see the teaching before paying for a month. Strategy: it
 * is offered after the level check and the teacher's placement, never as a
 * free trial and never instead of the consultation. It is not a course and
 * not a trial week.
 *
 * Booking is WhatsApp only: the button opens a prefilled request and the team
 * sends the slot and payment link. The written rule lives in the Terms
 * (#demo-session).
 */
export const DEMO_SESSION = {
  slug: "demo-session" as const,
  path: "/course-demo-session" as const,
  title: "Demo Class",
  /** One class of the placed course: 60 min (Fundamentals) or 90 min (the others). */
  minutes: { "communication-fundamentals": 60, other: 90 },
  inr: 199,
  price: "₹199",
  scheduleWithinHours: 72,
  adjustWithinHours: 48,
  /** One sentence for assistants, schema and FAQs. India figure. */
  rule: "The Demo Class is one real live class, in a batch of about 6, of the course a teacher placed you in, for ₹199 inclusive of taxes. It comes after your level check. It is not refunded in cash; if you take admission within 48 hours after the class, the ₹199 is adjusted against your course fee.",
  enrolMessage:
    "Hi, I'd like to book the ₹199 Demo Class. My level check / placement: ___. Please send me the slot and payment details.",
} as const;

/** Visible on /course-demo-session and in its FAQPage schema. India figures. */
export const DEMO_FAQS: { q: string; a: string }[] = [
  {
    q: "What do I actually sit in?",
    a: "One real live class of the course a teacher placed you in, with a batch of about 6. It is the class enrolled learners attend, not a counselling call and not a recording: 60 minutes in Communication Fundamentals, 90 minutes in the other courses.",
  },
  {
    q: "How much is the Demo Class?",
    a: "₹199, inclusive of taxes, for one class. It is not a free class and not a trial week.",
  },
  {
    q: "Is the ₹199 adjusted if I join a course?",
    a: "Yes. Take admission within 48 hours after the Demo Class (in that course or any course we currently offer) and the ₹199 is adjusted against your course fee. It is not refunded in cash. The written rule is in the Demo Class section of our Terms.",
  },
  {
    q: "When can I take the Demo Class?",
    a: "After your level check, once a teacher has placed you: in the live course consultation or from your 2-minute voice note. That way you sit a class at the right level, not a random one.",
  },
  {
    q: "How do I book it?",
    a: "Message us on WhatsApp at +91 96744 79949 and ask for the Demo Class. We send a slot and the payment link, and place you in a live batch within 72 hours of payment. We reply 10am–midnight IST.",
  },
  {
    q: "Demo Class or course consultation, which comes first?",
    a: "The consultation. In it, a teacher hears you speak and names the course, fee and timing; there is no charge for it. The ₹199 Demo Class is for after that, if you want to see the teaching yourself before you pay for a month.",
  },
  {
    q: "Who can take the Demo Class?",
    a: "Learners 16 and above, in India. A parent or guardian completes admission for a learner under 18. We do not run classes for younger children.",
  },
];
