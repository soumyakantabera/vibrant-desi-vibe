import { createFileRoute } from "@tanstack/react-router";

import { ConfiguredGuide } from "@/components/ConfiguredGuide";
import { guideHead } from "@/lib/guide-head";

export const Route = createFileRoute("/first-job-interview-after-12th")({
  component: () => <ConfiguredGuide path="/first-job-interview-after-12th" />,
  head: () => guideHead("/first-job-interview-after-12th"),
});
