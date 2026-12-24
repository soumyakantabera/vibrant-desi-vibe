/**
 * Lead-path smoke test (24 December 2026). Run after a build:
 *
 *   bun scripts/check-lead-paths.ts dist
 *
 * 1. Every level-check result (9 scores x 4 goals x 4 deadlines x 2) opens the
 *    right course and a WhatsApp message carrying every answer.
 * 2. Every page in the sitemap has a consultation button, a WhatsApp link to
 *    our number with a readable message, and a fee.
 * 3. Every course page names its own course in the message, and every blog
 *    post's message names a course and asks for goal and deadline.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { getPostsSorted } from "../src/lib/blog";
import { LINEUP } from "../src/lib/fees";
import {
  LEVEL_DEADLINES,
  LEVEL_GOALS,
  LEVEL_MAX,
  levelMessage,
  roomFor,
} from "../src/lib/level-test";
import { WHATSAPP_PHONE } from "../src/lib/whatsapp";

const dist = process.argv[2] ?? "dist";
const problems: string[] = [];
const check = (ok: boolean, message: string) => {
  if (!ok) problems.push(message);
};

let results = 0;
for (let score = 0; score <= LEVEL_MAX; score++) {
  for (const goal of LEVEL_GOALS) {
    for (const deadline of LEVEL_DEADLINES) {
      const interviewSoon =
        goal.id === "interviews" && (deadline.id === "1m" || deadline.id === "1-3m");
      const want =
        score <= 2
          ? "basic"
          : score <= 4
            ? "fundamentals"
            : score <= 6
              ? "intermediate"
              : interviewSoon
                ? "gdpi"
                : "interactive";
      const got = roomFor(score, goal.id, deadline.id).id;
      check(got === want, `level ${score}/${goal.id}/${deadline.id}: ${got}, expected ${want}`);
      for (const fixed of [true, false]) {
        results++;
        const text = levelMessage({ score, goal: goal.id, deadline: deadline.id, fixed });
        const parts = [
          `Score: ${score}/${LEVEL_MAX}`,
          goal.say,
          deadline.say,
          `Fixed classes: ${fixed ? "yes" : "not right now"}`,
        ];
        for (const part of parts) {
          check(
            text.toLowerCase().includes(part.toLowerCase()),
            `level message for ${score}/${goal.id}/${deadline.id} lacks "${part}"`,
          );
        }
      }
    }
  }
}

const read = (path: string) =>
  readFileSync(join(dist, path === "/" ? "index.html" : `${path.slice(1)}.html`), "utf8");

/** Every WhatsApp message on a page addressed to our number. */
function messages(path: string, html: string): string[] {
  const out: string[] = [];
  for (const [, raw] of html.matchAll(/href="(https:\/\/wa\.me\/[^"]*)"/g)) {
    const url = new URL(raw.replaceAll("&amp;", "&").replace(/&#x27;|&#39;/g, "'"));
    const text = url.searchParams.get("text") ?? "";
    // wa.me with no number is the share-with-a-friend link.
    if (url.pathname === "/") continue;
    check(url.pathname === `/${WHATSAPP_PHONE}`, `${path}: wrong number ${url.pathname}`);
    check(text.length > 20 && !/undefined|null|NaN/.test(text), `${path}: bad message "${text}"`);
    out.push(text);
  }
  return out;
}

const pages = [...readFileSync(join(dist, "sitemap.xml"), "utf8").matchAll(/<loc>(.*?)<\/loc>/g)]
  .map((m) => new URL(m[1]).pathname)
  .filter((p, i, all) => all.indexOf(p) === i);
const fees = Object.values(LINEUP).map((c) => c.display);

for (const path of pages) {
  const html = read(path);
  check(messages(path, html).length > 0, `${path}: no WhatsApp link`);
  check(/href="\/(course-consultation|english-speaking-level-test)/.test(html), `${path}: no CTA`);
  check(
    fees.some((fee) => html.includes(fee)),
    `${path}: no fee`,
  );
}

for (const course of Object.values(LINEUP)) {
  const texts = messages(course.path, read(course.path));
  check(
    texts.some((t) => /consultation/i.test(t) && t.includes(course.name)),
    `${course.path}: no consultation message names the course`,
  );
}

const titles = Object.values(LINEUP).map((c) => c.name);
const posts = getPostsSorted().filter((p) => pages.includes(`/blog/${p.slug}`));
for (const post of posts) {
  const path = `/blog/${post.slug}`;
  check(
    messages(path, read(path)).some(
      (t) => /My goal/.test(t) && /My deadline/.test(t) && titles.some((n) => t.includes(n)),
    ),
    `${path}: no message with a course, goal and deadline`,
  );
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`check-lead-paths: ${problems.length} problem(s)`);
  process.exit(1);
}
console.log(
  `check-lead-paths: ${results} level results, ${pages.length} pages, ${posts.length} posts OK`,
);
