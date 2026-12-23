import type { FeeSlug } from "@/lib/fees";

/**
 * Example first month for courses that promise a number of classes a month.
 * Topics come from each course's own first module; the days are an example.
 * The forecast is arithmetic: classes held × class minutes, and the site's
 * published estimate of 8–10 speaking minutes per learner per hour in a batch
 * of about 6 (src/lib/package.ts, TALK_TIME).
 */
export type PlanWeek = {
  title: string;
  /** One line per class, in order. */
  classes: string[];
  /** What the learner should be able to say by the end of the week. */
  say: string;
};

export type MonthPlanData = {
  /** 0 = Monday. Example class days. */
  days: number[];
  weeks: PlanWeek[];
};

export const TALK_PER_HOUR = { low: 8, high: 10 } as const;

export const MONTH_PLAN: Partial<Record<FeeSlug, MonthPlanData>> = {
  "communication-fundamentals": {
    days: [0, 2, 4],
    weeks: [
      {
        title: "Say who you are",
        classes: [
          "Greetings: formal and informal",
          "I am, you are, she is",
          "Four sentences about yourself",
        ],
        say: "Hello, I'm Riya. I'm a student from Howrah.",
      },
      {
        title: "Name what is around you",
        classes: ["A, an and the", "This, that, these, those", "Describe your room or desk"],
        say: "This is my desk. Those are my books.",
      },
      {
        title: "Talk about your people",
        classes: ["He, she, they", "My, his, her, their", "Describe your family or team"],
        say: "This is my brother. His office is in Pune.",
      },
      {
        title: "Put it together",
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
    days: [1, 5],
    weeks: [
      {
        title: "Your first sentences",
        classes: ["English sounds and your name", "I am, you are, he is"],
        say: "I am Aman. I am from Patna.",
      },
      {
        title: "Sentence order",
        classes: ["From Hindi or Bengali order to English", "A, an and the"],
        say: "I drink tea. She reads a book.",
      },
      {
        title: "People and things",
        classes: ["My, your, his, her", "This, that, these, those"],
        say: "This is my mother. That is her phone.",
      },
      {
        title: "Say it together",
        classes: ["Revise what keeps slipping", "Introduce yourself to the batch"],
        say: "My name is Aman. I work in a shop. I live with my family.",
      },
    ],
  },
};
