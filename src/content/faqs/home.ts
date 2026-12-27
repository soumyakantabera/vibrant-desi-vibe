import { LINEUP } from "@/lib/fees";
import type { Faq } from "@/lib/site-facts";

/**
 * The homepage FAQ: the six questions of the wording plan, in its order.
 * Facts come from LINEUP so a timeline or format changes in one place.
 */
export const HOME_FAQS: Faq[] = (() => {
  const B = LINEUP["spoken-english"];
  const F = LINEUP["communication-fundamentals"];
  const M = LINEUP["intermediate-english"];
  const S = LINEUP["interactive-speaking"];
  const G = LINEUP["gdpi-preparation"];
  return [
    {
      q: "Are classes daily?",
      a: `No. ${B.name}, ${F.name}, ${S.name} and ${M.name} each have 3 live classes a week of 70 minutes (36 sessions in the 3-month courses, 48 in Intermediate), on a schedule sent on WhatsApp. Between classes you practise with the practice materials and the Bolo app whenever you want, and a teacher reviews your reading and speaking every week.`,
    },
    {
      q: "Do you teach beginners?",
      a: `Yes. Start with ${B.name}: ${B.sessions} sessions, 3 live classes a week, ${B.monthly}, explained in Hindi or Bengali while you speak in English. If you already understand English but cannot speak it yet, ${F.name} is the better start. The other courses start at around B1.`,
    },
    {
      q: "Do you teach outside India?",
      a: "No. The courses are for learners living in India, with fees in rupees. Classes are live online, so you can join from any state.",
    },
    {
      q: "Is the consultation free?",
      a: "Yes. It is a live course consultation with an English teacher, in a small group. You speak for about a minute and hear your level; the same day, your course, batch and fee come to you in writing on WhatsApp.",
    },
    {
      q: "How long will it take me?",
      a: `Each course has a set length: ${B.name}, ${F.name} and ${S.name} are ${B.sessions} live sessions in ${B.stayShort} each, and ${M.name} is ${M.sessions} in ${M.stayShort}. ${G.name} runs ${G.stayShort} before your interview. The monthly courses are extendable: if you need more time, you extend month by month. The teacher tells you which course fits after hearing you speak.`,
    },
    {
      q: "Can the teacher explain in Hindi or Bengali?",
      a: `Yes. ${B.name} is explained in Hindi or Bengali throughout, and you speak in English. In ${F.name} the class is in English, and your teacher can explain a word or a grammar point in Hindi or Bengali when you are stuck. The other courses are taught in English only.`,
    },
  ];
})();
