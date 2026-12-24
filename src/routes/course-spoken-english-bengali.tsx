import { createFileRoute } from "@tanstack/react-router";

import { ConfiguredGuide } from "@/components/ConfiguredGuide";
import { basicLanguageHead } from "@/lib/guide-head";

// A page again since 24 December 2026; it redirected to /course-spoken-english.
export const Route = createFileRoute("/course-spoken-english-bengali")({
  component: () => <ConfiguredGuide path="/course-spoken-english-bengali" />,
  head: () => basicLanguageHead("/course-spoken-english-bengali"),
});
