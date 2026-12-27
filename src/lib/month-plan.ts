import type { FeeSlug } from "@/lib/fees";

/**
 * Example first month for courses that promise a number of classes a month.
 * Topics come from each course's own first module; the days are an example
 * and change by week, as the schedule sent on WhatsApp can.
 * The forecast is arithmetic: classes held × class minutes, and the site's
 * published estimate of 8–10 speaking minutes per learner per hour in a batch
 * of about 6 (src/lib/package.ts, TALK_TIME).
 */
export type PlanWeek = {
  title: string;
  /** Example class days, 0 = Monday. They differ from week to week on purpose. */
  days: number[];
  /** One line per class, in order. */
  classes: string[];
  /** What the learner should be able to say by the end of the week. */
  say: string;
};

export type MonthPlanData = {
  weeks: PlanWeek[];
};

export const TALK_PER_HOUR = { low: 8, high: 10 } as const;

export const MONTH_PLAN: Partial<Record<FeeSlug, MonthPlanData>> = {
  "communication-fundamentals": {
    weeks: [
      {
        title: "Say who you are",
        days: [0, 2, 4],
        classes: [
          "Greetings: formal and informal",
          "I am, you are, she is",
          "Four sentences about yourself",
        ],
        say: "Hello, I'm Riya. I'm a student from Howrah.",
      },
      {
        title: "Name what is around you",
        days: [1, 3, 5],
        classes: ["A, an and the", "This, that, these, those", "Describe your room or desk"],
        say: "This is my desk. Those are my books.",
      },
      {
        title: "Talk about your people",
        days: [0, 3, 5],
        classes: ["He, she, they", "My, his, her, their", "Describe your family or team"],
        say: "This is my brother. His office is in Pune.",
      },
      {
        title: "Put it together",
        days: [0, 2, 5],
        classes: [
          "Ask and answer questions",
          "Fix the slips that repeat",
          "One minute about yourself",
        ],
        say: "Are you new here? Yes, I am. Let me introduce myself.",
      },
    ],
  },
  "spoken-english": {
    weeks: [
      {
        title: "Your first sentences",
        days: [1, 3, 5],
        classes: [
          "English sounds and your name",
          "I am, you are, he is",
          "Three sentences about yourself",
        ],
        say: "I am Aman. I am from Patna.",
      },
      {
        title: "Sentence order",
        days: [0, 3, 5],
        classes: [
          "From Hindi or Bengali order to English",
          "Nouns: people, places and things",
          "A, an and the",
        ],
        say: "I drink tea. She reads a book.",
      },
      {
        title: "People and things",
        days: [0, 2, 5],
        classes: ["He, she, they", "My, your, his, her", "This, that, these, those"],
        say: "This is my mother. That is her phone.",
      },
      {
        title: "Say it together",
        days: [0, 2, 4],
        classes: [
          "Ask and answer: are you, is she",
          "Revise what keeps slipping",
          "Introduce yourself to the batch",
        ],
        say: "My name is Aman. I work in a shop. I live with my family.",
      },
    ],
  },
  "intermediate-english": {
    weeks: [
      {
        title: "Clean up the sentence",
        days: [0, 2, 4],
        classes: [
          "Parts of speech in your own sentences",
          "Subject and verb agreement",
          "Talk about your work for 60 seconds",
        ],
        say: "My manager wants the report today. The clients want it tomorrow.",
      },
      {
        title: "Say when it happened",
        days: [1, 3, 5],
        classes: [
          "Tenses: what you did, do and have done",
          "Your last week at work, in the right tense",
          "A, an and the in longer answers",
        ],
        say: "I have worked here for two years. Last month I moved to a new team.",
      },
      {
        title: "Ask and answer",
        days: [0, 3, 5],
        classes: [
          "Wh- and yes/no questions",
          "Listen, then ask about what you heard",
          "Vowels, consonants and word stress",
        ],
        say: "When did you send it? Did they reply?",
      },
      {
        title: "Talk for longer",
        days: [0, 2, 5],
        classes: [
          "A 60–90 second talk on a random topic",
          "Cut the fillers: um, ah, like",
          "The same talk again, with fewer fillers",
        ],
        say: "Let me explain what happened, step by step.",
      },
    ],
  },
  "interactive-speaking": {
    weeks: [
      {
        title: "Break the silence",
        days: [0, 2, 5],
        classes: [
          "Icebreakers and small talk",
          "Speak first, correct later",
          "Keep a conversation going",
        ],
        say: "Hi, I don’t think we have met. I’m Neha from the sales team.",
      },
      {
        title: "Listen and reply",
        days: [1, 3, 5],
        classes: ["Active listening", "Ask a follow-up question", "Say back what you heard"],
        say: "You said the date has moved. What changed?",
      },
      {
        title: "Sound clear",
        days: [0, 3, 5],
        classes: [
          "Pronunciation and rhythm",
          "Get past the pause in your head",
          "One minute without stopping",
        ],
        say: "Give me a second. Yes, I think we should wait.",
      },
      {
        title: "Introduce yourself at work",
        days: [0, 2, 4],
        classes: [
          "Formal introductions",
          "Introduce yourself and take questions",
          "Plan your speaking routine between classes",
        ],
        say: "Good morning. I handle client support for the east region.",
      },
    ],
  },
};

/** GDPI & Interview Preparation: 4 one-to-one classes, then 3 group classes a week. */
export const GDPI_PLAN_DAYS: number[][] = [
  [0, 1, 3, 5],
  [1, 3, 5],
  [0, 2, 5],
  [0, 2, 4],
];

export const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export const DAYS_NOTE =
  "Class days can change from week to week. Your week's schedule comes on WhatsApp, so tell us the times you can attend before it is sent.";
