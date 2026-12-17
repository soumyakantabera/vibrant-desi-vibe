import { createFileRoute } from "@tanstack/react-router";

import { ConfiguredGuide } from "@/components/ConfiguredGuide";
import { guideHead } from "@/lib/guide-head";

export const Route = createFileRoute("/spoken-english-after-class-12")({
  component: () => <ConfiguredGuide path="/spoken-english-after-class-12" />,
  head: () => guideHead("/spoken-english-after-class-12"),
});
