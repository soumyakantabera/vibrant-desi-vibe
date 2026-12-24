import { useRouterState } from "@tanstack/react-router";

import { pageFee, type PageFee } from "@/lib/work-pages";

/** The current page's fee wording, read from the router so SSR and the client agree. */
export function usePageFee(): PageFee {
  return pageFee(useRouterState({ select: (s) => s.location.pathname }));
}
