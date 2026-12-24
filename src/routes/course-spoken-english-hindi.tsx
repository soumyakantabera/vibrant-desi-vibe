import { createFileRoute } from "@tanstack/react-router";

import { ConfiguredGuide } from "@/components/ConfiguredGuide";
import { basicLanguageHead } from "@/lib/guide-head";

// A page again since 24 December 2026; it redirected to /course-spoken-english.
export const Route = createFileRoute("/course-spoken-english-hindi")({
  component: () => <ConfiguredGuide path="/course-spoken-english-hindi" />,
  head: () => basicLanguageHead("/course-spoken-english-hindi"),
});
