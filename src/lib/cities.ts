import type { ArticleBody } from "@/content/blog/blocks";
import { EAST } from "@/content/cities/east";
import { NORTH_AND_CENTRAL } from "@/content/cities/north";
import { SOUTH } from "@/content/cities/south";
import type { CityFaq, CityRecord } from "@/content/cities/types";
import { WEST } from "@/content/cities/west";
import { ADMISSION, FROM_FEE, LINEUP, SELL_ORDER, type CourseSlug } from "@/lib/fees";

export type { CityRecord };

/**
 * City pages, rebuilt 26 December 2026 at the owner's request: live online
 * classes, one local speaking problem per city. The words of each page live in
 * src/content/cities/. The course table (CourseFitCheck) and one fee question are shared,
 * and scripts/check-city-pages.py keeps it that way: pages that differ only by
 * the city name are what Google's doorway-page policy targets.
 *
 * Kolkata and Delhi NCR are custom pages, not in this list.
 */
export const CITIES: CityRecord[] = [...WEST, ...NORTH_AND_CENTRAL, ...EAST, ...SOUTH];

export function getCity(slug: string): CityRecord {
  const city = CITIES.find((c) => c.slug === slug);
  if (!city) throw new Error(`Unknown city slug: ${slug}`);
  return city;
}

/** Courses offered in this city, in the order the site sells them. */
export function cityCourses(city: CityRecord): CourseSlug[] {
  return city.courses === "all"
    ? SELL_ORDER
    : SELL_ORDER.filter((s) => s === "interactive-speaking" || s === "intermediate-english");
}

/** Lowest monthly fee among the courses offered in this city. */
export function cityFromFee(city: CityRecord): string {
  return city.courses === "all" ? FROM_FEE.monthly : LINEUP["interactive-speaking"].monthly;
}

export function cityFaqs(city: CityRecord): CityFaq[] {
  const fees = cityCourses(city)
    .map((s) => `${LINEUP[s].name} ${LINEUP[s].monthly}`)
    .join(", ");
  return [
    ...city.faqs,
    {
      q: `What are the spoken English class fees in ${city.name}?`,
      a: `${fees}. Taxes are included. Monthly courses have a one-time ${ADMISSION.display} admission.`,
    },
  ];
}

export function cityBody(city: CityRecord): ArticleBody {
  return [
    { t: "h2", text: city.problemTitle },
    ...city.problem.map((text) => ({ t: "p" as const, text })),
    { t: "h2", text: city.linesTitle },
    {
      t: "table",
      caption: "Practice examples, not quotes from learners.",
      head: ["The moment", "What often comes out", "Say this"],
      rows: city.lines.map(([where, stuck, say]) => [
        where,
        stuck.startsWith("(") ? stuck : `“${stuck}”`,
        `**“${say}”**`,
      ]),
    },
    { t: "h2", text: city.practiceTitle },
    { t: "ul", items: city.practice },
    { t: "h2", text: city.languageTitle },
    { t: "p", text: city.language },
    ...(city.local ?? []),
    { t: "h2", text: `Batches and areas in ${city.name}` },
    { t: "p", text: city.timing },
    { t: "p", text: `Join from ${city.areas}, or anywhere else with a steady connection.` },
    { t: "cta", course: "/course-consultation" },
  ];
}
