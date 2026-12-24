import { createFileRoute } from "@tanstack/react-router";
import { CoursePage } from "@/components/CoursePage";
import { BENGALI_COURSE, LANGUAGE_COURSES } from "@/lib/basic-language-courses";
import { courseSeo } from "@/lib/course-seo";
const d = BENGALI_COURSE;
export const Route = createFileRoute("/course-spoken-english-bengali")({
  component: () => <CoursePage data={d} language={LANGUAGE_COURSES[d.slug]} />,
  head: () => courseSeo(d),
});
