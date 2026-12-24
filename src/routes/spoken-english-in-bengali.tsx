import { createFileRoute } from "@tanstack/react-router";

import { ConfiguredGuide } from "@/components/ConfiguredGuide";
import { guideHead } from "@/lib/guide-head";

// Reopened 24 December 2026 with Basic Spoken English.
export const Route = createFileRoute("/spoken-english-in-bengali")({
  component: () => <ConfiguredGuide path="/spoken-english-in-bengali" />,
  head: () => guideHead("/spoken-english-in-bengali"),
});
