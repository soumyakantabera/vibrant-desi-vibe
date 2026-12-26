import { createFileRoute } from "@tanstack/react-router";

import { CityGuide } from "@/components/CityGuide";
import { cityHead } from "@/lib/guide-head";

export const Route = createFileRoute("/spoken-english-classes-agartala")({
  component: () => <CityGuide slug="agartala" />,
  head: () => cityHead("agartala"),
});
