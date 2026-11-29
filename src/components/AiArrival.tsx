import { useEffect, useState } from "react";

import { BrandIcon } from "./BrandIcon";
import { FeeText, MarketCopy } from "./FeeText";
import { Icon } from "./Icon";
import { ARRIVAL_KEY, waLink } from "@/lib/whatsapp";

/**
 * Visitors who arrive from an AI assistant or Google have already asked their
 * question. This shows them the short answer and one WhatsApp button, once
 * per visit, as a small Bolo card (one action: WhatsApp) fixed to the bottom of the screen (nothing
 * on the page shifts).
 *
 * Where they came from is read from document.referrer only. Campaign URL
 * parameters are deliberately not read: the build forbids tracking and
 * campaign identifiers (see "Verify search and AI outputs" in
 * .github/workflows/quality.yml). Google covers AI Overviews and AI Mode,
 * which arrive from google.* like ordinary results and cannot be told apart.
 *
 * Timing: AI-assistant visitors see the card after 1.2 s. Search visitors
 * (Google, Bing) never see it; see the note in the effect below.
 *
 * It also adds one plain sentence — "(I found you through ChatGPT.)" — to the
 * WhatsApp message the visitor sends from any button, so admissions can tell
 * which assistant sent them. Nothing leaves the browser: the source is kept in
 * sessionStorage for this tab only, and the visitor sees and can edit the
 * message before sending. Privacy policy: "Cookies and browser storage".
 */

type Source = { name: string; kind: "ai" | "search" };

/** Referrer host → source. */
const HOSTS: [RegExp, Source][] = [
  [/(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$/, { name: "ChatGPT", kind: "ai" }],
  [
    /(^|\.)copilot\.microsoft\.com$|(^|\.)copilot\.cloud\.microsoft$/,
    { name: "Copilot", kind: "ai" },
  ],
  [/(^|\.)perplexity\.ai$/, { name: "Perplexity", kind: "ai" }],
  [/(^|\.)gemini\.google\.com$/, { name: "Gemini", kind: "ai" }],
  [/(^|\.)claude\.ai$/, { name: "Claude", kind: "ai" }],
  [/(^|\.)deepseek\.com$/, { name: "DeepSeek", kind: "ai" }],
  [/(^|\.)meta\.ai$/, { name: "Meta AI", kind: "ai" }],
  [/(^|\.)grok\.com$|(^|\.)x\.ai$/, { name: "Grok", kind: "ai" }],
  [/(^|\.)you\.com$/, { name: "You.com", kind: "ai" }],
  [/(^|\.)phind\.com$/, { name: "Phind", kind: "ai" }],
  [/(^|\.)bing\.com$/, { name: "Bing", kind: "search" }],
  // Google: ordinary results, AI Overviews and AI Mode all arrive from google.*
  [/(^|\.)google\.[a-z.]+$/, { name: "Google", kind: "search" }],
];

const SEEN = "lws-ai-card";

function read(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key: string, value: string) {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    /* private mode: the note simply is not added */
  }
}

function detect(): Source | null {
  try {
    if (!document.referrer) return null;
    const host = new URL(document.referrer).hostname;
    if (host === window.location.hostname) return null;
    for (const [re, s] of HOSTS) if (re.test(host)) return s;
  } catch {
    /* malformed referrer */
  }
  return null;
}

export function AiArrival() {
  const [source, setSource] = useState<Source | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fresh = detect();
    if (fresh) write(ARRIVAL_KEY, JSON.stringify(fresh));
    let stored: Source | null = null;
    try {
      const raw = read(ARRIVAL_KEY);
      stored = raw ? (JSON.parse(raw) as Source) : null;
    } catch {
      stored = null;
    }
    const s = fresh ?? stored;
    if (!s) return;
    setSource(s);
    // The card is for AI-assistant visitors only. Google and Bing visitors got
    // it too from 16 to 29 Nov 2026; it put a WhatsApp button in front of every
    // searcher reading an article, before the fee, and chat quality fell.
    // Their chats still carry "(I found you through Google.)".
    if (!fresh || read(SEEN) || s.kind !== "ai") return;
    // Short phones (under 640px tall, e.g. iPhone SE): the bar would cover a
    // quarter of the screen, and the bottom bar already shows the fee.
    if (window.innerHeight < 640) return;
    const t = window.setTimeout(() => {
      write(SEEN, "1");
      setOpen(true);
    }, 1200);
    return () => clearTimeout(t);
  }, []);

  // The "(I found you through …)" sentence is added to WhatsApp links by
  // <WaSourceTag>, which reads the source stored here (one click listener for
  // the whole site instead of two).

  if (!source || !open) return null;
  const href = waLink(
    `Hi, I found you through ${source.name}. I'd like a free consultation for spoken English. Please send the booking link.`,
  );
  const headline =
    source.kind === "ai" ? `Came from ${source.name}?` : `Found us on ${source.name}?`;
  return (
    <aside
      aria-label={`Short answer for visitors from ${source.name}`}
      data-ai-source={source.name}
      className="ai-arrival fixed z-50 left-3 right-3 bottom-24 sm:left-auto sm:right-6 sm:bottom-28 sm:w-[23rem] rounded-2xl border-2 border-sunshine/60 bg-white px-3 py-2.5 shadow-[0_20px_50px_-20px_rgba(8,70,51,.55)]"
    >
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Close"
        className="absolute right-2 top-2 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/80 text-ink/60 hover:bg-white hover:text-ink"
      >
        <Icon name="close" size={16} />
      </button>
      {/* Compact (29 Nov 2026): modern-web-guidance asks unrequested notices to
          cover well under 15% of the screen; the card with the mascot and a
          paragraph covered about 36% on a phone. */}
      <p className="pr-9 text-sm leading-snug text-ink">
        <span className="font-display font-extrabold">{headline}</span> Live classes twice a week,
        from <FeeText text="₹999/month" />
        <MarketCopy inr=" incl. taxes" usd="" />.
      </p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-wa btn-sm mt-1.5 min-h-11 w-full justify-center"
        data-cta-goal="whatsapp_ai_arrival"
      >
        <BrandIcon name="whatsapp" size={16} color="#053b1e" /> Ask a teacher on WhatsApp
      </a>
    </aside>
  );
}
