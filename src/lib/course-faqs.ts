import type { CourseData } from "@/components/CoursePage";
import { COURSE_EXTRA_FAQS } from "@/content/faqs/courses";
import { BASIC_LANGUAGE_SEO } from "@/content/pages/basic-language-pages";
import { withJoinFaq } from "@/lib/join-faq";

/**
 * FAQs shown on the page and fed to FAQPage schema: the course author's own
 * questions plus the AI-assistant-phrased ones from src/content/faqs/courses.ts. Both the
 * visible accordion and the JSON-LD must render the same list, or Google flags
 * the structured data as not matching the page.
 */
export function courseFaqs(d: CourseData) {
  // The Hindi and Bengali batches of Basic Spoken English have their own questions.
  const own = BASIC_LANGUAGE_SEO[`/course-${d.slug}`]?.faqs;
  if (own) return own;
  // 5–8 questions per course (wording plan): the course's own, then the cost
  // and practice answers. The site-wide fee list lives on /fees.
  const faqs = [...(d.faqs ?? []), ...(COURSE_EXTRA_FAQS[d.slug] ?? [])];
  return withJoinFaq(faqs, { kind: "course", title: d.title }) ?? faqs;
}
