export const COURSE_SLUGS = [
  "communication-fundamentals",
  "intermediate-english",
  "interactive-speaking",
] as const;

export type CourseSlug = (typeof COURSE_SLUGS)[number];
export type CategoryTone = "brand" | "indigo" | "sun" | "coral" | "play";

export const COURSE_CATEGORIES = [
  {
    id: "speak-confidently",
    title: "Speak Confidently · From ₹1,499/month, inclusive of taxes",
    description:
      "Live English courses for learners who want to speak English, not just read it. Communication Fundamentals (₹1,499/month, 3 classes a week of 60 minutes), Intermediate English Communication (₹1,999/month, 2 classes a week of 90 minutes) or Interactive Speaking (₹1,599/month, 2 classes a week of 90 minutes). Not daily, not for complete beginners. For an HR, GD or panel interview, the 4-week GDPI & Interview Preparation course (₹4,999) is separate. Batches of about 6 learners.",
    icon: "mic",
    tone: "brand",
    featuredSlug: "communication-fundamentals",
    slugs: ["communication-fundamentals", "intermediate-english", "interactive-speaking"],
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
