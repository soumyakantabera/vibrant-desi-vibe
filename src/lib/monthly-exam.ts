/**
 * The monthly exam in words, for course pages, FAQs, schema and AI files.
 * Known: the teacher takes it, at the end of each month, on that month's
 * classes; it is 1 hour, in four parts. Marks, a pass mark and the minutes per
 * part are not decided: do not state them. GDPI has its week 4 full mock instead.
 */
export const EXAM_LENGTH = "1 hour";

export const EXAM_PARTS = [
  { name: "Written", line: "You write your answers.", icon: "pen", tone: "bg-tile-blue" },
  {
    name: "Interactive",
    line: "You talk back and forth.",
    icon: "messages",
    tone: "bg-tile-saffron",
  },
  { name: "Speaking", line: "You speak on your own.", icon: "mic", tone: "bg-tile-violet" },
  { name: "Listening", line: "You listen, then answer.", icon: "headset", tone: "bg-tile-green" },
] as const;

/** One sentence, quotable on its own. */
export const EXAM_FORMAT =
  "The exam is 1 hour, in four parts: written, interactive, speaking and listening.";

export const examAnswer = (course: string) =>
  `In ${course}, your teacher takes an exam at the end of every month, on what you did in class that month. ${EXAM_FORMAT} It shows what stuck and what still needs practice.`;

export const examFaq = (course: string) => ({
  q: `Is there an exam in ${course}?`,
  a: `Yes. ${examAnswer(course)} It is for your own progress, not a certificate.`,
});
