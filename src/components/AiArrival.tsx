import { useEffect } from "react";

import { ARRIVAL_KEY } from "@/lib/whatsapp";

/**
 * Notes where a visitor arrived from (an AI assistant or a search engine), so
 * the WhatsApp message they send can say so. It shows nothing on screen.
 *
 * Where they came from is read from document.referrer only. Campaign URL
 * parameters are deliberately not read: the build forbids tracking and
 * campaign identifiers (see "Verify search and AI outputs" in
 * .github/workflows/quality.yml). Google covers AI Overviews and AI Mode,
 * which arrive from google.* like ordinary results and cannot be told apart.
 *
 * <WaSourceTag> then adds one plain sentence — "(I found you through ChatGPT.)" — to the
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
  useEffect(() => {
    const fresh = detect();
    if (fresh) write(ARRIVAL_KEY, JSON.stringify(fresh));
  }, []);
  // No card: the cleanup plan (December 2026) removes pop-ups. The source is
  // only stored, so <WaSourceTag> can add "(I found you through …)" to the
  // WhatsApp message the visitor sends.
  return null;
}
