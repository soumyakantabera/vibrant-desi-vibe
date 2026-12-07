export const COURSE_SLUGS = [
  "spoken-english",
  "intermediate-english",
  "interactive-speaking",
] as const;

export type CourseSlug = (typeof COURSE_SLUGS)[number];
export type CategoryTone = "brand" | "indigo" | "sun" | "coral" | "play";

export const COURSE_CATEGORIES = [
  {
    id: "speak-confidently",
    title: "Speak Confidently · From ₹999/month, inclusive of taxes",
    description:
      "Quality live English from ₹999/month, inclusive of taxes. 6-month Basic Spoken English, 4-month Intermediate Spoken English (₹1,999/month) or 3-month Interactive Speaking — 1 hr 30 min, up to 2 classes/week. For an HR, GD or panel interview, the 1-month GDPI & Interview Preparation course (₹4,999) is separate. Batches of about 6 learners.",
    icon: "mic",
    tone: "brand",
    featuredSlug: "spoken-english",
    slugs: ["spoken-english", "intermediate-english", "interactive-speaking"],
  },
] as const satisfies ReadonlyArray<{
  id: string;
  title: string;
  description: string;
  icon: string;
  tone: CategoryTone;
  featuredSlug: CourseSlug;
  slugs: readonly CourseSlug[];
  badge?: string;
  cta?: string;
}>;

export type CourseCategory = (typeof COURSE_CATEGORIES)[number];
