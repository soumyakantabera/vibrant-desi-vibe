import { createFileRoute } from "@tanstack/react-router";

import { ConfiguredGuide } from "@/components/ConfiguredGuide";
import { guideHead } from "@/lib/guide-head";

export const Route = createFileRoute("/after-cat-result-gd-pi-preparation")({
  component: () => <ConfiguredGuide path="/after-cat-result-gd-pi-preparation" />,
  head: () => guideHead("/after-cat-result-gd-pi-preparation"),
});
