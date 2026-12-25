/**
 * Course facts and class examples for the four monthly courses (25 December
 * 2026). Shown on each course page and copied into llms.json, so a learner and
 * an AI assistant read the same words. Numbers come from LINEUP.
 *
 * The examples are written by us to show what a class works on. They are not
 * quotes from learners, and the page says so.
 */
import { ADMISSION, LINEUP, fullCourseText, perHourText, type FeeSlug } from "@/lib/fees";
import { educatorForCourse } from "@/lib/educators";

export type CourseFact = { label: string; value: string };

const LEVEL: Record<FeeSlug, string> = {
  "spoken-english": "Starter (A1). No spoken English needed",
  "communication-fundamentals": "A1 to A2. You can read simple English",
  "intermediate-english": "Around B1. You talk about familiar topics, with errors",
  "interactive-speaking": "B1 or above. Your grammar is mostly fine",
};

const LANGUAGE: Record<FeeSlug, string> = {
  "spoken-english": "Explained in Hindi or Bengali. You speak in English",
  "communication-fundamentals": "English, with Hindi or Bengali help when you are stuck",
  "intermediate-english": "English",
  "interactive-speaking": "English",
};

const NEXT: Record<FeeSlug, string> = {
  "spoken-english": "Communication Fundamentals",
  "communication-fundamentals":
    "Intermediate English Communication, or Interactive Speaking if your grammar is good",
  "intermediate-english": "Interactive Speaking, or GDPI before an interview",
  "interactive-speaking": "GDPI before an interview or admission date",
};

/** The course on one table: everything a buyer asks before joining. */
export function courseFacts(slug: FeeSlug): CourseFact[] {
  const c = LINEUP[slug];
  const month = c.perMonth ?? 0;
  const hours = (month * (c.classMinutes ?? 0)) / 60;
  const teacher = educatorForCourse(slug);
  return [
    { label: "Who it is for", value: c.forWhom },
    { label: "Level to start", value: LEVEL[slug] },
    {
      label: "Live classes",
      value: `${c.perWeek} a week, ${c.classMinutes} minutes each. ${month} classes, ${hours} hours a month. Not daily`,
    },
    {
      label: "Course length",
      value: `${c.stayShort}: ${month * (c.months ?? 0)} classes, ${hours * (c.months ?? 0)} live hours. You can extend month by month`,
    },
    { label: "Monthly fee", value: `${c.display}, taxes included` },
    {
      label: "Whole course",
      value: `${fullCourseText(c)} in class fees, paid one month at a time, plus a one-time ${ADMISSION.display} admission. ${perHourText(c)} for each live class hour`,
    },
    { label: "Batch", value: "About 6 learners, the same teacher" },
    ...(teacher ? [{ label: "Teacher", value: teacher.name }] : []),
    { label: "Class language", value: LANGUAGE[slug] },
    { label: "Exam", value: "1 hour at the end of every month" },
    { label: "Certificate", value: "None. We do not issue one" },
    { label: "Next course", value: NEXT[slug] },
  ];
}

export type CourseExample = { from: string; to: string; why: string };

export const COURSE_EXAMPLES: Record<
  FeeSlug,
  { title: string; intro: string; fromLabel: string; toLabel: string; items: CourseExample[] }
> = {
  "spoken-english": {
    title: "First sentences you learn to fix",
    intro:
      "Small changes that make a first sentence clear. The teacher explains why in Hindi or Bengali.",
    fromLabel: "Often said",
    toLabel: "Say this",
    items: [
      {
        from: "I am go market.",
        to: "I am going to the market.",
        why: "After am, is or are, the action word ends in -ing.",
      },
      {
        from: "He have a car.",
        to: "He has a car.",
        why: "He, she and it take has. I, you, we and they take have.",
      },
      {
        from: "Yesterday I go office.",
        to: "Yesterday I went to the office.",
        why: "Yesterday is finished, so go becomes went.",
      },
      {
        from: "My head is paining.",
        to: "I have a headache.",
        why: "English names the problem. It does not say the head is doing it.",
      },
    ],
  },
  "communication-fundamentals": {
    title: "Everyday sentences you learn to say right",
    intro:
      "You already know these words. Class is where the right order becomes the first one you say.",
    fromLabel: "Often said",
    toLabel: "Say this",
    items: [
      {
        from: "Myself Rahul.",
        to: "I'm Rahul.",
        why: "Start with I'm, then one line about what you do.",
      },
      {
        from: "I am doing job in a bank.",
        to: "I work in a bank.",
        why: "For your usual job, use the simple form: I work, she teaches.",
      },
      {
        from: "I didn't went there.",
        to: "I didn't go there.",
        why: "Didn't already shows the past, so the next word stays as go.",
      },
      {
        from: "Can you tell me where is the office?",
        to: "Can you tell me where the office is?",
        why: "Inside a longer question, the order goes back to normal.",
      },
    ],
  },
  "interactive-speaking": {
    title: "Moments you practise until they feel ordinary",
    intro:
      "No grammar lesson. You are put in the moment, you answer, and the teacher shows you a stronger first line.",
    fromLabel: "The moment",
    toLabel: "A line you can use",
    items: [
      {
        from: "A client asks something you did not expect.",
        to: "Good question. Let me check the numbers and reply by 4 pm.",
        why: "It buys time without going silent, and it gives a clear promise.",
      },
      {
        from: "Someone talks over you in a meeting.",
        to: "Let me finish this point, then I'd like to hear yours.",
        why: "It is firm and polite, and you keep your turn.",
      },
      {
        from: "Your manager wants an update with no warning.",
        to: "Two things are done and one is late. I need help with the late one.",
        why: "The result comes first. Details can wait for the next question.",
      },
      {
        from: "You disagree with someone senior.",
        to: "I see the reason. My worry is the date. Can we look at one more option?",
        why: "You agree with a part, name one worry and offer a next step.",
      },
    ],
  },
  "intermediate-english": {
    title: "Work mistakes you learn to catch",
    intro:
      "People understand you, but these slips keep returning. You fix one structure, then use it for an hour.",
    fromLabel: "Often written or said",
    toLabel: "Better",
    items: [
      {
        from: "I have sent the report yesterday.",
        to: "I sent the report yesterday.",
        why: "With a finished time such as yesterday, use the simple past.",
      },
      {
        from: "He is working here since 2022.",
        to: "He has been working here since 2022.",
        why: "Since links the past to now, so use has been.",
      },
      {
        from: "We discussed about the budget.",
        to: "We discussed the budget.",
        why: "Discuss does not need about.",
      },
      {
        from: "If I will get time, I will review it.",
        to: "If I get time, I will review it.",
        why: "After if, use the present, even when you mean the future.",
      },
    ],
  },
};
