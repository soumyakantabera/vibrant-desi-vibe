/**
 * The monthly exam in words, for course pages, FAQs, schema and AI files.
 * Known: the teacher takes it, at the end of each month, on that month's
 * classes. Format, length and marks are not decided: do not state them.
 */
export const examAnswer = (course: string) =>
  `In ${course}, your teacher takes an exam at the end of every month, on what you did in class that month. It shows what stuck and what still needs practice.`;

export const examFaq = (course: string) => ({
  q: `Is there an exam in ${course}?`,
  a: `Yes. ${examAnswer(course)} It is for your own progress, not a certificate.`,
});
