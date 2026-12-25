import type { CourseSlug } from "@/lib/fees";

/**
 * The three short lines in each course page head. One row each on a computer
 * (60 characters at most), with the key words between ** ** in bold.
 */
export const COURSE_LINES: Record<CourseSlug, readonly string[]> = {
  "spoken-english": [
    "**For you if** you cannot make simple English sentences yet.",
    "**Explained in Hindi or Bengali** by your teacher.",
    "**Weekly teacher review** and the Bolo app are included.",
  ],
  "communication-fundamentals": [
    "**For you if** you understand English but cannot speak it.",
    "**Starts with the basics:** a complete brush-up first.",
    "**Weekly teacher review** and the Bolo app are included.",
  ],
  "intermediate-english": [
    "**For you if** you speak at work but repeat the same mistakes.",
    "**30 minutes of grammar,** then an hour of using it.",
    "**Weekly teacher review** and the Bolo app are included.",
  ],
  "interactive-speaking": [
    "**For you if** you freeze in meetings, calls and interviews.",
    "**No grammar lesson:** you speak in every 90-minute class.",
    "**Weekly teacher review** and the Bolo app are included.",
  ],
  "gdpi-preparation": [
    "**For you if** you have an interview or admission date.",
    "**Private classes first,** then group discussions.",
    "**Full mock round** in week 4, before the real one.",
  ],
};
