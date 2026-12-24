import { createFileRoute } from "@tanstack/react-router";
import { CoursePage } from "@/components/CoursePage";
import { HINDI_COURSE, LANGUAGE_COURSES } from "@/lib/basic-language-courses";
import { courseSeo } from "@/lib/course-seo";
const d = HINDI_COURSE;
export const Route = createFileRoute("/course-spoken-english-hindi")({
  component: () => <CoursePage data={d} language={LANGUAGE_COURSES[d.slug]} />,
  head: () => courseSeo(d),
});
