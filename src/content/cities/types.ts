import type { ArticleBody } from "@/content/blog/blocks";

export type CityFaq = { q: string; a: string };

/** One moment at work: where it happens, what usually comes out, a better line to say. */
export type CityLine = [where: string, stuck: string, say: string];

/**
 * A city page (26 December 2026). Everything here must be about this city's
 * work, study or languages. If a sentence would fit another city, leave it out:
 * near-copies are why these pages were once taken out of search.
 * scripts/check-city-pages.py fails when two pages share too much wording.
 */
export type CityRecord = {
  slug: string;
  path: string;
  name: string;
  state: string;
  /** Other names people type ("bangalore"). */
  aliases?: string[];
  /** Areas of the city, as people search them. */
  areas: string;
  /**
   * "all": every course. "english": Interactive Speaking and Intermediate only,
   * for the South, where no teacher explains in the local language (owner, 26 Dec 2026).
   */
  courses: "all" | "english";
  title: string;
  description: string;
  /** One line under the page title. */
  hero: string;
  /** The local problem and our answer to it, in two or three sentences. */
  short: string;
  problemTitle: string;
  problem: string[];
  linesTitle: string;
  lines: CityLine[];
  practiceTitle: string;
  practice: string[];
  languageTitle: string;
  language: string;
  /** A section in the local language, where a teacher explains in it. Give every block its `lang`. */
  local?: ArticleBody;
  /** Mostly true of this city's timetable: shifts, seasons, exams. */
  timing: string;
  faqs: CityFaq[];
};
