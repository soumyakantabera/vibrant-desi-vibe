import { createFileRoute } from "@tanstack/react-router";

import { ConfiguredGuide } from "@/components/ConfiguredGuide";
import { guideHead } from "@/lib/guide-head";

export const Route = createFileRoute("/first-year-college-english")({
  component: () => <ConfiguredGuide path="/first-year-college-english" />,
  head: () => guideHead("/first-year-college-english"),
});
