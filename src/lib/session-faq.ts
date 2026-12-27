import { LINEUP, SELL_ORDER, liveHours, type CourseSlug } from "@/lib/fees";
import type { Faq } from "@/lib/site-facts";

/** "How many live sessions?" for one monthly course, from the course facts. */
export function sessionFaq(slug: CourseSlug, name = LINEUP[slug].name): Faq {
  const c = LINEUP[slug];
  return {
    q: `How many live sessions are in ${name}?`,
    a: `${c.sessions} live sessions in ${c.stayShort}: ${c.perWeek} classes a week of ${c.classMinutes} minutes each, which is ${liveHours(c)} live hours. The fee is ${c.display} a month, inclusive of taxes. If you need more time, you extend it month by month.`,
  };
}

/** The same question for all five courses, in one answer. */
export const ALL_SESSIONS_FAQ: Faq = {
  q: "How many live sessions does each course have?",
  a: `${SELL_ORDER.map((slug) => {
    const c = LINEUP[slug];
    const length = c.classMinutes ? `${c.classMinutes} minutes each` : "60 or 90 minutes each";
    return `${c.name} has ${c.sessions} live sessions in ${c.stayShort}, ${length}`;
  }).join(". ")}. The monthly courses have 3 live classes a week.`,
};
