// Stock imagery is AI-generated, Indian-context only. Educator portraits are real photos.
import { IMAGE_META, type ImageMeta } from "./image-meta";
import heroClass from "@/assets/hero-class.jpg";
import studentLaptop from "@/assets/student-laptop.jpg";
import graduation from "@/assets/graduation.jpg";
import teacher from "@/assets/teacher.jpg";
import dataAnalyst from "@/assets/data-analyst.jpg";
import interview from "@/assets/interview.jpg";
import founder from "@/assets/founder.jpg";
import speaking from "@/assets/speaking.jpg";
import group from "@/assets/group.jpg";
import presentation from "@/assets/presentation.jpg";
import ielts from "@/assets/ielts.jpg";
import spokenEnglish from "@/assets/spoken-english.jpg";
import businessEnglish from "@/assets/business-english.jpg";
import interactiveSpeaking from "@/assets/interactive-speaking.jpg";
import brochureCover from "@/assets/brochure-cover.jpg";
import brochureCourses from "@/assets/brochure-courses.jpg";
import careerCounselling from "@/assets/career-counselling.jpg";
import educatorJanvi from "@/assets/educator-janvi.jpg";
import educatorAryakanya from "@/assets/educator-aryakanya.jpg";
import educatorSneha from "@/assets/educator-sneha.jpg";

export const IMG = {
  // Heroes / banners
  heroClass,
  heroStudents: group,
  heroGrad: graduation,
  liveClass: heroClass,
  campus: group,
  graduation,

  // People
  studentLaptop,
  studentLaptop2: speaking,
  womanLaptop: studentLaptop,
  womanOffice: presentation,
  manOffice: dataAnalyst,
  teacherWoman: teacher,
  groupClass: group,
  girlReading: studentLaptop,
  manStudying: ielts,
  founder,
  // Real photos of the co-educators (not AI-generated).
  educatorJanvi,
  educatorAryakanya,
  educatorSneha,

  // Courses — distinct image per topic
  presentation,
  ielts,
  speaking,
  spokenEnglish,
  business: businessEnglish,
  businessEnglish,
  interactiveSpeaking,
  interview,
  career: careerCounselling,
  careerCounselling,
  team: group,

  // Pages of the course brochure (src/components/Brochure.tsx)
  brochureCover,
  brochureCourses,

  // Editorial
  blogDesk: studentLaptop,
  diwali: graduation,
} as const;

/**
 * Built URL → intrinsic size + blur placeholder.
 *
 * Vite rewrites each import above to a hashed URL, so the generated metadata
 * (keyed by source filename) has to be re-keyed onto whatever the bundler
 * produced. Doing it here, next to the imports, keeps the pairing exact
 * instead of trying to parse a hash back out of the URL at runtime.
 */
const META_BY_URL: Record<string, ImageMeta> = {
  [heroClass]: IMAGE_META["hero-class.jpg"],
  [studentLaptop]: IMAGE_META["student-laptop.jpg"],
  [graduation]: IMAGE_META["graduation.jpg"],
  [teacher]: IMAGE_META["teacher.jpg"],
  [dataAnalyst]: IMAGE_META["data-analyst.jpg"],
  [interview]: IMAGE_META["interview.jpg"],
  [founder]: IMAGE_META["founder.jpg"],
  [speaking]: IMAGE_META["speaking.jpg"],
  [group]: IMAGE_META["group.jpg"],
  [presentation]: IMAGE_META["presentation.jpg"],
  [ielts]: IMAGE_META["ielts.jpg"],
  [spokenEnglish]: IMAGE_META["spoken-english.jpg"],
  [businessEnglish]: IMAGE_META["business-english.jpg"],
  [interactiveSpeaking]: IMAGE_META["interactive-speaking.jpg"],
  [careerCounselling]: IMAGE_META["career-counselling.jpg"],
  [brochureCover]: IMAGE_META["brochure-cover.jpg"],
  [brochureCourses]: IMAGE_META["brochure-courses.jpg"],
  [educatorJanvi]: IMAGE_META["educator-janvi.jpg"],
  [educatorAryakanya]: IMAGE_META["educator-aryakanya.jpg"],
  [educatorSneha]: IMAGE_META["educator-sneha.jpg"],
};

/**
 * What each site photo shows (mandatory, see CLAUDE.md). One plain phrase per
 * photo, used wherever a page gives no alt text of its own. These are stock
 * scenes: never call the people our learners or teachers.
 */
const PHOTO_ALT: Record<string, string> = {
  [heroClass]: "Students with laptops in a classroom, with a video call on the screen in front",
  [studentLaptop]: "Young woman smiling at a desk with a laptop and an open notebook",
  [graduation]: "Graduates in black gowns throwing their caps in the air at sunset",
  [teacher]: "Woman in a red sari teaching an online class from her desk, learners on her screen",
  [dataAnalyst]: "Man in an office working with charts on two monitors",
  [interview]: "Candidate and interviewer shaking hands across an office",
  [founder]: "Sunanda Dey, lead educator at Learn With Smile",
  [speaking]: "Woman in a headset and a pink sari taking an online class on a laptop",
  [group]: "Six students around a table with laptops and notebooks on a campus",
  [presentation]: "Woman presenting charts on a wall screen in a meeting room",
  [ielts]: "Man in headphones practising speaking into a microphone in front of a laptop",
  [spokenEnglish]: "Woman smiling on a sofa at home with a laptop, taking an online class",
  [businessEnglish]: "Man in glasses explaining something with his hands on a laptop video call",
  [interactiveSpeaking]: "Laptop showing a video call with six people talking and smiling",
  [careerCounselling]: "Two women in an office, one holding a folder, ready to talk",
  [brochureCover]:
    "Brochure cover: Spoken English Programs, from ₹1,199 a month, with a drawing of a live class",
  [brochureCourses]:
    "Brochure page comparing five courses: ₹1,199, ₹1,399, ₹1,599 and ₹1,999 a month, and GDPI ₹4,999 once",
  [educatorJanvi]: "Janvi B., teacher at Learn With Smile",
  [educatorAryakanya]: "Aryakanya H., teacher at Learn With Smile",
  [educatorSneha]: "Sneha C., teacher at Learn With Smile",
};

export function photoAlt(src: string): string {
  return PHOTO_ALT[src] ?? "";
}

/* ------------------------------------------------------- modern formats */

/**
 * WebP and AVIF siblings of each JPEG, generated by `scripts/optimize-images.mjs`.
 *
 * `import.meta.glob` with `eager` + `query: "?url"` hands back the hashed build
 * URL for every match, which is the same thing a static import would give —
 * without sixteen more import lines that have to be kept in step by hand.
 *
 * Keyed by file stem so `SmartImage` can look up the alternatives for whatever
 * hashed JPEG URL it was handed. AVIF is roughly 57% smaller than the JPEG
 * across this set and WebP roughly 21%, so the ordering in the `<picture>`
 * matters: first match wins.
 */
const MODERN = import.meta.glob<string>("@/assets/*.{webp,avif}", {
  eager: true,
  query: "?url",
  import: "default",
});

/** file stem → { webp, avif } built URLs. */
const ALTERNATIVES: Record<string, { webp?: string; avif?: string }> = {};
for (const [file, url] of Object.entries(MODERN)) {
  const name = file.split("/").pop() ?? "";
  const stem = name.replace(/\.(webp|avif)$/, "");
  const ext = name.endsWith(".avif") ? "avif" : "webp";
  ALTERNATIVES[stem] = { ...ALTERNATIVES[stem], [ext]: url };
}

/** Original source filename for a built (hashed) URL, e.g. "hero-class". */
const STEM_BY_URL: Record<string, string> = {
  [heroClass]: "hero-class",
  [studentLaptop]: "student-laptop",
  [graduation]: "graduation",
  [teacher]: "teacher",
  [dataAnalyst]: "data-analyst",
  [interview]: "interview",
  [founder]: "founder",
  [speaking]: "speaking",
  [group]: "group",
  [presentation]: "presentation",
  [ielts]: "ielts",
  [spokenEnglish]: "spoken-english",
  [businessEnglish]: "business-english",
  [interactiveSpeaking]: "interactive-speaking",
  [careerCounselling]: "career-counselling",
  [educatorJanvi]: "educator-janvi",
  [educatorAryakanya]: "educator-aryakanya",
  [educatorSneha]: "educator-sneha",
};

/**
 * AVIF and WebP URLs for a bundled JPEG, or an empty object for anything we do
 * not bundle (a remote photo) — `SmartImage` then renders a plain `<img>`.
 */
export function imageSources(src?: string): { webp?: string; avif?: string } {
  if (!src) return {};
  const stem =
    STEM_BY_URL[src] ??
    src
      .split("/")
      .pop()
      ?.split("?")[0]
      ?.replace(/\.jpg$/, "");
  return (stem && ALTERNATIVES[stem]) || {};
}

/**
 * Size + placeholder for an image URL, or undefined for anything we do not
 * bundle (a remote photo, say) — callers fall back to a plain skeleton then.
 */
export function imageMeta(src?: string): ImageMeta | undefined {
  if (!src) return undefined;
  const direct = META_BY_URL[src];
  if (direct) return direct;

  // Assets referenced outside IMG (or served straight from /src in dev) still
  // carry their original file name, so try that before giving up.
  const file = src.split("/").pop()?.split("?")[0];
  return file ? IMAGE_META[file] : undefined;
}
