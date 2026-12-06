import { createFileRoute } from "@tanstack/react-router";
import { CoursePage } from "@/components/CoursePage";
import { courseSeo } from "@/lib/course-seo";
import { COURSES } from "@/lib/courses";
import { GdpiGoldenStrip } from "@/components/gdpi/GdpiGolden";
const d = COURSES["interview-preparation"];
export const Route = createFileRoute("/course-interview-preparation")({
  component: () => (
    <CoursePage
      data={d}
      related={<GdpiGoldenStrip context="A GD or panel round, not only an HR screen?" />}
    />
  ),
  head: () => courseSeo(d),
});
