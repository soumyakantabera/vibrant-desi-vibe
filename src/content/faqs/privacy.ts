import type { Faq } from "@/lib/site-facts";

/** Questions on /privacy, shown on the page and in its FAQPage data (src/lib/seo.ts). */
export const PRIVACY_FAQS: Faq[] = [
  {
    q: "Does Learn With Smile sell my personal information?",
    a: "No. We use your details to reply, run a course consultation, enrol you, run live classes and process fees through Razorpay. We do not sell personal information or send it to advertising networks.",
  },
  {
    q: "What do you keep from the course consultation?",
    a: "The WhatsApp thread plus notes needed to place you: the bottleneck we named, the questions you asked, and the one course we recommended, or that we told you to stay free. The consultation is counselling, not a class. WhatsApp (Meta) also processes that conversation under its own policy.",
  },
  {
    q: "How long do you keep my WhatsApp chat?",
    a: "If you do not enrol: 90 days after the last message, then we delete the chat from our devices. We may keep a one-line “consulted, did not enrol” note for up to 12 months so we do not message you again. If you enrol: the thread for the course plus 12 months after the last paid month. We cannot erase Meta’s copy or the copy on your phone. Paid invoices are kept 8 years for Indian tax rules.",
  },
  {
    q: "Who processes my card or UPI payment?",
    a: "Razorpay. We receive payment status, not your full card number. WhatsApp messages are also processed by Meta under WhatsApp’s own policy.",
  },
  {
    q: "How do I ask you to delete my data?",
    a: "Message +91 96744 79949 on WhatsApp or email info@learnwithsmile.app. You may ask us to access, correct, delete, restrict or export what we hold, or to object to a use that is only in our interest. We reply 10am–midnight IST every day and aim to answer within 30 days. Invoices from a paid course are kept for the Indian tax period. We cannot delete WhatsApp’s copy or yours. You may also complain to a data-protection authority where you live.",
  },
  {
    q: "Who is the Grievance Officer?",
    a: "Soumyakanta Bera, Grievance Officer, Learn With Smile. Address: 108 Shri Krishna Nagar, Kolkata 700056, West Bengal, India. Email info@learnwithsmile.app. Phone and WhatsApp +91 96744 79949. We acknowledge a complaint within 48 hours and aim to resolve it within 30 days.",
  },
];
