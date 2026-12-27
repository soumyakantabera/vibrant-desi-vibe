import { LINEUP } from "@/lib/fees";
import { LEVEL_TEST_PATH } from "@/lib/level-test";

/**
 * The two sentences in the box every blog post and guide ends with (December
 * 2026 wording plan, step 6). Keyed by the course the article points to and
 * built from the fees file, so an article can never quote an old fee, format
 * or course name. Articles that point to the consultation or the level check
 * get the "not sure which course" pair.
 */
const B = LINEUP["spoken-english"];
const F = LINEUP["communication-fundamentals"];
const M = LINEUP["intermediate-english"];
const S = LINEUP["interactive-speaking"];
const G = LINEUP["gdpi-preparation"];

const BY_COURSE: Record<string, string> = {
  [B.path]: `[${B.name}](${B.path}) starts from the first sentence: the teacher explains in Hindi or Bengali, in separate batches, and you speak in English. ${B.formatShort}, about 6 learners per batch, ${B.monthly} inclusive of taxes.`,
  [F.path]: `[${F.name}](${F.path}) starts with a complete brush-up of the basics, then full sentences about your work or studies, with speaking in every class. ${F.formatShort}, about 6 learners per batch, ${F.monthly} inclusive of taxes.`,
  [M.path]: `[${M.name}](${M.path}) fixes the grammar, flow and fillers that let you down in longer answers: 20 minutes of grammar and 50 minutes of speaking per class. ${M.formatShort}, about 6 learners per batch, ${M.monthly} inclusive of taxes.`,
  [S.path]: `[${S.name}](${S.path}) practises meetings, client calls, presentations and interviews until speaking under pressure feels ordinary. ${S.formatShort}, about 6 learners per batch, ${S.monthly} inclusive of taxes.`,
  [G.path]: `[${G.name}](${G.path}) works on the 60-second intro, HR and panel rounds and group discussions, with recorded mock interviews. ${G.formatShort}, ${G.display} inclusive of taxes.`,
};

export const NOT_SURE_END = `Not sure which course fits? Take the [1-minute level check](${LEVEL_TEST_PATH}), then hear your level from a teacher in the live course consultation.`;

export function endTextFor(course?: string): string {
  const path = (course ?? "").replace(/[?#].*$/, "");
  return BY_COURSE[path] ?? NOT_SURE_END;
}
