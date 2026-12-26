import { createFileRoute } from "@tanstack/react-router";

import { CityGuide } from "@/components/CityGuide";
import { cityHead } from "@/lib/guide-head";

export const Route = createFileRoute("/spoken-english-classes-nagpur")({
  component: () => <CityGuide slug="nagpur" />,
  head: () => cityHead("nagpur"),
});
