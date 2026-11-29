# Handoff spec: lead-funnel components (29 November 2026)

What was built in the lead-quality update, specified so the next change keeps
the rules. Stack: TanStack Start, React, Tailwind 4, prerendered to static HTML
on GitHub Pages. Tokens and button variants live in `src/styles.css`.

## Overview

Every component below serves one rule: **a visitor sees the fee and the
commitment (live classes twice a week) before any WhatsApp button, and every
chat names the page and the source it came from.** Prefilled messages never
claim commitment for the learner.

## Design tokens used

| Token / class                     | Usage                                                                                                                                  |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `btn btn-wa`                      | WhatsApp chat buttons (green, dark ink `#053b1e` for icon and text; kept as a hex because `BrandIcon` fills cannot read CSS variables) |
| `btn btn-sun`                     | Free consultation and "See courses and fees"                                                                                           |
| `btn btn-outline`                 | Fee chip in the phone bar; "Check your level" in the fee strip                                                                         |
| `btn-sm` + `min-h-11`             | Phone bar and AI bar buttons: 44px tap height (WCAG 2.5.5)                                                                             |
| `CALLOUT` (ArticleBody)           | Fee strip container, same as other article call-outs                                                                                   |
| `text-ink`, `text-ink/70` minimum | Body and secondary text; `/55` failed contrast (3.7:1) and is retired                                                                  |

## Components

| Component                   | File                               | Variant / props                                                                                                                                                  | Notes                                                                                                                                                                                                |
| --------------------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Phone bottom bar            | `WhatsAppFab.tsx`                  | **fee-first**: `[Chat on WhatsApp] [From ₹999/mo · Fees]` on every page except `/course-*` and `/free-consultation`, which keep `[Chat] [Get Free Consultation]` | Selects a boolean from the router (`showsFeeFirst`), so it re-renders only when the variant flips. Fee text via `FeeText` (outside-India visitors see their list)                                    |
| Fee strip                   | `ArticleBody.tsx` → `FeeStrip`     | No props. Inserted before the second H2 of blog posts and guides                                                                                                 | Fee and commitment sentence, `See courses and fees` → `/english-class-fees-india`, `Check your level in 1 minute` → `/english-speaking-level-test`. **No WhatsApp button**                           |
| Line under WhatsApp buttons | `TEACHER_PROMISE` in `whatsapp.ts` | Rendered with `<FeeText text={TEACHER_PROMISE} />` in 7 places                                                                                                   | "Live classes twice a week, from ₹999/month. A teacher replies on WhatsApp within 24 hours. No sales calls."                                                                                         |
| AI arrival bar              | `AiArrival.tsx`                    | Shows only when `document.referrer` is an AI assistant (ChatGPT, Copilot, Perplexity, Gemini, Claude, …), once per tab, after 1.2 s                              | Two lines and one button; close button top right. Never for Google or Bing                                                                                                                           |
| Source tagging              | `WaSourceTag.tsx`                  | No UI                                                                                                                                                            | One capture click listener, added once. On any `wa.me` tap: appends `(From the <page> page.)` if absent and `(I found you through <source>.)` when the tab arrived from a search engine or assistant |
| Message builders            | `whatsapp.ts`                      | `CHAT_MSG`, `DEMO_MSG`, `waConsult`, `consultRequest`, `chatRequest`, `neutral`                                                                                  | `waLink` runs `neutral()`, which strips "I'm serious…", "I can do two live classes a week", "I've read what the course takes and I'm in"                                                             |
| Demo button                 | `ConsultOffer.tsx`                 | Only where `DEMO_PAGES` matches: `/`, `/course-*`, `/english-class-fees-india`, `/free-consultation`                                                             | ₹199 India; outside-India list unchanged                                                                                                                                                             |

## States and interactions

| Element          | State                     | Behaviour                                                                                                                                        |
| ---------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Bar buttons      | Tap                       | Opens WhatsApp in a new tab with the tagged message; the visitor can edit it before sending                                                      |
| Fee chip         | Tap                       | Client-side navigation to the fees page                                                                                                          |
| AI bar           | First AI arrival in a tab | Appears after 1.2 s; `sessionStorage` `lws-ai-card` stops it repeating                                                                           |
| AI bar           | Close                     | Hidden for the rest of the tab                                                                                                                   |
| Any `wa.me` link | Tap                       | `WaSourceTag` rewrites `href` before navigation (capture phase)                                                                                  |
| Swipe rows       | Keyboard                  | `tabIndex=0`, `role="region"`, specific `aria-label` ("Learner reviews (scrolls sideways)"); arrow keys scroll; `overscroll-behavior-x: contain` |

## Responsive behaviour

| Breakpoint       | Changes                                                                                             |
| ---------------- | --------------------------------------------------------------------------------------------------- |
| < 640px (phones) | Bottom bar visible; `html { scroll-padding-bottom: 5.5rem }` so focused elements scroll clear of it |
| ≥ 640px          | Bottom bar hidden; round WhatsApp button bottom right; AI bar becomes a 23rem card bottom right     |

## Edge cases

- **Outside India:** every fee goes through `FeeText` / `MarketCopy`, so the bar, strip, button line and AI bar show the local list. Prefilled messages contain no fee.
- **No JavaScript / before hydration:** prerendered `WaButton` and bar links already carry the page tag; other links go untagged until hydration, and the message is still neutral.
- **Private mode:** `sessionStorage` can throw; the source note is skipped and the page tag is still added.
- **Long page names:** the tag uses the full page title ("From the blog: … page."). WhatsApp has no practical limit at this length.
- **AI visitors who skip the site:** links in `llms.txt` / `llms.json` / OpenAPI end with "(Found via an AI assistant.)" instead of a page tag.

## Animation

None added. Page cross-fades come from the router's `defaultViewTransition`; the benign "Transition was skipped" rejection is filtered in `src/main.tsx`. Reduced motion is respected by the existing `prefers-reduced-motion` rules.

## Accessibility

- Focus order: header → content → bar (bar comes last in the DOM).
- AI bar is an `<aside>` with an `aria-label`, not a dialog: it does not trap focus or block the page.
- All tested pages pass axe WCAG 2.1 AA at phone width.

## Do not

- Put a WhatsApp button before the first fee on an article, guide, city or state page.
- Write a prefill that claims commitment, readiness or availability for the learner.
- Show the Demo Class button on articles and guides.
- Show any pop-up to search-engine visitors.
