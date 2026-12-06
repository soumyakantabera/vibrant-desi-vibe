import { useSyncExternalStore } from "react";

/** Phones: below Tailwind's md breakpoint. */
const PHONE_QUERY = "(max-width: 767px)";

function subscribe(cb: () => void) {
  const m = window.matchMedia(PHONE_QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

/**
 * True on phones. The server render and the first client paint assume
 * desktop, so the static HTML is the full, open layout.
 */
export function usePhone() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false,
  );
}
