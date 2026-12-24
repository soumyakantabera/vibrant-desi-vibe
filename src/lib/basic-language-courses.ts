import type { CourseData, NativeSection } from "@/components/CoursePage";
import { BASIC_COURSE } from "@/lib/basic-course";
import { COURSE_STORY, type CourseStory } from "@/lib/course-story";
import { IMG } from "@/lib/images";
import { MONTH_PLAN, type MonthPlanData } from "@/lib/month-plan";

/**
 * Basic Spoken English, one course page per teaching language:
 * /course-spoken-english-hindi and /course-spoken-english-bengali.
 *
 * Fee, syllabus, timeline and teacher come from the Basic course, with
 * "Hindi or Bengali" narrowed to the page's language, so they cannot drift.
 * What is written here is only what differs: where speakers of each language
 * get stuck. Titles, descriptions and FAQs are in
 * src/content/pages/basic-language-pages.ts.
 */
type Lang = NativeSection["lang"];
const NAME = { hi: "Hindi", bn: "Bengali" } as const;

/** Every string in a value, with "Hindi or Bengali" narrowed to one language. */
function forLanguage<T>(value: T, lang: Lang): T {
  if (typeof value === "string")
    return value
      .replaceAll("Separate Hindi and Bengali batches", `A separate ${NAME[lang]} batch`)
      .replaceAll("Hindi or Bengali", NAME[lang]) as T;
  if (Array.isArray(value)) return value.map((v) => forLanguage(v, lang)) as T;
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, forLanguage(v, lang)]),
    ) as T;
  return value;
}

export type LanguageCourse = {
  lang: Lang;
  name: string;
  heroLine: string;
  story: CourseStory;
  plan?: MonthPlanData;
  /** Sentences speakers of this language get wrong, and the fix. */
  slips: { native: string; wrong: string; right: string; why: string }[];
  slipsIntro: string;
  sounds: string;
};

function course(
  lang: Lang,
  own: { waDemo: string; heroImage: string; midImage: string },
): CourseData {
  const native = BASIC_COURSE.native?.filter((n) => n.lang === lang);
  return {
    ...forLanguage(BASIC_COURSE, lang),
    ...own,
    slug: `spoken-english-${lang === "hi" ? "hindi" : "bengali"}`,
    feeSlug: "spoken-english",
    title: `Basic Spoken English: ${NAME[lang]} to English`,
    shortName: `${NAME[lang]} to English`,
    native,
    visuals: BASIC_COURSE.visuals && {
      ...forLanguage(BASIC_COURSE.visuals, lang),
      medium: [`${NAME[lang]} to English`],
    },
  };
}

const plan = MONTH_PLAN["spoken-english"];
const BENGALI_SAY = [
  "I am Mita. I am from Bardhaman.",
  "I eat rice. He drinks tea.",
  "She is my sister. Those are her books.",
  "My name is Mita. I live with my family.",
];

const story = (lang: Lang): CourseStory => ({
  ...forLanguage(COURSE_STORY["spoken-english"], lang),
  searchLine: `In a separate ${NAME[lang]} batch, from the first sentence`,
});

export const HINDI_COURSE = course("hi", {
  heroImage: IMG.spokenEnglish,
  midImage: IMG.womanLaptop,
  waDemo:
    "Namaste, mujhe Basic Spoken English (Hindi se English) join karna hai. Mera goal: ___. Mera sheher: ___. Hafte mein 2 live class: haan / nahi.",
});

export const BENGALI_COURSE = course("bn", {
  heroImage: IMG.womanLaptop,
  midImage: IMG.spokenEnglish,
  waDemo:
    "Nomoskar, ami Basic Spoken English (Bangla theke English) join korte chai. Amar goal: ___. Amar shohor: ___. Shoptahe 2to live class: hyan / na.",
});

export const LANGUAGE_COURSES: Record<string, LanguageCourse> = {
  [HINDI_COURSE.slug]: {
    lang: "hi",
    name: NAME.hi,
    heroLine: "Explained in Hindi. Spoken in English.",
    story: story("hi"),
    plan: plan && forLanguage(plan, "hi"),
    slipsIntro:
      "You build sentences in Hindi all day. The trouble starts when one is moved into English word by word.",
    slips: [
      {
        native: "मैं बैंक में काम करता हूँ।",
        wrong: "I bank in work.",
        right: "I work in a bank.",
        why: "The action comes second.",
      },
      {
        native: "मुझे बुखार है।",
        wrong: "To me fever is.",
        right: "I have a fever.",
        why: "“मुझे … है” often becomes I have.",
      },
      {
        native: "वह कल आया था।",
        wrong: "He tomorrow came.",
        right: "He came yesterday.",
        why: "कल has two English words.",
      },
      {
        native: "उसने मुझे फ़ोन किया।",
        wrong: "He me phone did.",
        right: "He called me.",
        why: "One English verb for “फ़ोन किया”.",
      },
      {
        native: "लाइट बंद करो।",
        wrong: "Close the light.",
        right: "Turn off the light.",
        why: "बंद करो changes with the object.",
      },
    ],
    sounds:
      "Hindi has one letter, व, where English has two sounds, so “vest” and “west” can come out the same. Many Hindi speakers also add a small “i” before school and station. You fix both by listening and repeating with a teacher.",
  },
  [BENGALI_COURSE.slug]: {
    lang: "bn",
    name: NAME.bn,
    heroLine: "Ask in Bengali. Answer in English.",
    story: story("bn"),
    plan: plan && {
      ...forLanguage(plan, "bn"),
      weeks: forLanguage(plan, "bn").weeks.map((w, i) => ({ ...w, say: BENGALI_SAY[i] ?? w.say })),
    },
    slipsIntro:
      "Bengali can leave out words that English must have, and use one word where English needs two.",
    slips: [
      {
        native: "আমি শিক্ষক।",
        wrong: "I teacher.",
        right: "I am a teacher.",
        why: "Bengali needs no am, is or are here.",
      },
      {
        native: "সে আমার বোন।",
        wrong: "He is my sister.",
        right: "She is my sister.",
        why: "সে can be he or she.",
      },
      {
        native: "আমি জল খাই।",
        wrong: "I eat water.",
        right: "I drink water.",
        why: "খাওয়া covers both eat and drink.",
      },
      {
        native: "পাঁচটা বই",
        wrong: "five book",
        right: "five books",
        why: "The number does not replace the s.",
      },
      {
        native: "আমি যাই না।",
        wrong: "I go not.",
        right: "I don't go.",
        why: "না comes last; don't comes before the action.",
      },
    ],
    sounds:
      "“Very” can sound like “bhery”, and “zero” like “jero”. S and sh also get mixed, so “same” and “shame” sound alike. These come up in the first weeks, because a clear sound helps people understand even a short sentence.",
  },
};
