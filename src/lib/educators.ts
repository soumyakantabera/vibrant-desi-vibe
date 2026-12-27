/**
 * The teaching team: one lead educator and the co-educators who run each
 * course's live batches.
 *
 * One source for three places that must agree: the /educator page, the
 * "Meet your educator" tile in the middle of every course page, and the
 * Course JSON-LD `instructor` (src/lib/course-seo.ts). Change a name or a
 * course here and all three follow.
 */
import { IMG } from "@/lib/images";
import { SITE_URL, abs } from "@/lib/site-facts";
import type { IconName } from "@/components/Icon";

export type EducatorId = "sunanda" | "janvi" | "aryakanya" | "sneha";

export type Educator = {
  id: EducatorId;
  name: string;
  /** Short role line, e.g. "Co-Educator · Interactive Speaking Course". */
  role: string;
  /** Schema.org jobTitle. */
  jobTitle: string;
  image: string;
  /** Absolute-path JPEG in /public for JSON-LD and link previews. */
  ogImage: string;
  /** Course page this educator teaches (first one is the primary course). */
  courses: { slug: string; title: string; href: string }[];
  /** One-line hook used as the tile heading's supporting line. */
  headline: string;
  /** What this educator does in a course they share with others, by course slug. */
  sharedLine?: Record<string, string>;
  /** Profile paragraph. Written for people first, search second. */
  bio: string;
  /** Teaching background, kept to what the school stands behind. */
  background: string[];
  /** What a learner practises with this educator. Doubles as knowsAbout. */
  focus: string[];
  /** What every learner in the batch can expect. */
  promises: string[];
  /** Spoken in class, for the language chips and knowsLanguage. */
  languages: { label: string; code: string }[];
  icon: IconName;
  waMessage: string;
};

export const EDUCATORS: Record<EducatorId, Educator> = {
  sunanda: {
    id: "sunanda",
    name: "Sunanda Dey",
    role: "Lead Educator · Intermediate English Course",
    jobTitle: "Lead Educator",
    image: IMG.founder,
    ogImage: "/og/founder.jpg",
    courses: [
      {
        slug: "intermediate-english",
        title: "Intermediate English Communication",
        href: "/course-intermediate-english",
      },
      {
        slug: "gdpi-preparation",
        title: "GDPI & Interview Preparation",
        href: "/course-gdpi-preparation",
      },
    ],
    headline:
      "Takes learners at around B1 to accurate, professional English: a 4-month course of 48 live sessions, extendable if you need more time.",
    sharedLine: {
      "gdpi-preparation":
        "Works on the English inside your answers, so they come out accurate and complete, not just fast.",
    },
    bio: "Sunanda Dey is the lead educator at Learn With Smile and teaches the Intermediate English Course herself. Over 7+ years of live online teaching she has trained 500+ learners across India, from college students to working professionals preparing for promotions and client calls. Her intermediate batches fix the errors that basic courses leave behind: tense slips, article and preposition mistakes, translated sentences and the long pauses that cost marks in interviews. She also trains and guides every co-educator on the team, so each batch is taught the same way. Having learnt French and Italian herself, she knows how a second language feels from the learner's side.",
    background: [
      "7+ years teaching live online English and career development",
      "Global platform experience in diverse international environments",
      "Multilingual learner: French and Italian",
      "Trains and mentors the Learn With Smile co-educator team",
    ],
    focus: [
      "Intermediate spoken English and grammar accuracy",
      "Business English for meetings, emails and client calls",
      "Interview English and HR-round answers",
      "Presentation and public speaking English",
      "Advanced vocabulary and natural phrasing",
    ],
    promises: [
      "A teacher who knows your name and your progress",
      "Live sessions small enough that you can't hide",
      "Honest feedback, delivered with patience",
      "Outcomes you can show, not hours sat through",
    ],
    languages: [
      { label: "English", code: "en-IN" },
      { label: "Hindi", code: "hi-IN" },
      { label: "Bengali", code: "bn-IN" },
    ],
    icon: "school",
    waMessage:
      "Hi, I'd like to join a course consultation for Intermediate English Communication (teacher: Sunanda). My goal: ___. My deadline: ___.",
  },

  janvi: {
    id: "janvi",
    name: "Janvi B.",
    role: "Co-Educator · Interactive Speaking Course",
    jobTitle: "Co-Educator, Interactive Speaking",
    image: IMG.educatorJanvi,
    ogImage: "/og/educator-janvi.jpg",
    courses: [
      {
        slug: "interactive-speaking",
        title: "Interactive Speaking",
        href: "/course-interactive-speaking",
      },
    ],
    headline:
      "Runs the talk-first room: group discussions, role-plays and debates where every learner speaks English in every class.",
    bio: "Janvi B. is the co-educator for the Interactive Speaking Course at Learn With Smile. Her live online classes run on speaking time, not theory: group discussions (GD), role-plays, debates, extempore rounds and real-life conversations, with about 6 learners in a batch so nobody sits silent. She listens for the habits that stop Indian learners from speaking English fluently, like translating from the mother tongue in the head, long pauses, filler words and one-line answers, and corrects them in the moment with the better sentence to say instead. Learners leave her room able to join a discussion, hold an opinion in English and speak without freezing in interviews, meetings and everyday conversation.",
    background: [
      "Trained in the Learn With Smile live-class method",
      "Specialist in conversational fluency and public speaking",
      "Coaches college students, freshers and young professionals",
      "Mentored by lead educator Sunanda Dey",
    ],
    focus: [
      "Group discussion (GD) practice",
      "Role-plays for office, interviews and everyday situations",
      "Fluency drills to beat hesitation",
      "Pronunciation, stress and intonation",
      "Debate, opinion and extempore English",
    ],
    promises: [
      "You speak in every single class",
      "Corrections given kindly, with the better sentence",
      "Weekly review of your Bolo speaking recordings",
      "The same teacher for your whole batch",
    ],
    languages: [
      { label: "English", code: "en-IN" },
      { label: "Hindi", code: "hi-IN" },
    ],
    icon: "mic",
    waMessage:
      "Hi, I'd like to join a course consultation for Interactive Speaking (teacher: Janvi). My goal: ___. My deadline: ___.",
  },

  aryakanya: {
    id: "aryakanya",
    name: "Aryakanya H.",
    role: "Co-Educator · Communication Fundamentals",
    jobTitle: "Co-Educator, Communication Fundamentals",
    image: IMG.educatorAryakanya,
    ogImage: "/og/educator-aryakanya.jpg",
    courses: [
      {
        slug: "communication-fundamentals",
        title: "Communication Fundamentals",
        href: "/course-communication-fundamentals",
      },
      {
        slug: "gdpi-preparation",
        title: "GDPI & Interview Preparation",
        href: "/course-gdpi-preparation",
      },
    ],
    headline:
      "Brushes up the basics in the order you use them, then gets you speaking in full sentences in every class.",
    sharedLine: {
      "gdpi-preparation":
        "Keeps your sentences clear and whole when you are nervous, so the basics hold in the room.",
    },
    bio: "Aryakanya H. teaches Communication Fundamentals at Learn With Smile, the course for learners who know some English and want to speak it. She rebuilds the basics in the order you actually use them: everyday sentences, simple tenses used correctly, question forms, polite requests and the words for work, college, shopping and phone calls. Classes are live online, 3 a week, with about 6 learners, so everyone gets real speaking time instead of watching others talk. Her calm, step-by-step style suits quiet learners, who start answering in full sentences in her batches. She also teaches in GDPI & Interview Preparation.",
    background: [
      "Trained in the Learn With Smile live-class method",
      "Specialist in rebuilding spoken English from the basics",
      "Teaches college students, freshers and working adults across India",
      "Mentored by lead educator Sunanda Dey",
    ],
    focus: [
      "A complete brush-up of the basics, for speaking",
      "Everyday English sentences and conversation",
      "Grammar for speaking: tenses, questions, prepositions",
      "Self-introduction and phone-call English",
      "Vocabulary and clear pronunciation",
    ],
    promises: [
      "No question is too basic to ask",
      "Speaking from the very first class",
      "Small steps you can see progress in, week by week",
      "The same teacher for your whole batch",
    ],
    languages: [
      { label: "English", code: "en-IN" },
      { label: "Hindi", code: "hi-IN" },
    ],
    icon: "messages",
    waMessage:
      "Hi, I'd like to join a course consultation for Communication Fundamentals (teacher: Aryakanya). My goal: ___. My deadline: ___.",
  },

  sneha: {
    id: "sneha",
    name: "Sneha C.",
    role: "Co-Educator · Basic Spoken English",
    jobTitle: "Co-Educator, Basic Spoken English",
    image: IMG.educatorSneha,
    ogImage: "/og/educator-sneha.jpg",
    courses: [
      {
        slug: "spoken-english",
        title: "Basic Spoken English",
        href: "/course-spoken-english",
      },
      {
        slug: "gdpi-preparation",
        title: "GDPI & Interview Preparation",
        href: "/course-gdpi-preparation",
      },
    ],
    headline:
      "Explains in Hindi or Bengali, then has you say it in English, from the first sentence.",
    sharedLine: {
      "gdpi-preparation":
        "Runs group discussions, HR rounds and mock panels, so your first real panel is not your first one.",
    },
    bio: 'Sneha C. teaches Basic Spoken English at Learn With Smile, for learners who are starting from their first sentences. She explains in Hindi or Bengali and you speak in English, in 3 live classes a week with about 6 learners. She corrects the slips Hindi and Bengali speakers often make, such as mixing up he and she, "I am having" for "I have", and word-for-word translation. She also teaches GDPI & Interview Preparation with Aryakanya H. and lead educator Sunanda Dey, in batches of 6–8, where the rounds and the feedback are in English.',
    background: [
      "Trained in the Learn With Smile live-class method",
      "Fluent in English, Hindi and Bengali",
      "Works with learners from Hindi and Bengali schools",
      "Mentored by lead educator Sunanda Dey",
    ],
    focus: [
      "First English sentences, explained in Hindi or Bengali",
      "Word order: from Hindi or Bengali to English",
      "Common slips of Hindi and Bengali speakers",
      "Everyday talk: family, shopping, phone calls",
      "Group discussion practice",
      "HR and manager round answers",
      "Full mock panels, with feedback on each answer",
    ],
    promises: [
      "You make sentences about your own life and work",
      "In interview batches, feedback after every mock round",
      "No judgement for a vernacular-medium background",
      "The same teacher for your whole Basic batch",
    ],
    languages: [
      { label: "English", code: "en-IN" },
      { label: "Hindi", code: "hi-IN" },
      { label: "Bengali", code: "bn-IN" },
    ],
    icon: "languages",
    waMessage:
      "Hi, I'd like to join a course consultation for Basic Spoken English (teacher: Sneha). I speak: Hindi / Bengali. My goal: ___.",
  },
};

/** Profile order on /educator: lead first, then co-educators by course level. */
export const EDUCATOR_ORDER: EducatorId[] = ["sunanda", "aryakanya", "sneha", "janvi"];

export const CO_EDUCATORS: Educator[] = EDUCATOR_ORDER.filter((id) => id !== "sunanda").map(
  (id) => EDUCATORS[id],
);

// Every educator per course, in EDUCATOR_ORDER (lead educator first). A
// course's own teacher is the one whose main course (courses[0]) it is.
const ALL_BY_COURSE: Record<string, EducatorId[]> = {};
for (const id of EDUCATOR_ORDER)
  for (const c of EDUCATORS[id].courses) (ALL_BY_COURSE[c.slug] ??= []).push(id);
const BY_COURSE: Record<string, EducatorId> = {};
for (const [slug, ids] of Object.entries(ALL_BY_COURSE))
  BY_COURSE[slug] = ids.find((id) => EDUCATORS[id].courses[0].slug === slug) ?? ids[0];

/** Every educator who teaches a course, lead educator first. */
export function educatorsForCourse(slug: string): Educator[] {
  return (ALL_BY_COURSE[slug] ?? []).map((id) => EDUCATORS[id]);
}

/** The educator who teaches a course, if the course has one assigned. */
export function educatorForCourse(slug: string): Educator | undefined {
  const id = BY_COURSE[slug];
  return id ? EDUCATORS[id] : undefined;
}

/** Anchor on /educator for one profile, e.g. `/educator#janvi`. */
export function educatorHref(e: Educator): string {
  return `/educator#${e.id}`;
}

/** Stable JSON-LD @id. Sunanda keeps the original `#person` so existing links resolve. */
export function educatorLdId(e: Educator): string {
  return e.id === "sunanda" ? `${abs("/educator")}#person` : `${abs("/educator")}#${e.id}`;
}

/** Full schema.org Person for an educator. */
export function educatorPersonLd(e: Educator): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": educatorLdId(e),
    name: e.name,
    jobTitle: e.jobTitle,
    description: `${e.role}. ${e.headline}`,
    image: abs(e.ogImage),
    url: abs(educatorHref(e)),
    knowsAbout: e.focus,
    knowsLanguage: e.languages.map((l) => l.code),
    worksFor: { "@id": `${SITE_URL}/#organization` },
    nationality: { "@type": "Country", name: "India" },
    ...(e.id === "sunanda"
      ? {}
      : { colleague: { "@id": educatorLdId(EDUCATORS.sunanda), name: EDUCATORS.sunanda.name } }),
  };
}
