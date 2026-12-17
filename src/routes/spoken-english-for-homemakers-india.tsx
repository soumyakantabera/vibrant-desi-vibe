import { createFileRoute } from "@tanstack/react-router";

import { ClosedPage } from "@/components/ClosedPage";
import { pageHead } from "@/lib/seo";

// Closed in December 2026: noindexed, out of the sitemap and internal links.
export const Route = createFileRoute("/spoken-english-for-homemakers-india")({
  component: () => <ClosedPage path="/spoken-english-for-homemakers-india" />,
  head: () => pageHead("/spoken-english-for-homemakers-india"),
});
