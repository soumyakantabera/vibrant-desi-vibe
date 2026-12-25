/**
 * Article bodies, keyed by slug.
 *
 * All of them at once, for the build only (word counts, the AI files). The
 * article page loads just its own body, through src/lib/blog-post.ts, whose
 * loader finishes before the page is rendered, so the text is still in the
 * prerendered markup a non-JS crawler reads.
 *
 * The metadata for each of these lives in `src/lib/blog.ts`; a body with no
 * matching entry there has no URL and is never rendered.
 */
import type { ArticleBody } from "./blocks";

import { body as speakingHabits } from "./5-speaking-habits-that-killed-my-hesitation";
import { body as band7Writing } from "./band-7-writing-4-paragraph-template";
import { body as emailPhrases } from "./5-email-phrases-that-sound-more-professional";
import { body as tellMeAboutYourself } from "./tell-me-about-yourself-in-60-seconds";
import { body as bpoRoadmap } from "./bpo-to-client-facing-role-roadmap";
import { body as officeMeetings } from "./english-for-office-meetings";
import { body as bpoCustomerSupport } from "./english-for-bpo-customer-support";
import { body as speakingMinutes } from "./speaking-minutes-in-a-60-minute-class";
import { body as spokenOrIelts } from "./spoken-english-or-ielts";
import { body as chooseClass } from "./how-to-choose-spoken-english-class-india";
import { body as dailySentences } from "./daily-use-english-sentences-with-hindi";
import { body as dailyPractice } from "./daily-english-speaking-practice-routine";
import { body as conversationDialogues } from "./english-conversation-practice-dialogues";
import { body as communicationSkills } from "./how-to-improve-communication-skills-in-english";
import { body as vocabulary } from "./how-to-improve-english-vocabulary-for-speaking";
import { body as worthIt } from "./is-a-spoken-english-course-worth-it";
import { body as fluencyLevel } from "./english-fluency-course-which-level";
import { body as tutorVsGroup } from "./online-english-tutor-vs-group-class";
import { body as selfPacedVsLive } from "./self-paced-english-course-vs-live-class";
import { body as publicSpeaking } from "./public-speaking-course-or-spoken-english-course";
import { body as leadPost1 } from "./i-understand-english-but-cannot-speak";
import { body as leadPost2 } from "./how-to-stop-translating-in-your-head";
import { body as leadPost3 } from "./basic-spoken-english-or-communication-fundamentals";
import { body as leadPost4 } from "./job-change-interview-english";
import { body as leadPost5 } from "./hr-round-questions-and-answers-in-english";
import { body as leadPost6 } from "./how-to-speak-in-a-group-discussion";
import { body as leadPost7 } from "./english-for-parent-teacher-meetings";
import { body as leadPost8 } from "./english-for-shop-owners-and-small-business";
import { body as leadPost9 } from "./recorded-video-interview-in-english";
import { body as leadPost10 } from "./mba-personal-interview-questions-in-english";
import { body as leadPost11 } from "./how-to-speak-to-senior-management-in-english";
import { body as leadPost12 } from "./english-for-new-managers";
import { body as leadPost13 } from "./english-mistakes-at-work";
import { body as leadPost14 } from "./appraisal-discussion-in-english";
import { body as leadPost15 } from "./daily-english-class-or-2-3-a-week";
import { body as leadPost16 } from "./is-a-live-english-class-right-for-you";
import { body as leadPost17 } from "./stop-translating-from-hindi-when-speaking-english";
import { body as leadPost18 } from "./english-mistakes-bengali-speakers-make";

export const ARTICLE_BODIES: Record<string, ArticleBody> = {
  "5-speaking-habits-that-killed-my-hesitation": speakingHabits,
  "band-7-writing-4-paragraph-template": band7Writing,
  "5-email-phrases-that-sound-more-professional": emailPhrases,
  "tell-me-about-yourself-in-60-seconds": tellMeAboutYourself,
  "bpo-to-client-facing-role-roadmap": bpoRoadmap,
  "english-for-office-meetings": officeMeetings,
  "english-for-bpo-customer-support": bpoCustomerSupport,
  "speaking-minutes-in-a-60-minute-class": speakingMinutes,
  "spoken-english-or-ielts": spokenOrIelts,
  "how-to-choose-spoken-english-class-india": chooseClass,
  "daily-use-english-sentences-with-hindi": dailySentences,
  "daily-english-speaking-practice-routine": dailyPractice,
  "english-conversation-practice-dialogues": conversationDialogues,
  "how-to-improve-communication-skills-in-english": communicationSkills,
  "how-to-improve-english-vocabulary-for-speaking": vocabulary,
  "is-a-spoken-english-course-worth-it": worthIt,
  "english-fluency-course-which-level": fluencyLevel,
  "online-english-tutor-vs-group-class": tutorVsGroup,
  "self-paced-english-course-vs-live-class": selfPacedVsLive,
  "public-speaking-course-or-spoken-english-course": publicSpeaking,
  "i-understand-english-but-cannot-speak": leadPost1,
  "how-to-stop-translating-in-your-head": leadPost2,
  "basic-spoken-english-or-communication-fundamentals": leadPost3,
  "job-change-interview-english": leadPost4,
  "hr-round-questions-and-answers-in-english": leadPost5,
  "how-to-speak-in-a-group-discussion": leadPost6,
  "english-for-parent-teacher-meetings": leadPost7,
  "english-for-shop-owners-and-small-business": leadPost8,
  "recorded-video-interview-in-english": leadPost9,
  "mba-personal-interview-questions-in-english": leadPost10,
  "how-to-speak-to-senior-management-in-english": leadPost11,
  "english-for-new-managers": leadPost12,
  "english-mistakes-at-work": leadPost13,
  "appraisal-discussion-in-english": leadPost14,
  "daily-english-class-or-2-3-a-week": leadPost15,
  "is-a-live-english-class-right-for-you": leadPost16,
  "stop-translating-from-hindi-when-speaking-english": leadPost17,
  "english-mistakes-bengali-speakers-make": leadPost18,
};
