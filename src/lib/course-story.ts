/**
 * The story each course page tells, in the order of the strategy's course-page
 * template: the search phrase and the person, a two-sentence answer, for you /
 * not for you, what happens in a class, an honest timeline and the next step.
 *
 * Fees, formats and timelines are not repeated here: they come from LINEUP in
 * src/lib/fees.ts, so a number changes in one place. Every sentence here must
 * pass the five wording tests (WORDING-CLEANUP-IMPLEMENTATION-PLAN.md).
 */
import { LINEUP, type CourseSlug } from "@/lib/fees";

export type CourseStory = {
  /** Second line of the H1: the main search phrase and the person. */
  searchLine: string;
  /**
   * Two sentences: who it is for and what happens, then the format and "not
   * daily". Shown under the hero and quoted by AI assistants, so it has to
   * read on its own.
   */
  answer: string;
  /** The person, in one sentence. */
  person: string;
  /** The moment they get stuck, in one sentence. */
  moment: string;
  /** For you if… (short, concrete, first person). */
  forYou: string[];
  /** Not for you if…, each with where to go instead when there is one. */
  notForYou: string[];
  /** What happens in a class, as three short steps. */
  inClass: { title: string; body: string }[];
  /** Where most learners go next. */
  next: { slug: CourseSlug; why: string } | null;
};

const B = LINEUP["spoken-english"];
const F = LINEUP["communication-fundamentals"];
const M = LINEUP["intermediate-english"];
const S = LINEUP["interactive-speaking"];
const G = LINEUP["gdpi-preparation"];

export const COURSE_STORY: Record<CourseSlug, CourseStory> = {
  "spoken-english": {
    searchLine: "Learn spoken English from Hindi or Bengali, from the first sentence",
    answer: `${B.name} is for learners in India who cannot make simple English sentences yet: the teacher explains in Hindi or Bengali, and you say it in English. It runs live online, ${B.sessions} live sessions, 3 a week of 70 minutes, in a batch of about 6 with the same teacher, at ${B.monthly} for a ${B.months}-month course.`,
    person:
      "Someone who thinks in Hindi or Bengali and knows English words, but not how to join them.",
    moment: "They know what they want to say. The English sentence does not come.",
    forYou: [
      "You cannot make simple English sentences yet",
      "You want explanations in Hindi or Bengali",
      "You learn better in a small batch than from an app",
      "You can come to 3 live classes a week",
    ],
    notForYou: [
      `You already speak in simple sentences: take ${F.name}`,
      "You want a class taught only in English",
      "You are under 16",
      "You want a class every day",
    ],
    inClass: [
      {
        title: "20 minutes: one pattern",
        body: "The teacher explains one grammar point in Hindi or Bengali, with sentences you will use this week.",
      },
      {
        title: "50 minutes: you speak",
        body: "Questions, short turns and role-plays in English. About 6 in the batch, so your turn keeps coming back.",
      },
      {
        title: "Corrected as you speak",
        body: "The teacher fixes the sentence and you say it again. Old patterns return in later classes.",
      },
    ],
    next: {
      slug: "communication-fundamentals",
      why: `Most learners move on to ${F.name} once simple sentences come easily.`,
    },
  },
  "communication-fundamentals": {
    searchLine:
      "Live spoken English course for learners who understand English but cannot speak it yet",
    answer: `${F.name} is for learners in India who know some English and want to speak it: it starts with a complete brush-up of the basics, then you speak in every class. It runs live online, ${F.format}, in a batch of about 6 with the same teacher, at ${F.monthly} for a ${F.months}-month course.`,
    person:
      "A final-year student or a young professional who reads English and follows a meeting, or someone who learnt English at school and stopped using it.",
    moment: "Asked to speak, they translate in their head, lose the sentence halfway and go quiet.",
    forYou: [
      "You read simple English and follow some of what you hear",
      "You learnt English at school, then stopped using it",
      "You translate in your head and lose the sentence halfway",
      "You can come to 3 live classes a week",
    ],
    notForYou: [
      `You cannot read simple English yet: start with ${B.name}`,
      "You are under 16",
      "You want a class every day",
      `Your grammar is fine and you only freeze under pressure: take ${S.name}`,
    ],
    inClass: [
      {
        title: "One speaking job",
        body: "Introduce yourself, describe your work or studies, give an opinion, ask questions, a short phone call.",
      },
      {
        title: "Everyone speaks, several times",
        body: "About 6 in the batch, so you get turn after turn in the class, not one at the end.",
      },
      {
        title: "Corrected as you speak",
        body: "The teacher hears where you pause and why, fixes the sentence, and you say it again. Topics come back every few weeks, harder each time.",
      },
    ],
    next: {
      slug: "intermediate-english",
      why: `Most learners move on to ${M.name}, or to ${S.name} if their grammar is already good.`,
    },
  },
  "intermediate-english": {
    searchLine:
      "Intermediate spoken English course online: grammar, speaking and emails for working adults",
    answer: `${M.name} is for working adults and postgraduates at around B1 who speak English but keep repeating the same grammar mistakes in meetings, emails and interviews. It runs live online, ${M.format}, in a batch of about 6 with the same teacher, at ${M.monthly} for a ${M.months}-month course.`,
    person: "A working professional or postgraduate who gets by in English at work or college.",
    moment:
      "The email goes out with a tense slip, the meeting point comes out flat, and the better role goes to someone who sounds finished.",
    forYou: [
      "You talk about familiar topics, with errors",
      "Your emails and reports need a second read before you send them",
      "You want grammar fixed and used, not only explained",
      "You can come to 3 live classes a week",
    ],
    notForYou: [
      `You are still building simple sentences: start with ${F.name}`,
      "You want IELTS coaching",
      "You are under 16",
      "You want a class every day",
    ],
    inClass: [
      {
        title: "20 minutes of grammar",
        body: "One structure, taught live and put straight into your own sentences.",
      },
      {
        title: "50 minutes of use",
        body: "Timed turns, debates, listening to real clips, 2–3 minute presentations, short writing and reading, all built on that structure.",
      },
      {
        title: "It comes back",
        body: "The same point returns weeks later, harder, so you keep it. The teacher tracks your grammar and your fillers week by week.",
      },
    ],
    next: {
      slug: "interactive-speaking",
      why: `Next: ${S.name} for speed in real time, or ${G.name} before a specific interview.`,
    },
  },
  "interactive-speaking": {
    searchLine:
      "Live English speaking course for people who freeze in meetings, client calls and interviews",
    answer: `${S.name} is for job seekers and working adults whose grammar is mostly fine but who freeze, ramble or go silent under pressure. It runs live online, ${S.format}: timed turns, group discussions, mock meetings and interview rounds in a batch of about 6, at ${S.monthly} for a ${S.months}-month course.`,
    person:
      "A job seeker, a professional on client calls, or a founder pitching, whose English is fine on paper.",
    moment: "Then the panel asks a follow-up, the client pushes back, and the words stop coming.",
    forYou: [
      "Your grammar is mostly fine",
      "You freeze, ramble or go quiet in interviews, calls or group discussions",
      "You want to speak more in an hour than you do in a week",
      "You can come to 3 live classes a week",
    ],
    notForYou: [
      `You are still building sentences: start with ${F.name}`,
      `You still make frequent grammar errors: take ${M.name}`,
      "You want a class every day",
      `Your interview is in the next few weeks: take ${G.name}`,
    ],
    inClass: [
      {
        title: "No grammar lesson",
        body: "The full 70 minutes is speaking: timed turns, debates, stories, role-plays, mock meetings, status updates, client calls, interview rounds, presentations.",
      },
      {
        title: "Many turns each",
        body: "About 6 in the batch, so every learner speaks many times, often without notice, as in a real meeting.",
      },
      {
        title: "Pressure, then feedback",
        body: "The teacher notices when the freeze starts and why, tracks your pauses and fillers week by week, and tells you what changed.",
      },
    ],
    next: {
      slug: "gdpi-preparation",
      why: `Before a specific interview or admission round, most learners add ${G.name}.`,
    },
  },
  "gdpi-preparation": {
    searchLine: "Interview and group discussion practice in English, in 4 weeks",
    answer: `${G.name} is for MBA and higher-studies aspirants and job candidates with an interview or admission date. It runs live online, ${G.format}, ending with full mock panels. The fee is ${G.display} once, inclusive of taxes.`,
    person: "An MBA or higher-studies aspirant, or a candidate with a job interview date.",
    moment: "The date is fixed, and the first real panel should not be the first time they answer.",
    forYou: [
      "You have an interview or admission round in the next few weeks",
      "You can talk about familiar topics already",
      "You want your own answers checked one-to-one first",
      "You want mock panels before the real one",
    ],
    notForYou: [
      `You have no date yet: take ${S.name}`,
      `You are still building sentences: start with ${F.name}`,
      "You are under 16",
    ],
    inClass: [
      {
        title: "Week 1, one-to-one",
        body: "Four 60-minute sessions on your résumé, your story and your answers.",
      },
      {
        title: "Weeks 2–4, in a group",
        body: "Nine 90-minute classes of 6–8: group discussions, written rounds, HR and case rounds.",
      },
      {
        title: "Full mock panels",
        body: "The last classes are panels run like the real one, with feedback on each answer.",
      },
    ],
    next: null,
  },
};
