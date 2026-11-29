import { answerFor, routeAsk, type AskRoute } from "../src/lib/answer-route";

const cases: Array<[string, AskRoute]> = [
  ["demo class", "demo_class"],
  ["DEMO CLASS!!!", "demo_class"],
  ["demo session", "demo_class"],
  ["book a demo", "demo_class"],
  ["trial class", "demo_class"],
  ["free trial spoken english class", "demo_class"],
  ["free demo class", "demo_class"],
  ["free demo class online india", "demo_class"],
  ["book free demo class", "demo_class"],
  ["english class free demo whatsapp", "demo_class"],
  ["is the demo free?", "demo_class"],
  ["demo class chahiye", "demo_class"],
  ["199 rupees demo class", "demo_class"],
  ["how much is the demo class", "demo_class"],
  ["free consultation", "free_consulting"],
  ["free consulting", "free_consulting"],
  ["Free Counseling", "free_consulting"],
  ["free counselling spoken english kolkata", "free_consulting"],
  ["mujhe free consulting chahiye", "free_consulting"],
  ["what happens in free english consultation", "free_consulting"],
  ["free consultation vs free demo class english", "both"],
  ["spoken english counselling vs demo class", "both"],
  ["I want free consulting and a demo class", "both"],
  ["demo class for my child", "not_for_children"],
  ["demo for an 8 year old", "not_for_children"],
  ["14 yrs old trial class", "not_for_children"],
  ["demo class for a 15 year old", "demo_class"],
  ["career counselling fee", "career"],
  ["free ielts demo class online", "not_ielts"],
  ["", "neither"],
  ["   ", "neither"],
  ["what is your whatsapp number", "neither"],
  ["demographics of india", "neither"],
];

let failed = 0;
for (const [input, want] of cases) {
  const got = routeAsk(input);
  const answer = answerFor(got);
  // Demo questions land on the ₹199 Demo Class and never call it free; the
  // free consultation is never quoted a fee. The retired ₹99 (24–29 Nov 2026)
  // stays gone; ₹999 is the Basic fee, so the check skips longer figures.
  const badSwap =
    /₹99(?![\d,])|\$10\b/.test(answer) ||
    ((want === "demo_class" || want === "both") &&
      (!answer.includes("/course-demo-session") || !answer.includes("₹199"))) ||
    (want === "free_consulting" && /₹199(?!\d)/.test(answer.replace("Do not quote ₹199", "")));
  if (got !== want || badSwap) {
    failed += 1;
    console.error(`FAIL ${JSON.stringify(input)}\n  want ${want}\n  got  ${got}\n  ${answer}`);
  }
}

if (failed) {
  console.error(`\n${failed} edge case(s) failed`);
  process.exit(1);
}
console.log(`${cases.length} edge cases passed`);
