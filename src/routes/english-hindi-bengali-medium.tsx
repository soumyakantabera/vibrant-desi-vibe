import { createFileRoute } from "@tanstack/react-router";

import { ClosedPage } from "@/components/ClosedPage";
import { pageHead } from "@/lib/seo";

// Closed in December 2026: noindexed, out of the sitemap and internal links.
export const Route = createFileRoute("/english-hindi-bengali-medium")({
  component: () => <ClosedPage path="/english-hindi-bengali-medium" />,
  head: () => pageHead("/english-hindi-bengali-medium"),
});
