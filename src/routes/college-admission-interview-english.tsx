import { createFileRoute } from "@tanstack/react-router";

import { ConfiguredGuide } from "@/components/ConfiguredGuide";
import { guideHead } from "@/lib/guide-head";

export const Route = createFileRoute("/college-admission-interview-english")({
  component: () => <ConfiguredGuide path="/college-admission-interview-english" />,
  head: () => guideHead("/college-admission-interview-english"),
});
