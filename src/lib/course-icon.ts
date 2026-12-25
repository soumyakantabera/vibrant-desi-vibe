import type { IconName } from "@/components/Icon";
import type { CourseSlug } from "@/lib/fees";

/** One icon per course: the menu and the homepage cards. */
export const COURSE_ICON: Record<CourseSlug, IconName> = {
  "spoken-english": "translate",
  "communication-fundamentals": "mic",
  "intermediate-english": "trend",
  "interactive-speaking": "headset",
  "gdpi-preparation": "messages",
};
