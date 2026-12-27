import { FAIR_BILLING } from "@/lib/fair-fees";
import { LINEUP, type CourseSlug } from "@/lib/fees";
import { LEVELS, levelForCourse } from "@/lib/bolo-levels";
import { examFaq } from "@/lib/monthly-exam";
import { sessionFaq } from "@/lib/session-faq";
import type { Faq } from "@/lib/site-facts";

/** Written for each course page, after the course's own questions (src/lib/course-faqs.ts). */
const WRITTEN: Record<string, Faq[]> = {
  "spoken-english": [
    {
      q: "What does Basic Spoken English cost?",
      a: `₹1,199 a month, inclusive of taxes, for learners in India. That covers 3 live classes a week of 70 minutes in a batch of about 6, the same teacher, practice materials and a weekly teacher review. The whole 3-month course, 36 live sessions, comes to ₹3,597. ${FAIR_BILLING}`,
    },
  ],
  "communication-fundamentals": [
    {
      q: "What does Communication Fundamentals cost?",
      a: `₹1,399 a month, inclusive of taxes, for learners in India. That covers 3 live classes a week of 70 minutes, in a batch of about 6, the same teacher, practice materials and a weekly teacher review. The whole 3-month course, 36 live sessions, comes to ₹4,197. ${FAIR_BILLING}`,
    },
  ],
  "intermediate-english": [
    {
      q: "What does Intermediate English Communication cost?",
      a: `₹1,999 a month, inclusive of taxes, for learners in India. That covers 3 live classes a week of 70 minutes in a batch of about 6, the same teacher, practice materials and a weekly teacher review. The whole 4-month course, 48 live sessions, comes to ₹7,996. ${FAIR_BILLING}`,
    },
  ],
  "interactive-speaking": [
    {
      q: "How do I stop freezing when I speak English under pressure?",
      a: "By speaking often, under mild pressure, where being wrong costs nothing: freezing is a speed and nerve problem, not a grammar problem. Interactive Speaking is built around that: timed turns, group discussions, mock meetings and interview rounds, three times a week in a batch of about 6, with the teacher tracking your pauses week by week.",
    },
    {
      q: "Is this course useful if my grammar is already good?",
      a: "Yes, that is who it is for. Many learners read and write English well but freeze in conversation because they translate before speaking. Interactive Speaking has no grammar lesson: the full 70 minutes is speaking.",
    },
    {
      q: "Should I take Interactive Speaking or Intermediate English Communication?",
      a: "Choose by what goes wrong. If the sentence is ready in your head but does not come out when people are listening, take Interactive Speaking (₹1,599/month, 36 sessions in 3 months). If you speak easily but the same grammar mistakes keep coming out, take Intermediate English Communication (₹1,999/month, 48 sessions in 4 months). A teacher hears you before you pay and tells you which one fits.",
    },
    {
      q: "What does Interactive Speaking cost?",
      a: `₹1,599 a month, inclusive of taxes, for learners in India. That covers 3 live classes a week of 70 minutes in a batch of about 6, the same teacher, practice materials and a weekly teacher review. The whole 3-month course, 36 live sessions, comes to ₹4,797. ${FAIR_BILLING}`,
    },
  ],
};

/** The same, plus the exam question and "what practice comes with it?", built from the course facts. */
export const COURSE_EXTRA_FAQS: Record<string, Faq[]> = Object.fromEntries(
  Object.entries(WRITTEN).map(([slug, faqs]) => {
    const name = LINEUP[slug as CourseSlug].name;
    const L = LEVELS[levelForCourse(slug)];
    const path = L.nodes.map((n) => n.label.toLowerCase()).join(", ");
    const videos = L.videos.map((v) => v.title).join("; ");
    return [
      slug,
      [
        sessionFaq(slug as CourseSlug),
        ...faqs,
        examFaq(name),
        {
          q: `What practice comes with ${name}?`,
          a: `Bolo, the Learn With Smile practice app, at ${L.badge} level: ${path}, whenever you want; short video lessons such as ${videos}; and a weekly teacher review of the reading and speaking you send (this level focuses on ${L.review.tipLabel.toLowerCase()}). It is included in the course fee.`,
        },
      ],
    ];
  }),
);
