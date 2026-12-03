import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Icon } from "./Icon";

/**
 * One-line cookie note. The site sets no analytics, advertising or tracking
 * cookies (privacy policy, "Cookies and browser storage"), so this is a notice,
 * not a consent prompt: one "Got it" button, remembered on this device.
 *
 * Placement: on phones it sits just above the WhatsApp bottom bar; from `sm`
 * up it sits bottom-left, clear of the WhatsApp button on the right. z-40 so
 * the AI-arrival card (z-50) stays on top if both show.
 */
const KEY = "lws.cookie-note.v1";

export function CookieNote() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(KEY)) return;
    } catch {
      return; // storage blocked: nothing to remember, so do not nag
    }
    // Wait until the first screen has painted so the note never competes with it.
    const t = window.setTimeout(() => setOpen(true), 1500);
    return () => clearTimeout(t);
  }, []);

  if (!open) return null;

  const dismiss = () => {
    try {
      window.localStorage.setItem(KEY, "1");
    } catch {
      /* private mode */
    }
    setOpen(false);
  };

  return (
    <aside
      aria-label="Cookie notice"
      className="cookie-note fixed z-40 inset-x-2 bottom-[4.75rem] sm:inset-x-auto sm:left-5 sm:bottom-5 flex items-center gap-2 rounded-full bg-ink py-1.5 pl-4 pr-1.5 text-white shadow-2xl ring-1 ring-white/10"
    >
      <p className="flex-1 sm:whitespace-nowrap text-[clamp(12px,3.4vw,13.5px)] leading-snug">
        <span aria-hidden="true">🍪</span> No tracking cookies here
        <span className="hidden sm:inline">, only your country choice</span>.{" "}
        <Link
          to="/privacy"
          hash="cookies"
          className="font-semibold text-sunshine underline underline-offset-2"
        >
          Privacy
        </Link>
      </p>
      <button
        type="button"
        onClick={dismiss}
        className="btn btn-sun btn-sm !min-h-9 shrink-0 !px-3.5 !py-1.5"
        data-cta-goal="cookie_note_ok"
      >
        <Icon name="check" size={14} /> Got it
      </button>
    </aside>
  );
}
