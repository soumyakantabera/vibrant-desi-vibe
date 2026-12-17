import { createFileRoute } from "@tanstack/react-router";

import { ClosedPage } from "@/components/ClosedPage";
import { pageHead } from "@/lib/seo";

// Closed in December 2026: noindexed, out of the sitemap and internal links.
export const Route = createFileRoute("/spoken-english-in-hindi")({
  component: () => <ClosedPage path="/spoken-english-in-hindi" />,
  head: () => pageHead("/spoken-english-in-hindi"),
});
