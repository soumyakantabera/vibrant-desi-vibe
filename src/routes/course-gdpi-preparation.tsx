import { createFileRoute } from "@tanstack/react-router";
import { GdpiPage } from "@/components/gdpi/GdpiPage";
import { pageHead } from "@/lib/seo";
import { GDPI } from "@/lib/gdpi";

export const Route = createFileRoute("/course-gdpi-preparation")({
  component: GdpiPage,
  head: () => pageHead(GDPI.path),
});
