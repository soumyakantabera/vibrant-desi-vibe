import { createFileRoute } from "@tanstack/react-router";
import { GdpiPage } from "@/components/gdpi/GdpiPage";
import { educatorLdId, educatorsForCourse } from "@/lib/educators";
import { pageHead } from "@/lib/seo";
import { GDPI } from "@/lib/gdpi";

export const Route = createFileRoute("/course-gdpi-preparation")({
  component: GdpiPage,
  // Inline, not a named helper: the client build cuts out `head:` (vite/strip-route-head-plugin.ts),
  // and a helper left behind pulled seo.ts into the script every page loads.
  // pageHead, plus the course's named teachers on its CourseInstance.
  head: () => {
    const head = pageHead(GDPI.path);
    const instructor = educatorsForCourse("gdpi-preparation").map((e) => ({
      "@type": "Person",
      "@id": educatorLdId(e),
      name: e.name,
      jobTitle: e.jobTitle,
    }));
    for (const s of head.scripts) {
      if (s.type !== "application/ld+json") continue;
      const node = JSON.parse(s.children) as Record<string, unknown>;
      const inst =
        node["@type"] === "Course" ? (node.hasCourseInstance as Record<string, unknown>) : null;
      if (!inst) continue;
      inst.instructor = instructor;
      s.children = JSON.stringify(node);
    }
    return head;
  },
});
