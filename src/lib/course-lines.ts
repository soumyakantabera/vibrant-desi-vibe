import type { HeroPoint } from "@/components/HeroFacts";
import type { CourseSlug } from "@/lib/fees";

/** The three benefits in each course page head: who it is for, how it works, what is included. */
export const COURSE_LINES: Record<CourseSlug, readonly HeroPoint[]> = {
  "spoken-english": [
    { icon: "user", lead: "No sentences yet?", rest: "This course starts from the first one" },
    {
      icon: "translate",
      lead: "In Hindi or Bengali",
      rest: "The teacher explains in your language",
    },
    { icon: "review", lead: "Weekly review", rest: "by your teacher, with the Bolo app" },
  ],
  "communication-fundamentals": [
    { icon: "mic", lead: "Cannot speak yet?", rest: "You understand English, but go silent" },
    { icon: "book", lead: "Basics first", rest: "A complete brush-up, then speaking" },
    { icon: "review", lead: "Weekly review", rest: "by your teacher, with the Bolo app" },
  ],
  "intermediate-english": [
    {
      icon: "target",
      lead: "Same mistakes again?",
      rest: "You speak at work, but the slips return",
    },
    { icon: "pen", lead: "Grammar, then use", rest: "30 minutes to learn it, an hour to use it" },
    { icon: "review", lead: "Weekly review", rest: "by your teacher, with the Bolo app" },
  ],
  "interactive-speaking": [
    { icon: "messages", lead: "Freeze in meetings?", rest: "Or in client calls and interviews" },
    { icon: "mic", lead: "No grammar lesson", rest: "You speak in every 90-minute class" },
    { icon: "review", lead: "Weekly review", rest: "by your teacher, with the Bolo app" },
  ],
  "gdpi-preparation": [
    { icon: "calendar", lead: "Interview date set?", rest: "Or an MBA admission round" },
    { icon: "teacher", lead: "Private first", rest: "One-to-one classes, then group discussions" },
    { icon: "trophy", lead: "Full mock round", rest: "In week 4, before the real one" },
  ],
};
